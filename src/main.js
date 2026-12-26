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

    var pref = null;
    try {
        pref = JSON.parse(fs.readFileSync(pref_path, 'utf8'));
    }
    catch (e) {
        pref = { width: 800, height: 600 };
    }
    if (Number.isFinite(pref.x) && Number.isFinite(pref.y)) {
        const isOnDisplay = screen.getAllDisplays().some((display) =>
            pref.x < display.bounds.x + display.bounds.width &&
            pref.x + pref.width > display.bounds.x &&
            pref.y < display.bounds.y + display.bounds.height &&
            pref.y + pref.height > display.bounds.y
        );
        if (!isOnDisplay) {
            const area = screen.getPrimaryDisplay().workArea;
            pref.x = area.x + Math.max(0, Math.floor((area.width - pref.width) / 2));
            pref.y = area.y + Math.max(0, Math.floor((area.height - pref.height) / 2));
        }
    }
    const win = new BrowserWindow({
        width: pref.width, height: pref.height,
        x: pref.x, y: pref.y,
        webPreferences: {
            preload: path.join(__dirname, "bridge.js")
        }
    });
    if (pref.isMaximized) {
        win.maximize();
    }

    win.loadFile(
        path.join(__dirname, "app.html")
    );

    win.setMenuBarVisibility(false);

    var bounds = win.getBounds();
    win.on('resize', function() {
        if (!win.isMaximized() && !win.isMinimized()) {
            bounds = win.getBounds();
        }
    });
    win.on('move', function() {
        if (!win.isMaximized() && !win.isMinimized()) {
            bounds = win.getBounds();
        }
    });

    win.on('close', function() {
        bounds = win.isMaximized() ? bounds : win.getBounds();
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

// data
//
require("./data.js")
