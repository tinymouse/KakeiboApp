const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('data', {
    initDb: () => {
        return ipcRenderer.invoke('initDb');
    },

    getItems: (target, cond) => {
        return ipcRenderer.invoke('getItems', target, cond);
    },
    upsertItem: (target, item) => {
        return ipcRenderer.invoke('upsertItem', target, item);
    },
    deleteItem: (target, item) => {
        return ipcRenderer.invoke('deleteItem', target, item);
    },

    getSetteiKouza: () => {
        return ipcRenderer.invoke('getSetteiKouza');
    },
    getSetteiHimoku: () => {
        return ipcRenderer.invoke('getSetteiHimoku');
    },
    getSetteiUchiwake: () => {
        return ipcRenderer.invoke('getSetteiUchiwake');
    },
    getSetteiNyukinMoto: () => {
        return ipcRenderer.invoke('getSetteiNyukinMoto');
    },
    getSetteiShukkinSaki: () => {
        return ipcRenderer.invoke('getSetteiShukkinSaki');
    },
    getSetteiCredit: () => {
        return ipcRenderer.invoke('getSetteiCredit');
    },
    getShubetsuKouza: () => {
        return ipcRenderer.invoke('dataShubetsuKouza');
    },
    getShubetsuHimoku: () => {
        return ipcRenderer.invoke('dataShubetsuHimoku');
    },
    getSimebi: () => {
        return ipcRenderer.invoke('dataSimebi');
    },
    getHikizuki: () => {
        return ipcRenderer.invoke('dataHikizuki');
    },
    getHikibi: () => {
        return ipcRenderer.invoke('dataHikibi');
    },
    getHindo: () => {
        return ipcRenderer.invoke('dataHindo');
    },
    getKyujitsuTaio: () => {
        return ipcRenderer.invoke('dataKyujitsuTaio');
    },

    updateKouza: (item) => {
        return ipcRenderer.invoke('updateKouza', item);
    },
    deleteKouza: (item) => {
        return ipcRenderer.invoke('deleteKouza', item);
    },
    deleteHimoku: (item) => {
        return ipcRenderer.invoke('deleteHimoku', item);
    },
    deleteUchiwake: (item) => {
        return ipcRenderer.invoke('deleteUchiwake', item);
    },
    deleteNyukinMoto: (item) => {
        return ipcRenderer.invoke('deleteNyukinMoto', item);
    },
    deleteShukkinSaki: (item) => {
        return ipcRenderer.invoke('deleteShukkinSaki', item);
    },
    updateCredit: (item) => {
        return ipcRenderer.invoke('updateCredit', item);
    },
    deleteCredit: (item) => {
        return ipcRenderer.invoke('deleteCredit', item);
    },

    updateZandaka: (item) => {
        return ipcRenderer.invoke('updateZandaka', item);
    },
    deleteZandaka: (item) => {
        return ipcRenderer.invoke('deleteZandaka', item);
    },
    updateNyukin: (item) => {
        return ipcRenderer.invoke('updateNyukin', item);
    },
    deleteNyukin: (item) => {
        return ipcRenderer.invoke('deleteNyukin', item);
    },
    updateShukkin: (item) => {
        return ipcRenderer.invoke('updateShukkin', item);
    },
    deleteShukkin: (item) => {
        return ipcRenderer.invoke('deleteShukkin', item);
    },
    updateKouzaIdo: (item) => {
        return ipcRenderer.invoke('updateKouzaIdo', item);
    },
    deleteKouzaIdo: (item) => {
        return ipcRenderer.invoke('deleteKouzaIdo', item);
    },
    updateDojiNyushukin: (item) => {
        return ipcRenderer.invoke('updateDojiNyushukin', item);
    },
    deleteDojiNyushukin: (item) => {
        return ipcRenderer.invoke('deleteDojiNyushukin', item);
    },

    getShukkin: (cond) => {
        return ipcRenderer.invoke('getShukkin', cond);
    },

    getSuiiZandaka: (cond) => {
        return ipcRenderer.invoke('getSuiiZandaka', cond);
    },
    getSuiiNyukin: (cond) => {
        return ipcRenderer.invoke('getSuiiNyukin', cond);
    },
    getSuiiShukkin: (cond) => {
        return ipcRenderer.invoke('getSuiiShukkin', cond);
    },
    getSuiiNyuShukkin: (cond) => {
        return ipcRenderer.invoke('getSuiiNyuShukkin', cond);
    },
    getShukeiHimoku: (cond) => {
        return ipcRenderer.invoke('getShukeiHimoku', cond);
    },
    getShukeiZandaka: (cond) => {
        return ipcRenderer.invoke('getShukeiZandaka', cond);
    },

    getAllData: () => {
        return ipcRenderer.invoke('getAllData');
    },
    updateAllData: (data) => {
        return ipcRenderer.invoke('updateAllData', data);
    },

    getDebugLog: () => {
        return ipcRenderer.invoke('getDebugLog');
    },
})

