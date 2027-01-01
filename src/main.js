/*

main.js

*/

// app
//
const { app, BrowserWindow, dialog, screen } = require('electron')
const path = require('path')
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

app.on('ready', () => {

    var pref = {};
    try {
        pref = JSON.parse(fs.readFileSync(pref_path, 'utf8'));
    }
    catch (e) {
        pref.width = 800; pref.height = 600;
    }
    const isPosValid = Number.isFinite(pref.x) && Number.isFinite(pref.y) && 
        screen.getAllDisplays().some((display) =>
            pref.x < display.bounds.x + display.bounds.width &&
            pref.x + pref.width > display.bounds.x &&
            pref.y < display.bounds.y + display.bounds.height &&
            pref.y + pref.height > display.bounds.y
    );
    if (!isPosValid) {
        const area = screen.getPrimaryDisplay().workArea;
        pref.x = area.x + Math.max(0, Math.floor((area.width - pref.width) / 2));
        pref.y = area.y + Math.max(0, Math.floor((area.height - pref.height) / 2));
    }
    const win = new BrowserWindow({
        width: pref.width, height: pref.height,
        x: pref.x, y: pref.y,
        webPreferences: {
            preload: path.join(__dirname, "bridge.js")
        }
    });

    win.setBounds({ 
        x: pref.x, y: pref.y, width: pref.width, height: pref.height 
    });
    if (pref.isMaximized) {
        win.maximize();
    }

    win.loadFile(
        path.join(__dirname, "app.html")
    );

    win.setMenuBarVisibility(false);

    var bounds = {
        x: pref.x, y: pref.y, width: pref.width, height: pref.height
    };
    win.on('resize', function() {
        if (!win.isMaximized() && !win.isMinimized()) {
            bounds = correctBounds(win.getBounds(), win);
        }
    });
    win.on('move', function() {
        if (!win.isMaximized() && !win.isMinimized()) {
            bounds = correctBounds(win.getBounds(), win);
        }
    });
    win.on('close', function() {
        bounds = win.isMaximized() ? bounds : correctBounds(win.getBounds(), win);
        fs.writeFileSync(pref_path, JSON.stringify({
            ...bounds,
            isMaximized: win.isMaximized()
        }));
    });

    if (app.isPackaged) {
        autoUpdater.autoDownload = false;

        // ログ設定（開発時確認用）
        autoUpdater.logger = require("electron-log");
        autoUpdater.logger.transports.file.level = "info";

        autoUpdater.on('error', (error) => {
            console.error('Update error:', error);
        });

        autoUpdater.on('update-available', (info) => {
            dialog.showMessageBox(win, {
                type: 'info',
                title: 'アップデートあり',
                message: `新しいバージョン ${info.version} が利用可能です。\n今すぐダウンロードしますか？`,
                buttons: ['する', '後で'],
                defaultId: 0,
                cancelId: 1
            }).then((result) => {
                if (result.response === 0) {
                    autoUpdater.downloadUpdate();
                }
            });
        });

        autoUpdater.on('update-downloaded', (info) => {
            dialog.showMessageBox(win, {
                type: 'info',
                title: 'ダウンロード完了',
                message: 'アップデートのダウンロードが完了しました。\n今すぐ再起動してインストールしますか？',
                buttons: ['再起動して更新', '後で'],
                defaultId: 0,
                cancelId: 1
            }).then((result) => {
                if (result.response === 0) {
                    autoUpdater.quitAndInstall();
                }
            });
        });
        autoUpdater.checkForUpdates();
    }
})

app.on('window-all-closed', () => {
    if (process.platform != 'darwin') {
        app.quit()
    }
})

const pref_path = path.join(app.getPath('userData'), "pref.json");

function correctBounds(rect, win) {
    if (process.platform !== 'win32') {
        return rect;
    }

    const scale = screen.getDisplayMatching(rect).scaleFactor;
    if (!Number.isFinite(scale) || Number.isInteger(scale)) {
        return rect;
    }

    const expectedGetBounds = (win, rect) => {
        return screen.screenToDipRect(win, screen.dipToScreenRect(win, rect));
    };
    const r = rect.x + rect.width;
    const b = rect.y + rect.height;
    const matchX = (cx) => {
        return expectedGetBounds(win, { x: cx, y: rect.y, width: r - cx, height: rect.height }).x === rect.x;
    };
    const matchY = (cy) => {
        return expectedGetBounds(win, { x: rect.x, y: cy, width: rect.width, height: b - cy }).y === rect.y;
    };
    const x = matchX(rect.x) ? rect.x : (matchX(rect.x + 1) ? rect.x + 1 : rect.x);
    const y = matchY(rect.y) ? rect.y : (matchY(rect.y + 1) ? rect.y + 1 : rect.y);
    const matchR = (cr) => {
        const e = expectedGetBounds(win, { x: x, y: y, width: cr - x, height: b - y });
        return e.x + e.width === r;
    };
    const matchB = (cb) => {
        const e = expectedGetBounds(win, { x: x, y: y, width: r - x, height: cb - y });
        return e.y + e.height === b;
    };
    const nr = matchR(r) ? r : (matchR(r - 1) ? r - 1 : r);
    const nb = matchB(b) ? b : (matchB(b - 1) ? b - 1 : b);
    const w = Math.max(1, nr - x);
    const h = Math.max(1, nb - y);
    return { x: x, y: y, width: w, height: h };
}

// data
//
require("./data.js")
