/*

main.js

*/

// app
//
const { app, BrowserWindow } = require('electron')
const path = require('path')
const fs = require('fs');

app.on('ready', () => {

    var pref = null;
    try {
        pref = JSON.parse(fs.readFileSync(pref_path, 'utf8'));
    }
    catch (e) {
        pref = { width: 800, height: 600 };
    }
    const win = new BrowserWindow({
        width: pref.width, height: pref.height,
        x: pref.x, y: pref.y,
        webPreferences: {
            preload: path.join(__dirname, "bridge.js")
        }
    })

    win.loadFile(
        path.join(__dirname, "app.html")
    )

    win.setMenuBarVisibility(false);

    win.on('close', function() {
        fs.writeFileSync(pref_path, JSON.stringify(win.getBounds()));
    });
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
