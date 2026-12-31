/*

data.js

*/

const Datastore = require('@seald-io/nedb');
const { app, ipcMain } = require('electron');
const path = require('path');
const os = require('os');
const fs = require('fs');
const moment = require('moment');

// #region // 初期化
//
const DataDir = path.join(os.homedir(), "KakeiboData");    // データを保存するディレクトリ

const storeTorokuZandaka = new Datastore({ filename: path.join(DataDir, "Zandaka.db") });
const storeTorokuNyukin = new Datastore({ filename: path.join(DataDir, "Nyukin.db") });
const storeTorokuShukkin = new Datastore({ filename: path.join(DataDir, "Shukkin.db") });
const storeTorokuKouzaIdo = new Datastore({ filename: path.join(DataDir, "KouzaIdo.db") });
const storeTorokuDojiNyushukin = new Datastore({ filename: path.join(DataDir, "DojiNyushukin.db") });

const storeSetteiKouza = new Datastore({ filename: path.join(DataDir, "Kouza.db") });
const storeSetteiHimoku = new Datastore({ filename: path.join(DataDir, "Himoku.db") });
const storeSetteiUchiwake = new Datastore({ filename: path.join(DataDir, "Uchiwake.db") });
const storeSetteiNyukinMoto = new Datastore({ filename: path.join(DataDir, "NyukinMoto.db") });
const storeSetteiShukkinSaki = new Datastore({ filename: path.join(DataDir, "ShukkinSaki.db") });
const storeSetteiCredit = new Datastore({ filename: path.join(DataDir, "Credit.db") });
const storeSetteiJidoNyukin = new Datastore({ filename: path.join(DataDir, "JidoNyukin.db") });
const storeSetteiJidoShukkin = new Datastore({ filename: path.join(DataDir, "JidoShukkin.db") });
const storeSetteiJidoIdo = new Datastore({ filename: path.join(DataDir, "JidoIdo.db") });

ipcMain.handle('initDb', async (e, arg) => {
    try {
        await initDb();
        return [null];
    } catch (err) {
        return [err.message];
    }
});

(() => {
    storeTorokuZandaka.name = 'storeTorokuZandaka';
    storeTorokuNyukin.name = 'storeTorokuNyukin';
    storeTorokuShukkin.name = 'storeTorokuShukkin';
    storeTorokuKouzaIdo.name = 'storeTorokuKouzaIdo';
    storeTorokuDojiNyushukin.name = 'storeTorokuDojiNyushukin';

    storeSetteiKouza.name = 'storeSetteiKouza';
    storeSetteiHimoku.name = 'storeSetteiHimoku';
    storeSetteiUchiwake.name = 'storeSetteiUchiwake';
    storeSetteiNyukinMoto.name = 'storeSetteiNyukinMoto';
    storeSetteiShukkinSaki.name = 'storeSetteiShukkinSaki';
    storeSetteiCredit.name = 'storeSetteiCredit';
    storeSetteiJidoNyukin.name = 'storeSetteiJidoNyukin';
    storeSetteiJidoShukkin.name = 'storeSetteiJidoShukkin';
    storeSetteiJidoIdo.name = 'storeSetteiJidoIdo';
})();

async function initDb() {
    logger.debug('initDb()');

    await storeTorokuZandaka.loadDatabase();
    await storeTorokuNyukin.loadDatabase();
    await storeTorokuShukkin.loadDatabase();
    await storeTorokuKouzaIdo.loadDatabase();
    await storeTorokuDojiNyushukin.loadDatabase();

    await storeSetteiKouza.loadDatabase();
    await storeSetteiHimoku.loadDatabase();
    await storeSetteiUchiwake.loadDatabase();
    await storeSetteiNyukinMoto.loadDatabase();
    await storeSetteiShukkinSaki.loadDatabase();
    await storeSetteiCredit.loadDatabase();
    await storeSetteiJidoNyukin.loadDatabase();
    await storeSetteiJidoShukkin.loadDatabase();
    await storeSetteiJidoIdo.loadDatabase();

    if (await storeSetteiKouza.countAsync({}) == 0) await storeSetteiKouza.insertAsync(defaultSetteiKouza);
    if (await storeSetteiHimoku.countAsync({}) == 0) await storeSetteiHimoku.insertAsync(defaultSetteiHimoku);
    if (await storeSetteiUchiwake.countAsync({}) == 0) await storeSetteiUchiwake.insertAsync(defaultSetteiUchiwake);
    if (await storeSetteiNyukinMoto.countAsync({}) == 0) await storeSetteiNyukinMoto.insertAsync(defaultSetteiNyukinMoto);
    if (await storeSetteiShukkinSaki.countAsync({}) == 0) await storeSetteiShukkinSaki.insertAsync(defaultSetteiShukkinSaki);
    if (await storeSetteiCredit.countAsync({}) == 0) await storeSetteiCredit.insertAsync(defaultSetteiCredit);
}
//
// #endregion

// #region // データ取得など
//
ipcMain.handle('getItems', async (e, target, cond) => {
    try {
        var items = await getItems(eval(target), cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getItems(store, cond = {}) {
    if (!isEmpty(cond)) {
        logger.debug('getItems()', store.name, formatObj(cond));
    }
    var _cond = { $and:[] };
    if (cond.from) { _cond.$and.push({ hizuke: { $gte: cond.from } }); }
    if (cond.to) { _cond.$and.push({ hizuke: { $lte: cond.to } }); }
    if (cond.notsuitei) { _cond.$and.push({ $not:{suitei:true} }); }
    
    const items = await store.findAsync(_cond).sort({ id:1 });
    return items;
}

ipcMain.handle('upsertItem', async (e, target, item) => {
    try {
        await upsertItem(eval(target), item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function upsertItem(store, item) {
    logger.debug('upsertItem()', store.name, formatObj(item));

    await store.updateAsync({ id:item.id }, item, { upsert:true });
}

ipcMain.handle('deleteItem', async (e, target, item) => {
    try {
        await deleteItem(eval(target), item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteItem(store, item) {
    logger.debug('deleteItem()', store.name, formatObj(item));

    await store.removeAsync({ id:item.id });
}

ipcMain.handle('getSetteiKouza', async (e, arg) => {
    try {
        return await getItems(storeSetteiKouza);
    } catch {
        return [];
    }
})

ipcMain.handle('getSetteiHimoku', async (e, arg) => {
    try {
        return await getItems(storeSetteiHimoku);
    } catch {
        return [];
    }
})

ipcMain.handle('getSetteiUchiwake', async (e, arg) => {
    try {
        return await getItems(storeSetteiUchiwake);
    } catch {
        return [];
    }
})

ipcMain.handle('getSetteiNyukinMoto', async (e, arg) => {
    try {
        return await getItems(storeSetteiNyukinMoto);
    } catch {
        return [];
    }
})

ipcMain.handle('getSetteiShukkinSaki', async (e, arg) => {
    try {
        return await getItems(storeSetteiShukkinSaki);
    } catch {
        return [];
    }
})

ipcMain.handle('getSetteiCredit', async (e, arg) => {
    try {
        return await getItems(storeSetteiCredit);
    } catch {
        return [];
    }
})

ipcMain.handle('dataShubetsuKouza', async (e, arg) => {
    return dataShubetsuKouza;
})

ipcMain.handle('dataShubetsuHimoku', async (e, arg) => {
    return dataShubetsuHimoku;
})

ipcMain.handle('dataSimebi', async (e, arg) => {
    return dataSimebi;
})

ipcMain.handle('dataHikizuki', async (e, arg) => {
    return dataHikizuki;
})

ipcMain.handle('dataHikibi', async (e, arg) => {
    return dataHikibi;
})

ipcMain.handle('dataHindo', async (e, arg) => {
    return dataHindo;
})

ipcMain.handle('dataKyujitsuTaio', async (e, arg) => {
    return dataKyujitsuTaio;
})
//
// #endregion

// #region // 初期値
//
const defaultSetteiKouza = [
    { id:'11', value:"財布", shubetsu:'1', himoku:'201', no:1 },
    { id:'12', value:"○○カード", shubetsu:'1', himoku:'206', no:2 },
    { id:'21', value:"○○銀行", shubetsu:'2', himoku:'299', no:3 },
    { id:'31', value:"●●カード", shubetsu:'3', himoku:'299', no:4 },
];

const defaultSetteiHimoku = [
    { id:'101', shubetsu:'1', value:"給与・賞与", hindo:'1', no:1 },
    { id:'102', shubetsu:'1', value:"商品券・ポイント", hindo:'1', no:2 },
    { id:'199', shubetsu:'1', value:"その他収入", hindo:'9', no:3 },
    { id:'201', shubetsu:'2', value:"食費", hindo:'1', no:4 },
    { id:'202', shubetsu:'2', value:"住居・生活", hindo:'1', no:5 },
    { id:'203', shubetsu:'2', value:"水道・光熱", hindo:'1', no:6 },
    { id:'204', shubetsu:'2', value:"美容・衛生", hindo:'1', no:7 },
    { id:'205', shubetsu:'2', value:"医療", hindo:'1', no:8 },
    { id:'206', shubetsu:'2', value:"交通・車", hindo:'1', no:9 },
    { id:'207', shubetsu:'2', value:"通信", hindo:'1', no:10 },
    { id:'208', shubetsu:'2', value:"教育", hindo:'1', no:11 },
    { id:'209', shubetsu:'2', value:"趣味・娯楽", hindo:'1', no:12 },
    { id:'210', shubetsu:'2', value:"交際", hindo:'1', no:13 },
    { id:'211', shubetsu:'2', value:"保険・税金", hindo:'1', no:14 },
    { id:'212', shubetsu:'2', value:"立替", hindo:'1', no:15 },
    { id:'299', shubetsu:'2', value:"その他支出", hindo:'9', no:16 },
];

const defaultSetteiUchiwake = [
    { id:'1011', himoku:'101', value:"給与", hindo:'1', no:1 },
    { id:'1012', himoku:'101', value:"賞与", hindo:'9', no:2 },
    { id:'1021', himoku:'101', value:"商品券", hindo:'1', no:4 },
    { id:'1022', himoku:'101', value:"ポイント利用", hindo:'1', no:5 },
    { id:'1023', himoku:'101', value:"クーポン利用", hindo:'1', no:6 },
    { id:'1991', himoku:'199', value:"優待・還元", hindo:'1', no:8 },
    { id:'1992', himoku:'199', value:"利息・配当", hindo:'1', no:9 },
    { id:'2011', himoku:'201', value:"食材", hindo:'1', no:11 },
    { id:'2012', himoku:'201', value:"外食", hindo:'1', no:12 },
    { id:'2013', himoku:'201', value:"菓子", hindo:'1', no:13 },
    { id:'2021', himoku:'202', value:"家賃・ローン返済", hindo:'1', no:15 },
    { id:'2022', himoku:'202', value:"家具・家電", hindo:'9', no:16 },
    { id:'2023', himoku:'202', value:"食器・調理器具", hindo:'9', no:17 },
    { id:'2024', himoku:'202', value:"生活雑貨", hindo:'9', no:18 },
    { id:'2025', himoku:'202', value:"消耗雑貨", hindo:'1', no:19 },
    { id:'2026', himoku:'202', value:"修繕・維持", hindo:'9', no:20 },
    { id:'2027', himoku:'202', value:"火災保険", hindo:'1', no:21 },
    { id:'2028', himoku:'202', value:"固定資産税", hindo:'1', no:22 },
    { id:'2031', himoku:'203', value:"上下水道", hindo:'1', no:24 },
    { id:'2032', himoku:'203', value:"電気", hindo:'1', no:25 },
    { id:'2033', himoku:'203', value:"ガス", hindo:'1', no:26 },
    { id:'2034', himoku:'203', value:"灯油", hindo:'1', no:27 },
    { id:'2041', himoku:'204', value:"服", hindo:'9', no:29 },
    { id:'2042', himoku:'204', value:"靴", hindo:'9', no:30 },
    { id:'2043', himoku:'204', value:"アクセサリ", hindo:'9', no:31 },
    { id:'2044', himoku:'204', value:"クリーニング", hindo:'9', no:32 },
    { id:'2045', himoku:'204', value:"理髪・美容", hindo:'1', no:33 },
    { id:'2046', himoku:'204', value:"整髪料・化粧品", hindo:'1', no:34 },
    { id:'2051', himoku:'205', value:"医療費", hindo:'9', no:36 },
    { id:'2052', himoku:'205', value:"医薬品", hindo:'9', no:37 },
    { id:'2061', himoku:'206', value:"鉄道・バス", hindo:'1', no:39 },
    { id:'2062', himoku:'206', value:"レンタカー", hindo:'9', no:40 },
    { id:'2063', himoku:'206', value:"駐車場", hindo:'1', no:41 },
    { id:'2064', himoku:'206', value:"ガソリン", hindo:'1', no:42 },
    { id:'2065', himoku:'206', value:"保守・点検", hindo:'1', no:43 },
    { id:'2066', himoku:'206', value:"自動車保険", hindo:'1', no:44 },
    { id:'2067', himoku:'206', value:"自動車税", hindo:'1', no:45 },
    { id:'2071', himoku:'207', value:"固定電話", hindo:'1', no:47 },
    { id:'2072', himoku:'207', value:"携帯電話", hindo:'1', no:48 },
    { id:'2073', himoku:'207', value:"インターネット", hindo:'1', no:49 },
    { id:'2074', himoku:'207', value:"ＮＨＫ", hindo:'1', no:50 },
    { id:'2075', himoku:'207', value:"郵便・宅配", hindo:'1', no:51 },
    { id:'2081', himoku:'208', value:"学校", hindo:'1', no:53 },
    { id:'2082', himoku:'208', value:"塾・教室", hindo:'1', no:54 },
    { id:'2083', himoku:'208', value:"教育用品", hindo:'1', no:55 },
    { id:'2091', himoku:'209', value:"こづかい", hindo:'1', no:57 },
    { id:'2092', himoku:'209', value:"本・CD・DVD", hindo:'1', no:58 },
    { id:'2093', himoku:'209', value:"レジャー・旅行", hindo:'1', no:59 },
    { id:'2101', himoku:'210', value:"慶弔", hindo:'9', no:61 },
    { id:'2102', himoku:'210', value:"贈答", hindo:'9', no:62 },
    { id:'2103', himoku:'210', value:"会食", hindo:'1', no:63 },
    { id:'2111', himoku:'211', value:"社会保険", hindo:'1', no:65 },
    { id:'2112', himoku:'211', value:"生命保険", hindo:'1', no:66 },
    { id:'2113', himoku:'211', value:"年金保険", hindo:'1', no:67 },
    { id:'2114', himoku:'211', value:"損害保険", hindo:'1', no:68 },
    { id:'2115', himoku:'211', value:"住民税", hindo:'1', no:69 },
    { id:'2121', himoku:'212', value:"経費・交通費", hindo:'1', no:71 },
    { id:'2991', himoku:'299', value:"手数料", hindo:'1', no:73 },
];

const defaultSetteiNyukinMoto = [
    { id:'1011', value:"○○会社", himoku:'101', no:1 },
    { id:'1021', value:"○○ストア", himoku:'102', no:2 },
    { id:'1022', value:"○○カード", himoku:'102', no:3 },
    { id:'1991', value:"○○銀行", himoku:'199', no:4 },
    { id:'1999', value:"(その他)", himoku:'199', no:5 },
];

const defaultSetteiShukkinSaki = [
    { id:'2011', value:"○○ストア", himoku:'201', uchiwake:'2011', no:1 },
    { id:'2012', value:"○○食堂", himoku:'201', uchiwake:'2012', no:2 },
    { id:'2013', value:"喫茶○○", himoku:'201', uchiwake:'2012', no:3 },
    { id:'1991', value:"コンビニ○○", himoku:'299', no:4 },
    { id:'2021', value:"○○雑貨", himoku:'202', uchiwake:'2024', no:5 },
    { id:'2022', value:"○○家電", himoku:'202', uchiwake:'2022', no:6 },
    { id:'2032', value:"○○電力", himoku:'203', uchiwake:'2032', no:7 },
    { id:'2033', value:"○○ガス", himoku:'203', uchiwake:'2033', no:8 },
    { id:'2031', value:"○○水道局", himoku:'203', uchiwake:'2031', no:9 },
    { id:'2041', value:"○○クリーニング", himoku:'204', uchiwake:'2044', no:10 },
    { id:'2042', value:"美容○○", himoku:'204', uchiwake:'2045', no:11 },
    { id:'2042', value:"○○衣料", himoku:'204', uchiwake:'2041', no:12 },
    { id:'2051', value:"○○薬局", himoku:'205', uchiwake:'2051', no:13 },
    { id:'2052', value:"○○医院", himoku:'205', uchiwake:'2052', no:14 },
    { id:'2061', value:"○○交通", himoku:'206', uchiwake:'2061', no:15 },
    { id:'2071', value:"○○電話", himoku:'207', no:16 },
    { id:'2081', value:"○○学校", himoku:'208', uchiwake:'2081', no:17 },
    { id:'2091', value:"○○書店", himoku:'209', uchiwake:'2091', no:18 },
    { id:'2111', value:"○○保険", himoku:'211', no:19 },
    { id:'2113', value:"○○市", himoku:'211', no:20 },
    { id:'2991', value:"○○銀行", himoku:'299', uchiwake:'2991', no:21 },
    { id:'2999', value:"(その他)", himoku:'299', no:22 },
];

const defaultSetteiCredit = [
    { id:'31', value:"31", simebi:31, hikimoto:'21', hikizuki:'1', hikibi:20, no:1 }
];

// 口座種別
const dataShubetsuKouza = [
    { id:'1', value:"現金" },
    { id:'2', value:"銀行口座" },
    { id:'3', value:"クレジット" },
    { id:'4', value:"借入" },
    { id:'5', value:"ポイント" },
];

// 費目種別
const dataShubetsuHimoku = [
    { id:'1', value:"入金" },
    { id:'2', value:"出金" },
];

// 締日
const dataSimebi = [
    { id:  1, value: "1日" },
    { id:  2, value: "2日" },
    { id:  3, value: "3日" },
    { id:  4, value: "4日" },
    { id:  5, value: "5日" },
    { id:  6, value: "6日" },
    { id:  7, value: "7日" },
    { id:  8, value: "8日" },
    { id:  9, value: "9日" },
    { id: 10, value:"10日" },
    { id: 11, value:"11日" },
    { id: 12, value:"12日" },
    { id: 13, value:"13日" },
    { id: 14, value:"14日" },
    { id: 15, value:"15日" },
    { id: 16, value:"16日" },
    { id: 17, value:"17日" },
    { id: 18, value:"18日" },
    { id: 19, value:"19日" },
    { id: 20, value:"20日" },
    { id: 21, value:"21日" },
    { id: 22, value:"22日" },
    { id: 23, value:"23日" },
    { id: 24, value:"24日" },
    { id: 25, value:"25日" },
    { id: 26, value:"26日" },
    { id: 27, value:"27日" },
    { id: 28, value:"28日" },
    { id: 29, value:"29日" },
    { id: 30, value:"30日" },
    { id: 31, value:"31日" },
];

// 引落月
const dataHikizuki = [
    { id:'9', value:"当月", offset:0, no:1 },
    { id:'1', value:"翌月", offset:1, no:2 },
    { id:'2', value:"翌々月", offset:2, no:3 },
];

// 引落日
const dataHikibi = [
    { id:  1, value: "1日" },
    { id:  2, value: "2日" },
    { id:  3, value: "3日" },
    { id:  4, value: "4日" },
    { id:  5, value: "5日" },
    { id:  6, value: "6日" },
    { id:  7, value: "7日" },
    { id:  8, value: "8日" },
    { id:  9, value: "9日" },
    { id: 10, value:"10日" },
    { id: 11, value:"11日" },
    { id: 12, value:"12日" },
    { id: 13, value:"13日" },
    { id: 14, value:"14日" },
    { id: 15, value:"15日" },
    { id: 16, value:"16日" },
    { id: 17, value:"17日" },
    { id: 18, value:"18日" },
    { id: 19, value:"19日" },
    { id: 20, value:"20日" },
    { id: 21, value:"21日" },
    { id: 22, value:"22日" },
    { id: 23, value:"23日" },
    { id: 24, value:"24日" },
    { id: 25, value:"25日" },
    { id: 26, value:"26日" },
    { id: 27, value:"27日" },
    { id: 28, value:"28日" },
    { id: 29, value:"29日" },
    { id: 30, value:"30日" },
    { id: 31, value:"31日" },
];

// 頻度
const dataHindo = [
    { id:'1', value:"日常的", no:1 },
    { id:'2', value:"隔月", no:2 },
    { id:'y', value:"年払", no:3 },
    { id:'9', value:"一時的", no:4 },
];

// 休日対応
const dataKyujitsuTaio = [
    { id:'1', value:"前営業日", offset:-1, no:1 },
    { id:'2', value:"そのまま", offset:0, no:2 },
    { id:'3', value:"翌営業日", offset:1, no:3 }
];
//
// #endregion

// #region // 補助関数
//
function formatHizuke(hizuke) {
    return moment(hizuke).format('YYYY-MM-DD');
}

function ifnull(value, ifvalue) {
    return (value) ? value : ifvalue;
}

function nullif(value, ifvalue) {
    return (value == ifvalue) ? null : value;
}

function Nz(value) {
    return (value) ? Number(value) : 0;
}

function uid() {
    return ("000000000" + Math.floor(Math.random() * 1000000000)).slice(-9);
}

String.prototype.format = function(arg) {
    var func = undefined;

    if (typeof arg == "object") {  // オブジェクトの場合
        func = function(m, k) { return arg[k]; }
    }
    else {  // 複数引数だった場合
        var args = arguments;
        func = function(m, k) { return args[ parseInt(k) ]; }
    }
    return this.replace(/\{(\w+)\}/g, func);
}

function isEmpty(obj) {
    if (obj == null || obj == undefined) return true;
    if (typeof obj == 'object' && Object.keys(obj).length == 0) return true;
    if (typeof obj == 'string' && obj.length == 0) return true;
    if (Array.isArray(obj) && obj.length == 0) return true;
    return false;
}

function formatObj(obj) {
    return JSON.stringify(obj).replace(/"([^"]+)"/g,'$1');
}
//
// #endregion

// #region // 各種設定
//
// 口座設定
//
ipcMain.handle('updateKouza', async (e, item) => {
    try {
        await updateKouza(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateKouza(item) {
    logger.debug('updateKouza()');

    try {
        // 登録を更新
        await storeSetteiKouza.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('updated:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuZandaka],
                [storeTorokuNyukin],
                [storeTorokuShukkin],
                [storeTorokuKouzaIdo],
            ].map(async function(target) {
                var [store] = target;
                if (item.notzandaka) {
                    await store.updateAsync({ kouza:item.id }, { $set:{ notzandaka: item.notzandaka } }, { multi:true });
                    logger.debug('updated:', store.name, 'kouza:', item.id, 'notzandaka:', Nz(item.notzandaka,0));

                    var num = await store.removeAsync({ $and:[{ kouza:item.id }, { suitei:true }] }, { multi:true });
                    logger.debug('removed:', store.name, 'kouza:', item.id, 'num:', num);
                }
                else {
                    await store.updateAsync({ kouza:item.id }, { $unset:{ notzandaka:true} }, { multi:true });
                    logger.debug('updated:', store.name, 'kouza:', item.id, 'notzandaka:', Nz(item.notzandaka,0));
                }
            })
        );
    }
    catch (err) {
        logger.error('updateKouza() failed.', err);
        throw err;
    }
}

ipcMain.handle('deleteKouza', async (e, item) => {
    try {
        await deleteKouza(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteKouza(item) {
    logger.debug('deleteKouza()');

    try {
        // 登録を削除
        await storeSetteiKouza.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuZandaka, 'kouza'],
                [storeTorokuNyukin, 'kouza'],
                [storeTorokuShukkin, 'kouza'],
                [storeTorokuKouzaIdo, 'kouza1'],
                [storeTorokuKouzaIdo, 'kouza2'],
            ].map(async function(target) {
                var [store, column] = target;
                var cond = { [column]: item.id }; var set = { [column]: item.id2 };
                var num = await store.updateAsync(cond, { $set:set }, { multi:true });
                logger.debug('updated:', store.name, 'kouza:', item.id, '-', item.id2);
            }
        ));
    }
    catch (err) {
        logger.error('deleteKouza() failed.', err);
        throw err;
    }
}

// 費目設定
//
ipcMain.handle('deleteHimoku', async (e, item) => {
    try {
        await deleteHimoku(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteHimoku(item) {
    logger.debug('deleteHimoku()');

    try {
        // 登録を削除
        await storeSetteiHimoku.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuNyukin, 'himoku'],
                [storeTorokuShukkin, 'himoku'],
                [storeTorokuShukkin, 'himoku3'],
                [storeTorokuKouzaIdo, 'himoku3'],
                [storeSetteiKouza, 'himoku'],
                [storeSetteiKouza, 'himoku3'],
                [storeSetteiUchiwake, 'himoku'],
                [storeSetteiCredit, 'himoku'],
                [storeSetteiNyukinMoto, 'himoku'],
                [storeSetteiShukkinSaki, 'himoku'],
                [storeSetteiShukkinSaki, 'himoku3'],
            ].map(async function(target) {
                var [store, column] = target;
                var cond = { [column]: item.id }; var set = { [column]: item.id2 };
                var num = await store.updateAsync(cond, { $set:set }, { multi:true });
                logger.debug('updated:', store.name, 'himoku:', item.id, '-', item.id2);
            }
        ));
    }
    catch (err) {
        logger.error('deleteHimoku() failed.', err);
        throw err;
    }
}

// 内訳設定
//
ipcMain.handle('deleteUchiwake', async (e, item) => {
    try {
        await deleteUchiwake(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteUchiwake(item) {
    logger.debug('deleteUchiwake()');

    try {
        // 登録を削除
        await storeSetteiUchiwake.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuNyukin, 'uchiake'],
                [storeTorokuShukkin, 'uchiake'],
                [storeTorokuShukkin, 'uchiake3'],
                [storeTorokuKouzaIdo, 'uchiake3'],
                [storeSetteiKouza, 'uchiake'],
                [storeSetteiKouza, 'uchiake3'],
                [storeSetteiCredit, 'uchiake'],
                [storeSetteiNyukinMoto, 'uchiake'],
                [storeSetteiShukkinSaki, 'uchiake'],
                [storeSetteiShukkinSaki, 'uchiake3'],
            ].map(async function(target) {
                var [store, column] = target;
                var cond = { [column]: item.id }; var set = { [column]: item.id2 };
                var num = await store.updateAsync(cond, { $set:set }, { multi:true });
                logger.debug('updated:', store.name, 'uchiwake:', item.id, '-', item.id2);
            }
        ));
    }
    catch (err) {
        logger.error('deleteUchiwake() failed.', err);
        throw err;
    }
}

// 入金元設定
//
ipcMain.handle('deleteNyukinMoto', async (e, item) => {
    try {
        await deleteNyukinMoto(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteNyukinMoto(item) {
    logger.debug('deleteNyukinMoto()');

    try {
        // 登録を削除
        await storeSetteiNyukinMoto.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuNyukin, 'moto'],
            ].map(async function(target) {
                var [store, column] = target;
                var cond = { [column]: item.id }; var set = { [column]: item.id2 };
                var num = await store.updateAsync(cond, { $set:set }, { multi:true });
                logger.debug('updated:', store.name, 'moto:', item.id, '-', item.id2);
            }
        ));
    }
    catch (err) {
        logger.error('deleteNyukinMoto() failed.', err);
        throw err;
    }
}

// 出金先設定
//
ipcMain.handle('deleteShukkinSaki', async (e, item) => {
    try {
        await deleteShukkinSaki(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteShukkinSaki(item) {
    logger.debug('deleteShukkinSaki()');

    try {
        // 登録を削除
        await storeSetteiShukkinSaki.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        // 各種登録の設定を置換
        await Promise.all([
                [storeTorokuShukkin, 'saki'],
            ].map(async function(target) {
                var [store, column] = target;
                var cond = { [column]: item.id }; var set = { [column]: item.id2 };
                var num = await store.updateAsync(cond, { $set:set }, { multi:true });
                logger.debug('updated:', store.name, 'saki:', item.id, '-', item.id2);
            }
        ));
    }
    catch (err) {
        logger.error('deleteShukkinSaki() failed.', err);
        throw err;
    }
}

// クレジット設定
//
ipcMain.handle('updateCredit', async (e, item) => {
    try {
        await updateCredit(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateCredit(item) {
    logger.debug('updateCredit()');

    try {
        // 登録を更新
        await storeSetteiCredit.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('updated:', formatObj(item));

        /*

        クレジット設定の変更に従って既存の口座間入出金を変更したい
        
        */
    } 
    catch (err) {
        logger.error('updateCredit() failed.', err);
        throw err;
    }
}

ipcMain.handle('deleteCredit', async (e, item) => {
    try {
        await deleteCredit(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteCredit(item) {
    logger.debug('deleteCredit()', formatObj(item));

    try {
        // 登録を削除
        var num = await storeSetteiCredit.removeAsync({ id:item.id });
        logger.debug('deleted:', formatObj(item));

        /*

        クレジット設定の削除に従って既存の口座間入出金を変更したい
        
        */
        var hizuke = formatHizuke(moment()); var kouza = item.value;
        var simebi0 = null; var simebi1 = null;    // 今回／前回の締日
        var hikibi = null;    // 引落日

        var simebi = moment(hizuke).date(Number(items[0].simebi));
        if (simebi.isAfter(moment(hizuke).endOf('month'))){
            simebi = moment(hizuke).endOf('month');
        }
        if (simebi.isSameOrAfter(hizuke)){
            simebi0 = simebi.clone();
            simebi1 = moment(simebi).add(-1,'months');
        }
        else {
            simebi1 = simebi.clone();
            simebi0 = moment(simebi).add(1,'months');
        }
        logger.debug('*simebi:', formatHizuke(simebi0));

        var hikizuki = dataHikizuki.find(function(elem){
            return (elem.value == items[0].hikizuki);
        });
        hikibi = moment(simebi0).add(Number(hikizuki.offset),'months').date(Number(items[0].hikibi));
        logger.debug('*hikibi:', formatHizuke(hikibi));

        hikimoto = items[0].hikimoto;

        // 既存の自動出金は削除
        var num = await storeTorokuKouzaIdo.removeAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hikibi.clone().startOf('month')) } }, { hizuke:{ $lte:formatHizuke(hikibi.clone().endOf('month')) } }, { kouza1:kouza }, { jido:true }] }, { multi:true });
        logger.debug('kouzaido removed: {0} ({1})'.format(formatHizuke(hikibi), num));

    }
    catch (err) {
        logger.error('deleteCredit() failed.', err);
        throw err;
    }    
}
//
// #endregion

// #region // 各種登録
//
// 残高登録
//
ipcMain.handle('updateZandaka', async (e, item) => {
    try {
        await updateZandaka(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateZandaka(item) {
    logger.debug('updateZandaka()');

    if (!item.dt) item.dt = moment().valueOf();

    item.hizuke = formatHizuke(item.hizuke); item.kingaku = Number(item.kingaku);
    item.hizuke9 = formatHizuke(item.hizuke9); item.kingaku9 = Number(item.kingaku9);

    try {
        var hizuke = item.hizuke; var kouza = item.kouza;    // 今回の残高登録
        var hizuke9 = item.hizuke9; var kouza9 = item.kouza9;     // 前回の残高登録
        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録
        var hizuke2 = null; var kingaku2 = null;    // 直後の残高登録

        // 今回の残高を更新
        await storeTorokuZandaka.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('zandaka updated:', formatObj(item));

        // 同じ日付・口座に複数の残高登録がある場合に対応
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { $not:{ suitei:true } }]});
        var kingaku = items.reduce(function(sum, item){ return sum + Nz(item.kingaku); }, 0);

        // 直前の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });

        if (items[0]) {
            hizuke1 = items[0].hizuke; kingaku1 = 0;

            // 直前の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
            (items || []).forEach(function(item){
                kingaku1 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke1, hizuke, kouza);
            
            // 推定出金を計算してセット
            await setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke, kingaku, kouza);

            // 既存の推定残高を削除
            await delSuiteiZandakaBtwn(hizuke1, hizuke, kouza);

            // 推定残高を計算してセット
            await setSuiteiZandakaBtwn(hizuke1, hizuke, kouza);
        }  

        // 直後の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });

        if (items[0]) {
            hizuke2 = items[0].hizuke; kingaku2 = 0;

            // 直後の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke2) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku2 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke, hizuke2, kouza);

            // 推定出金を計算してセット
            await setSuiteiShukkinBtwn(hizuke, kingaku, hizuke2, kingaku2, kouza);
        }

        // 指定した残高登録の以降の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccZandakaOf(hizuke, kouza);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke, kouza);

        // 前回と今回の日付と口座が同じなら
        if (moment(hizuke9).isSame(hizuke,'d') && kouza9 == kouza) {
            return;  // 以降の処理しない
        }

        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録
        var hizuke2 = null; var kingaku2 = null;    // 直後の残高登録

        // 直前の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt:formatHizuke(hizuke9) } }, { kouza:kouza9 }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });

        if (items[0]) {
            hizuke1 = items[0].hizuke; kingaku1 = 0;

            // 直前の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku1 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke1, hizuke9, kouza9);
        }

        // 直後の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke9) } }, { kouza:kouza9 }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });

        if (items[0]) {
            hizuke2 = items[0].hizuke; kingaku2 = 0;

            // 直後の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke2) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku2 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke9, hizuke2, kouza9);
        }

        if (hizuke1 && hizuke2) {
            // 推定出金を計算してセット
            await setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke2, kingaku2, kouza9);
        }

        // 指定した残高登録の以降の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccZandakaOf(hizuke9, kouza9);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke9, kouza9);
    }
    catch (err) {
        logger.error('updateZandaka() failed.', err.message);
        throw err;
    }
}

ipcMain.handle('deleteZandaka', async (e, item) => {
    try {
        await deleteZandaka(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteZandaka(item) {
    logger.debug('deleteZandaka()');

    item.hizuke = formatHizuke(item.hizuke); item.kingaku = Number(item.kingaku);

    try {
        var hizuke = item.hizuke; var kouza = item.kouza;    // 今回の残高登録
        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録
        var hizuke2 = null; var kingaku2 = null;    // 直後の残高登録

        // 今回の残高を削除
        await storeTorokuZandaka.removeAsync({ id:item.id });
        logger.debug('zandaka removed:', formatObj(item));

        // 既存の推定出金を削除
        var num = await storeTorokuShukkin.removeAsync({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { suitei:true }] }, { multi:true });
        logger.debug('shukkin removed: {0} kouza:{1} ({2})'.format(hizuke, kouza, num));

        // 直前の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });

        if (items[0]) {
            hizuke1 = items[0].hizuke; kingaku1 = 0;

            // 直前の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku1 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke1, hizuke, kouza);

            // 既存の推定残高を削除
            await delSuiteiZandakaBtwn(hizuke1, hizuke, kouza);
        }

        // 直後の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });

        if (items[0]) {
            hizuke2 = items[0].hizuke; kingaku2 = 0;

            // 直後の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke2) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku2 += Nz(item.kingaku);
            });

            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke, hizuke2, kouza);

            // 既存の推定出金を削除
            await delSuiteiZandakaBtwn(hizuke, hizuke2, kouza);
        }

        // 同じ日付・口座の残りの残高登録を合計
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { $not:{ suitei:true } }]});
        var kingaku = items.reduce(function(sum, item){ return sum + Nz(item.kingaku); }, 0);
        var hizuke0 = (kingaku != 0) ? hizuke : null;

        // 推定出金を計算してセット
        if (hizuke1 && hizuke2 && !hizuke0) {
            await setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke2, kingaku2, kouza);
        }
        else if (hizuke1 && hizuke0) {
            await setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke, kingaku, kouza);
        }
        else if (hizuke2 && hizuke0) {
            await setSuiteiShukkinBtwn(hizuke, kingaku, hizuke2, kingaku2, kouza);
        }

        if (hizuke1) {
            // 指定した残高登録の以降の入出金実績から推定残高をセット
            await updateSuiteiZandakaAccZandakaOf(hizuke1, kouza);
        }

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke, kouza);
    }
    catch (err) {
        logger.error('deleteZandaka() failed.', err.message);
        throw err;
    }
}

// 指定した日付・口座の残高登録を合計
async function sumZandakaAt(hizuke, kouza) {
    var kingaku = 0;
    var items = await storeTorokuZandaka.findAsync({
        $and:[
            { hizuke:formatHizuke(hizuke) },
            { kouza:kouza },
            { $not:{ suitei:true } }
        ]
    });
    (items || []).forEach(function(item) {
        kingaku += Nz(item.kingaku);
    });
    return kingaku;
}

// 指定された期間の既存の推定出金を削除
async function delSuiteiShukkinBtwn(hizuke1, hizuke0, kouza) {
    logger.debug("delSuiteiShukkinBtwn(hizuke1:{0}, hizuke0:{1}, kouza:{2})".format(hizuke1, hizuke0, kouza));

    try {
        var num = await storeTorokuShukkin.removeAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza:kouza }, { suitei:true }] }, { multi:true });
        logger.debug('shukkin removed: {0} - {1} kouza:{2} ({3})'.format(hizuke1, hizuke0, kouza, num));
    }
    catch (err) {
        logger.error('delSuiteiShukkinBtwn() failed.', err);
        throw err;
    }
}

// 指定された期間の入出金実績から推定出金を計算してセット
async function setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke0, kingaku0, kouza) {
    logger.debug("setSuiteiShukkinBtwn(hizuke1:{0}, kingaku1:{1}, hizuke0:{2}, kingaku0:{3}, kouza:{4})".format(hizuke1, kingaku1, hizuke0, kingaku0, kouza));

    try {
        var kikan = moment(hizuke0).diff(hizuke1,'d');
        var himoku = null; var hindo = null;
        var shukkin = 0; var nyukin = 0;

        // 指定された口座の代表費目を取得
        var item = await storeSetteiKouza.findOneAsync({ id:kouza });
        if (item) {
            himoku = item.himoku;
        }

        // 代表費目の頻度を取得
        var item = await storeSetteiHimoku.findOneAsync({ id:himoku });
        if (item) {
            hindo = item.hindo;
        }

        // 指定された期間の出金実績
        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(item => {
            shukkin += Nz(item.kingaku) + Nz(item.kingaku3);
        });

        // 指定された期間の口座間出金実績
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza1:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(item => {
            shukkin += Nz(item.kingaku1);
        });

        // 指定された期間の入金実績
        var items = await storeTorokuNyukin.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(item => {
            nyukin += Nz(item.kingaku);
        });

        // 指定された期間の口座間入金実績
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza2:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(item => {
            nyukin += Nz(item.kingaku2);
        });

        // 指定された期間の推定出金を計算
        var kingaku = Nz(kingaku1) - Nz(kingaku0) - Nz(shukkin) + Nz(nyukin);

        var d = moment(hizuke1).add(1,'d'); var d0 = d.clone(); var kingaku2; var kingaku3 = 0;

        while (d.isSameOrBefore(hizuke0)) {
            // 期間内の月末日と最終日に推定出金を挿入
            if (d.isSame(moment(d).endOf('month'),'d') || d.isSame(hizuke0)) {

                if (!d.isSame(hizuke0)) {
                    // 期間の推定出金を按分して
                    var n = d.diff(d0,'d');
                    kingaku2 = kikan > 0 ? Math.round(kingaku * n / kikan) : kingaku;
                }
                else {
                    kingaku2 = kingaku - kingaku3;
                }
                if (kingaku2 != 0) {
                    var suitei = {
                        hizuke: formatHizuke(d),
                        himoku: himoku,
                        hindo: hindo,
                        kingaku: Number(kingaku2),
                        shukkin: 'dummy',
                        kouza: kouza,
                        suitei: true,
                    };
                    await storeTorokuShukkin.insertAsync(suitei);
                    logger.debug('shukkin inserted:', formatObj(suitei));
                    kingaku3 += Nz(kingaku2);
                    d0 = d.clone();
                }
            }
            d.add(1,'d');
        }
    } 
    catch (err) {
        logger.error('setSuiteiShukkinBtwn() failed.', err.message);  
        throw err;
    }
}

// 指定された期間の既存の推定残高を削除
async function delSuiteiZandakaBtwn(hizuke1, hizuke0, kouza) {
    logger.debug("delSuiteiZandakaBtwn(hizuke1:{0}, hizuke0:{1}, kouza:{2})".format(hizuke1, hizuke0, kouza));

    try {
        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke0) } }, { kouza:kouza }, { suitei:true }] }, { multi:true });
        logger.debug('zandaka removed: {0} - {1} kouza:{2} ({3})'.format(hizuke1, hizuke0, kouza, num));
    }
    catch (err) {
        logger.error('delSuiteiZandakaBtwn() failed.', err);
        throw err;
    }
}

// 指定した日付の既存の推定残高を削除
async function delSuiteiZandakaAt(hizuke, kouza) {
    logger.debug("delSuiteiZandakaAt(hizuke:{0}, kouza:{1})".format(hizuke, kouza));

    var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { suitei:true }] }, { multi:true });
    logger.debug('zandaka removed: {0} kouza:{1} ({2})'.format(hizuke, kouza, num));
}

// 指定された期間の入出金実績から推定残高を計算してセット
async function setSuiteiZandakaBtwn(hizuke1, hizuke0, kouza) {
    logger.debug("setSuiteiZandakaBtwn(hizuke1:{0}, hizuke0:{1}, kouza:{2})".format(hizuke1, hizuke0, kouza));

    try {
        var d = moment(hizuke1).add(1,'d');  // 期間の先頭日を除く

        while (d.isSameOrBefore(hizuke0)) {
            // 期間内の月末日と最終日に推定残高を挿入
            if (d.isSame(moment(d).endOf('month'),'d') || d.isSame(hizuke0)) {
                await setSuiteiZandakaAt(formatHizuke(d), kouza);
            }
            d.add(1,'d');
        }
    } 
    catch (err) {
        logger.error("setSuiteiZandakaBtwn() failed.", err.message);
        throw err;
    }
}

// 指定した日付の推定残高を計算してセット
async function setSuiteiZandakaAt(hizuke, kouza){
    logger.debug("setSuiteiZandakaAt(hizuke:{0}, kouza:{1})".format(hizuke, kouza));
    
    try {
        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録
        var shukkin = 0; var nyukin = 0;

        // 当日の残高登録に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { $not:{ suitei:true } }] });

        if (items[0]) {
            return;  // 以降の処理しない
        }

        // 直前の残高登録に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt: formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke: -1 });

        if (!items[0]) {
            return;  // 以降の処理しない
        }
        else {
            hizuke1 = items[0].hizuke; kingaku1 = 0;
        }

        // 直前の残高を計算
        var items = await storeTorokuZandaka.findAsync({ $and:[ { hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(function(item, index) {
            kingaku1 += Nz(item.kingaku);
        });

        // 指定された期間の出金実績
        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke) } }, { kouza:kouza }] });
        (items || []).forEach(function(item, index) {
            shukkin += Nz(item.kingaku) + Nz(item.kingaku3);
        });

        // 指定された期間の口座間出金実績
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke) } }, { kouza1: kouza }] });
        (items || []).forEach(function(item, index) {
            shukkin += Nz(item.kingaku1);
        });

        // 指定された期間の入金実績
        var items = await storeTorokuNyukin.findAsync({ $and:[ { hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke) } }, { kouza:kouza }] });
        (items || []).forEach(function(item, index) {
            nyukin += Nz(item.kingaku);
        });

        // 指定された期間の口座間入金実績
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[ { hizuke:{ $gt:formatHizuke(hizuke1) } }, { hizuke:{ $lte:formatHizuke(hizuke) } }, { kouza2:kouza }] });
        (items || []).forEach(function(item, index) {
            nyukin += Nz(item.kingaku2);
        });

        // 推定残高を計算
        var kingaku = Nz(kingaku1) - Nz(shukkin) + Nz(nyukin);

        // 推定残高を挿入
        var suitei = {
            hizuke: formatHizuke(hizuke),
            kingaku: Number(kingaku),
            kouza: kouza,
            suitei: true,
        };
        await storeTorokuZandaka.insert(suitei);
        logger.debug('zandaka inserted:', formatObj(suitei));

    } 
    catch (err) {
        logger.error("setSuiteiZandakaAt() failed.", err.message);
        throw err;
    }
}

// 出金／入金登録
//
ipcMain.handle('updateNyukin', async (e, item) => {
    try {
        await updateNyukin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

ipcMain.handle('updateShukkin', async (e, item) => {
    try {
        await updateShukkin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateNyukin(item) {
    logger.debug('updateNyukin()');
    return await updateNyushukin(storeTorokuNyukin, item);
}

async function updateShukkin(item) {
    logger.debug('updateShukkin()');
    return await updateNyushukin(storeTorokuShukkin, item);
}

async function updateNyushukin(target, item) {

    if (!item.dt) item.dt = moment().valueOf();

    item.hizuke = formatHizuke(item.hizuke); item.kingaku = Number(item.kingaku);
    item.hizuke9 = formatHizuke(item.hizuke9); item.kingaku9 = Number(item.kingaku9);

    if ('$css' in item) delete item.$css;
        
    try {
        var hizuke = item.hizuke; var kouza = item.kouza;    // 今回の入出金登録
        var hizuke9 = item.hizuke9; var kouza9 = item.kouza9;    // 前回の入出金登録

        // 今回の入金／出金登録を更新
        await target.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('nyushukkin updated:', target.name, formatObj(item));

        if (item.notzandaka) {
            return;    // 以降の処理しない
        }

        // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
        await updateSuiteiShukkinAccNyushukkinOf(hizuke, kouza);

        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(hizuke, kouza);

        // 指定したクレジットによる出金から口座間入出金をセット
        await updateKouzaIdoAccCreditShukkinOf(hizuke, kouza);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke, kouza);

        // 前回と今回の日付と口座が同じなら
        if (moment(hizuke9).isSame(hizuke,'d') && kouza9 == kouza) {
            return;  // 以降の処理しない
        }

        // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
        await updateSuiteiShukkinAccNyushukkinOf(hizuke9, kouza9);

        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(hizuke9) }, { kouza:kouza9 }, { suitei:true }] }, { multi:true });
        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(hizuke9, kouza9);

        // 指定したクレジットによる出金から口座間入出金をセット
        await updateKouzaIdoAccCreditShukkinOf(hizuke9, kouza9);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke9, kouza9);

        // 前回と今回の日付が同じ（口座が異なる）なら
        if (moment(hizuke9).isSame(hizuke,'d')) {
            return;  // 以降の処理しない
        }

        var hizuke1 = moment(hizuke).isBefore(hizuke9) ? hizuke : hizuke9;
        var hizuke2 = moment(hizuke).isAfter(hizuke9) ? hizuke : hizuke9;

        // 既存の推定残高を削除
        await delSuiteiZandakaBtwn(hizuke1, hizuke2, kouza);
        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(hizuke1, kouza);
    }
    catch (err) {
       logger.error('updateNyushukkin() failed.', err.message);
       throw err;
    }
}

ipcMain.handle('deleteNyukin', async (e, item) => {
    try {
        await deleteNyukin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

ipcMain.handle('deleteShukkin', async (e, item) => {
    try {
        await deleteShukkin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteNyukin(item) {
    logger.debug('deleteNyukin()');
    return await deleteNyushukin(storeTorokuNyukin, item);
}

async function deleteShukkin(item) {
    logger.debug('deleteShukkin()');
    return await deleteNyushukin(storeTorokuShukkin, item);
}

async function deleteNyushukin(target, item) {

    item.hizuke = formatHizuke(item.hizuke); item.kingaku = Number(item.kingaku);

    try {
        var hizuke = item.hizuke; var kouza = item.kouza;    // 今回の入出金登録

        // 今回の入金／出金登録を削除
        await target.removeAsync({ id:item.id }, item, { upsert:true });
        logger.debug('nyushukkin removed: ', target.name, formatObj(item));

        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.remove({ $and:[{ hizuke:formatHizuke(hizuke) }, { kouza:kouza }, { suitei:true }] }, { multi:true });
        logger.debug('shukkin removed: {0} kouza:{1} ({2})'.format(hizuke, kouza, num));

        // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
        await updateSuiteiShukkinAccNyushukkinOf(hizuke, kouza);

        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(hizuke, kouza);

        // 指定したクレジットによる出金から口座間入出金をセット
        await updateKouzaIdoAccCreditShukkinOf(hizuke, kouza);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(hizuke, kouza);
    }
    catch (err) {
        logger.error('deleteNyushukkin() failed.', err.message);
        throw err;
    }
}

// 指定した入出金実績と前後の残高登録と入出金実績から推定出金を計算してセット
async function updateSuiteiShukkinAccNyushukkinOf(hizuke, kouza) {
    logger.debug("updateSuiteiShukkinAccNyushukkinOf(hizuke:{0}, kouza:{1})".format(hizuke, kouza));

    try {
        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録
        var hizuke2 = null; var kingaku2 = null;    // 直後の残高登録

        // 直前の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });

        if (items[0]) {
            hizuke1 = items[0].hizuke; kingaku1 = 0;

            // 直前の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
            (items || []).forEach(function(item){
                kingaku1 += Nz(item.kingaku);
            });
        }

        // 当日または直後の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });

        if (items[0]) {
            hizuke2 = items[0].hizuke; kingaku2 = 0;

            // 当日または直後の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke2) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
            (items || []).forEach(function(item){
                kingaku2 += Nz(item.kingaku);
            });
        }

        if (hizuke1 && hizuke2) {
            // 既存の推定出金を削除
            await delSuiteiShukkinBtwn(hizuke1, hizuke2, kouza);

            // 推定出金を計算してセット
            await setSuiteiShukkinBtwn(hizuke1, kingaku1, hizuke2, kingaku2, kouza);
        }
    }
    catch (err) {
        logger.error("updateSuiteiShukkinAccNyushukkinOf() failed.", err.message);
        throw err;
    }
}

// 指定した残高登録と以降の入出金実績から推定残高をセット
async function updateSuiteiZandakaAccZandakaOf(hizuke, kouza) {
    logger.debug("updateSuiteiZandakaAccZandakaOf(hizuke:{0}, kouza:{1})".format(hizuke, kouza));
    
    try {
        var hizuke2 = hizuke;    // 直後の入金／出金登録

        // 以降の最後の入金実績
        var items = await storeTorokuNyukin.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }

        // 以降の最後の出金実績
        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }

        // 以降の最後の口座間入金
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza2:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }

        // 以降の最後の口座間出金
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza1:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }
        
        // 以降の最初の残高登録
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }

        // 集計で作成された推定残高
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(hizuke) } }, { kouza:kouza }, { suitei:true }] }).sort({ hizuke:-1 });
        if (items[0]) {
            hizuke2 = (moment(items[0].hizuke).isAfter(hizuke2)) ? items[0].hizuke : hizuke2;
        }

        if (hizuke2) {
            // 既存の推定残高を削除
            await delSuiteiZandakaBtwn(hizuke, hizuke2, kouza);

            // 推定残高を計算してセット
            await setSuiteiZandakaBtwn(hizuke, hizuke2, kouza);
        }
    }
    catch (err) {
        logger.error("updateSuiteiZandakaAccZandakaOf() failed.", err.message);
        throw err;
    }
}

// 指定した入出金実績と以前の入出金実績から推定残高をセット
async function updateSuiteiZandakaAccNyushukkinOf(hizuke, kouza) {
    logger.debug("updateSuiteiZandakaAccNyushukkinOf(hizuke:{0}, kouza:{1})".format(hizuke, kouza));
    
    try {
        var hizuke1 = null; var kingaku1 = null;    // 直前の残高登録

        // 直前の残高に対して
        var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:{ $lt:formatHizuke(hizuke) } }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });

        if (items[0]) {
            hizuke1 = items[0].hizuke; kingaku1 = 0;

            // 直前の残高を取得
            var items = await storeTorokuZandaka.findAsync({ $and:[{ hizuke:formatHizuke(hizuke1) }, { kouza:kouza }, { $not:{ suitei:true } }] }).sort({ hizuke:-1 });
            (items || []).forEach(function(item){
                kingaku1 += Nz(item.kingaku);
            });

            // 推定残高を計算してセット
            await updateSuiteiZandakaAccZandakaOf(hizuke1, kouza);
        }
    }
    catch (err) {
        logger.error("updateSuiteiZandakaAccNyushukkinOf() failed.", err.message);
        throw err;
    }
}

// 指定したクレジットによる出金から口座間入出金をセット
async function updateKouzaIdoAccCreditShukkinOf(hizuke, kouza) {
    logger.debug("updateKouzaIdoAccCreditShukkinOf(hizuke:{0}, kouza:{1})".format(hizuke, kouza));

    try {
        var simebi0 = null; var simebi1 = null;    // 今回／前回の締日
        var hikibi = null;    // 引落日
        var shukkin = 0;    // 出金額
        var hikimoto = null;    // 引落元

        // クレジット設定を確認
        var items = await storeSetteiCredit.findAsync({ value:kouza }).sort({ kouza:1 });
        if (!items[0]) {
            return;    // 以降の処理しない
        }

        var closeDay = Number(items[0].simebi);
        var closeMonth = moment(hizuke).startOf('month');
        var simebi = closeMonth.clone().date(Math.min(closeDay, closeMonth.daysInMonth()));
        if (simebi.isSameOrAfter(hizuke)){
            simebi0 = simebi.clone();
            var prevMonth = closeMonth.clone().subtract(1,'months');
            simebi1 = prevMonth.date(Math.min(closeDay, prevMonth.daysInMonth()));
        }
        else {
            simebi1 = simebi.clone();
            var nextMonth = closeMonth.clone().add(1,'months');
            simebi0 = nextMonth.date(Math.min(closeDay, nextMonth.daysInMonth()));
        }
        logger.debug('*simebi:', formatHizuke(simebi0));

        var hikizuki = dataHikizuki.find(function(elem){
            return (elem.id == items[0].hikizuki);
        });
        hikibi = moment(simebi0).add(Number(hikizuki.offset),'months').date(Number(items[0].hikibi));
        logger.debug('*hikibi:', formatHizuke(hikibi));

        hikimoto = items[0].hikimoto;

        // 指定された期間の出金実績
        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(simebi1) } }, { hizuke:{ $lte:formatHizuke(simebi0) } }, { kouza:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(function(item, index){
            shukkin += item.kingaku + Nz(item.kingaku3);
        });

        // 指定された期間の入金実績
        var items = await storeTorokuNyukin.findAsync({ $and:[{ hizuke:{ $gt:formatHizuke(simebi1) } }, { hizuke:{ $lte:formatHizuke(simebi0) } }, { kouza:kouza }, { $not:{ suitei:true } }] });
        (items || []).forEach(function(item, index){
            shukkin -= Nz(item.kingaku);
        });
        logger.debug('*kingaku:', shukkin);

        // 自動でない出金を確認
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hikibi.clone().startOf('month')) } }, { hizuke:{ $lte:formatHizuke(hikibi.clone().endOf('month')) } }, { kouza2:kouza }, { $not:{ jido:true } }] }, { multi:true });
        if (items[0]) {
            logger.debug('kouzaido skipped:', formatObj(items[0]));
            return;  // 以降の処理しない
        }

        // 既存の自動出金は削除
        await storeTorokuKouzaIdo.remove({ $and:[{ hizuke:{ $gte:formatHizuke(hikibi.clone().startOf('month')) } }, { hizuke:{ $lte:formatHizuke(hikibi.clone().endOf('month')) } }, { kouza2:kouza }, { jido:true }] }, { multi:true });

        if (shukkin > 0) {
            // 引落の自動出金を挿入
            var jido = {
                id: uid(),
                hizuke: formatHizuke(hikibi),
                kouza1: hikimoto,
                kouza2: kouza,
                kingaku1: Number(shukkin),
                kingaku2: Number(shukkin),
                jido: true,
            }
            await storeTorokuKouzaIdo.insertAsync(jido);
            logger.debug('kouzaido inserted:', formatObj(jido));
        }

        if (hikibi) {
            // 既存の推定残高を削除
            await delSuiteiZandakaAt(formatHizuke(hikibi), hikimoto);

            // 推定残高を計算してセット
            await setSuiteiZandakaAt(formatHizuke(hikibi), hikimoto);
        }
    }
    catch (err) {
        logger.error("updateKouzaIdoAccCreditShukkinOf() failed.", err.message);
        throw err;
    }
}

// 指定した日付の直後の自動口座移動（引落）を更新
async function updateJidoKouzaIdoOf(hizuke, kouza) {
    logger.debug("updateJidoKouzaIdoOf(hizuke:{0}, kouza:{1})".format(hizuke, kouza));

    try {
        var hizuke8 = null;

        // 当日または直後の自動口座移動に対して
        var items =  storeTorokuKouzaIdo.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(hizuke) } }, { kouza1:kouza }, { jido:true }] }).sort({ hizuke:1 });

        if (items[0]) {
            hizuke8 = items[0].hizuke;

            // 既存の推定残高を削除
            await delSuiteiZandakaAt(hizuke8, kouza);

            // 推定残高を計算してセット
            await setSuiteiZandakaAt(hizuke8, kouza);
        }
    }
    catch (err) {
        logger.error("updateJidoKouzaIdoOf() failed.", err.message);
        throw err;
    }
}

// 口座間入出金登録
//
ipcMain.handle('updateKouzaIdo', async (e, item) => {
    try {
        await updateKouzaIdo(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateKouzaIdo(item) {
    logger.debug('updateKouzaIdo()');

    if (!item.dt) item.dt = moment().valueOf();

    item.hizuke = formatHizuke(item.hizuke); item.hizuke9 = formatHizuke(item.hizuke9);
    item.kingaku1 = Number(item.kingaku1); item.kingaku2 = Number(item.kingaku2);
        
    try {
        // 今回の口座間入出金を更新
        await storeTorokuKouzaIdo.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('kouzaido updated:', formatObj(item));

        {
            // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
            await updateSuiteiShukkinAccNyushukkinOf(item.hizuke, item.kouza1);

            // 指定した入出金実績と以前の入出金実績から推定残高をセット
            await updateSuiteiZandakaAccNyushukkinOf(item.hizuke, item.kouza1);

            // 指定した日付の直後の自動口座移動（引落）を更新
            await updateJidoKouzaIdoOf(item.hizuke, item.kouza1);
        }

        if (!item.asshukkin) {
            // 入金先の口座を出金先とみなす指定のときは以降の処理しない

            // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
            await updateSuiteiShukkinAccNyushukkinOf(item.hizuke, item.kouza2);

            // 指定した入出金実績と以前の入出金実績から推定残高をセット
            await updateSuiteiZandakaAccNyushukkinOf(item.hizuke, item.kouza2);
            
            // 指定した日付の直後の自動口座移動（引落）を更新
            await updateJidoKouzaIdoOf(item.hizuke, item.kouza2);
        }

        // 前回と今回の日付と口座が同じなら
        if (moment(item.hizuke9).isSame(item.hizuke,'d') && item.kouza1q == item.kouza1 && item.kouza2q == item.kouza2) {
            return;  // 以降の処理しない
        }

        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(item.hizuke9) }, { kouza:item.kouza1q }, { suitei:true }] }, { multi:true });
        logger.debug('zandaka removed: {0} kouza:{1} ({2})'.format(item.hizuke9, item.kouza1q, num));

        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(item.hizuke9) }, { kouza:item.kouza2q }, { suitei:true }] }, { multi:true });
        logger.debug('zandaka removed: {0} kouza:{1} ({2})'.format(item.hizuke9, item.kouza2q, num));

        {
            // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
            await updateSuiteiShukkinAccNyushukkinOf(item.hizuke9, item.kouza1q);

            // 指定した入出金実績と以前の入出金実績から推定残高をセット
            await updateSuiteiZandakaAccNyushukkinOf(item.hizuke9, item.kouza1q);

            // 指定した日付の直後の自動口座移動（引落）を更新
            await updateJidoKouzaIdoOf(item.hizuke9, item.kouza1q);
        }

        if (!item.asshukkin) {
            // 入金先の口座を出金先とみなす指定のときは以降の処理しない

            // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
            await updateSuiteiShukkinAccNyushukkinOf(item.hizuke9, item.kouza2q);

            // 指定した入出金実績と以前の入出金実績から推定残高をセット
            await updateSuiteiZandakaAccNyushukkinOf(item.hizuke9, item.kouza2q);
        
            // 指定した日付の直後の自動口座移動（引落）を更新
            await updateJidoKouzaIdoOf(item.hizuke9, item.kouza2q);
        }
    }
    catch (err) {
        logger.error('updateKouzaIdo() failed.', err.message);
        throw err;
    }
}

ipcMain.handle('deleteKouzaIdo', async (e, item) => {
    try {
        await deleteKouzaIdo(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteKouzaIdo(item) {
    logger.debug('deleteKouzaido()', formatObj(item));

    item.hizuke = formatHizuke(item.hizuke); item.kingaku1 = Number(item.kingaku1); item.kingaku2 = Number(item.kingaku2);

    try {
        // 今回の口座間入出金を削除
        await storeTorokuKouzaIdo.removeAsync({ id:item.id });
        logger.debug('kouzaido removed:', formatObj(item));
        
        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(item.hizuke) }, { kouza:item.kouza1 }, { suitei:true }] }, { multi:true });
        logger.debug('zandaka removed: {0} kouza:{1} ({2})'.format(item.hizuke, item.kouza1, num));

        // 既存の推定残高を削除
        var num = await storeTorokuZandaka.removeAsync({ $and:[{ hizuke:formatHizuke(item.hizuke) }, { kouza:item.kouza2 }, { suitei:true }] }, { multi:true });
        logger.debug('zanaka removed: {0} kouza:{1} ({2})'.format(item.hizuke, item.kouza2, num));

        // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
        await updateSuiteiShukkinAccNyushukkinOf(item.hizuke, item.kouza1);

        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(item.hizuke, item.kouza1);

        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(item.hizuke, item.kouza1);
        
        // 指定した入出金実績と前後の残高登録と入出金実績から推定出金をセット
        await updateSuiteiShukkinAccNyushukkinOf(item.hizuke, item.kouza2);

        // 指定した入出金実績と以前の入出金実績から推定残高をセット
        await updateSuiteiZandakaAccNyushukkinOf(item.hizuke, item.kouza2);
        
        // 指定した日付の直後の自動口座移動（引落）を更新
        await updateJidoKouzaIdoOf(item.hizuke, item.kouza2);
    }
    catch (err) {
        logger.error('deleteKouzaIdo() failed.', err.message);
        throw err;
    }
}

// 同時入出金登録
//
ipcMain.handle('updateDojiNyushukin', async (e, item) => {
    try {
        await updateDojiNyushukin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateDojiNyushukin(item) {
    logger.debug('updateNyushukin()');

    if (!item.dt) item.dt = moment().valueOf();

    item.hizuke = formatHizuke(item.hizuke); item.hizuke9 = formatHizuke(item.hizuke9);
    item.kingaku = Number(item.kingaku); item.kingaku9 = Number(item.kingaku9);

    try {
        // 今回の同時入出金登録を更新
        await storeTorokuDojiNyushukin.updateAsync({ id:item.id }, item, { upsert:true });
        logger.debug('dojinyushukin updated:', formatObj(item));

        // 推定出金や推定残高の登録は不要

        // 前回と今回の日付と入金元と出金先が同じなら
        if (moment(item.hizuke9).isSame(item.hizuke,'d') && item.moto9 == item.moto && item.saki9 == item.saki) {
            return;  // 以降の処理しない
        }

        // 推定出金や推定残高の登録は不要
    }
    catch (err) {
        logger.error('updateDojiNyushukin() failed.', err.message);
        throw err;
    }
}

ipcMain.handle('deleteDojiNyushukin', async (e, item) => {
    try {
        await deleteDojiNyushukin(item);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function deleteDojiNyushukin(item) {
    logger.debug('deleteDojiNyushukin()', formatObj(item));

    item.hizuke = formatHizuke(item.hizuke); item.kingaku = Number(item.kingaku);

    try {
        // 今回の同時入出金登録を削除
        await storeTorokuDojiNyushukin.removeAsync({ id:item.id });
        logger.debug('dojinyushukin removed:', formatObj(item));

        // 推定出金や推定残高の登録は不要
    }
    catch (err) {
        logger.error('deleteDojiNyushukin() failed.', err.message);
        throw err;
    }
}

// 出金自動設定
//
ipcMain.handle('getShukkin', async (e, cond) => {
    try {
        var items = await getShukkin(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getShukkin(cond) {
    logger.debug('getShukkin()', formatObj(cond));

    try {
        var buf = [];

        var items = await getJidoShukkin(cond);
        if (items) {
            for (var item of items) {
                await updateShukkin(item);
            }
        }
        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(cond.hizuke1) } }, { hizuke:{ $lte:formatHizuke(cond.hizuke0) } }, { $not:{ suitei:true } }] });
        if (items) {
            buf = buf.concat(items);
        }

        return buf;
    }
    catch (err) {
        logger.error('getShukkin() failed.', err.message);
        throw err;
    }
}

async function getJidoShukkin(cond) {
    logger.debug("getJidoShukkin(hizuke1:{0}, hizuke0:{1})".format(cond.hizuke1, cond.hizuke0));

    try {
        var buf = [];

        // 自動出金の設定を取得
        var items = await storeSetteiJidoShukkin.findAsync({}).sort({ no:1 });
        if (items) {
            for (var item of items) {
                var d1 = cond.hizuke1;
                if (item.start) d1 = item.start;
                var d0 = cond.hizuke0;
                if (item.end) d0 = item.end;
                var items = await getJidoShukkinBtwn(d1, d0, item);
                if (items) {
                    buf = buf.concat(items);
                }
            }
        }

        return buf;
    }
    catch (err) {
        logger.error('getJidoShukkin() failed.', err.message);
        throw err;
    }
}

async function getJidoShukkinBtwn(hizuke1, hizuke2, item) {
    logger.debug('getJidoShukkinBtwn(hizuke1:{0}, hizuke2:{1}, kouza:{2}, saki:{3})'.format(hizuke1, hizuke2, item.kouza, item.saki));

    try {
        var buf = [];

        var d = moment(hizuke1);
        while (d.isSameOrBefore(hizuke2)) {
            if (d.date() == item.dayofmonth) {
                var e = d.clone();
                var offset = dataKyujitsuTaio.find(function(elem){
                    return (elem.id == item.kyujitsu);
                }).offset;
                if (offset != 0) {
                    while (e.day() == 0 || e.day() == 6) {
                        e.add(1 * offset,'d');
                    }
                }
                var jido = {
                    id: uid(),
                    hizuke: formatHizuke(e),
                    kouza: item.kouza,
                    kingaku: Number(item.kingaku),
                    saki: item.saki,
                    himoku: item.himoku,
                    uchiwake: item.uchiwake,
                    hindo: item.hindo,
                    shosai: item.shosai,
                    ...(item.kingaku1 && { kingaku1: Number(item.kingaku1) }),
                    ...(item.kingaku3 && { kingaku3: Number(item.kingaku3) }),
                    ...(item.himoku3 && { himoku3: item.himoku3 }),
                    ...(item.uchiwake3 && { uchiwake3: item.uchiwake3 }),
                    jido: true,
                };
                // 既に登録あるか
                var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:formatHizuke(moment(jido.hizuke).add(-3,'d')) } }, 
                    { hizuke:{ $lte:formatHizuke(moment(jido.hizuke).add(3,'d')) } }, { kouza:jido.kouza }, { saki:jido.saki }] });
                if (items[0]) {
                    logger.debug('already exists:', formatObj(items[0]));
                }
                else {
                    buf.push(jido);
                }
            }
            d.add(1,'d');
        }
        
        return buf;
    }
    catch (err) {
        logger.error('getJidoShukkinBtwn() failed.', err.message);
        throw err;
    }
}

// #endregion

// #region 推移／集計／他
//
// 残高推移
//
ipcMain.handle('getSuiiZandaka', async (e, cond) => {
    try {
        var items = await getSuiiZandaka(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getSuiiZandaka(cond) {
    logger.debug('getSuiiZandaka()', formatObj(cond));

    try {
        var _cond = { $and:[
            { hizuke:{ $gte:cond.from } },
            { hizuke:{ $lte:cond.to } }
        ] };

        var items = await storeTorokuZandaka.findAsync(_cond);
        return (items || []);
    }
    catch (err) {
        logger.error('getSuiiZandaka() failed.', err.message);
        throw err;
    }
}

// 入金推移
//
ipcMain.handle('getSuiiNyukin', async (e, cond) => {
    try {
        var items = await getSuiiNyukin(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getSuiiNyukin(cond) {
    logger.debug('getSuiiNyukin()', formatObj(cond));

    try {
        var _cond = { $and:[
            { hizuke:{ $gte:cond.from } },
            { hizuke:{ $lte:cond.to } }
        ] };

        var buf = [];

        var items = await storeTorokuNyukin.findAsync(_cond);
        if (items) {
            items.forEach(function(item){
                item.nyukin = item.kingaku;
            });
            buf = buf.concat(items);
        }
        var items = await storeTorokuKouzaIdo.findAsync({ $and:[_cond, { asshukkin:{ $nin:[1, true] } }] });
        if (items) {
            items.forEach(function(item, index){
                item.id = uid();
                item.kouza = item.kouza2;
                item.himoku = item.himoku2;
                item.nyukin = item.kingaku2;
                item.moto = item.kouza1;
            });
            buf = buf.concat(items);
        }

        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            items.forEach(function(item){
                item.id = uid();
                item.himoku = item.himoku1;
                item.uchiwake = item.uchiwake1;
                item.nyukin = item.kingaku;
            });
            buf = buf.concat(items);
        }

        return buf;
    } 
    catch (err) {
        logger.error('getSuiiNyukin() failed.', err.message);
        throw err;
    }
}

// 出金推移
//
ipcMain.handle('getSuiiShukkin', async (e, cond) => {
    try {
        var items = await getSuiiShukkin(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getSuiiShukkin(cond) {
    logger.debug('getSuiiShukkin()', formatObj(cond));

    try {
        var _cond = { $and:[
            { hizuke:{ $gte:cond.from } },
            { hizuke:{ $lte:cond.to } }
        ] };

        var buf = [];

        var items = await storeTorokuShukkin.findAsync(_cond);
        if (items) {
            items.forEach(function(item, index){
                item.shukkin = item.kingaku;
            });
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { kingaku3:{ $exists:true } }, { kingaku3:{ $ne:null } }, { kingaku3:{ $ne:0 } }] });
        if (items) {
            items.forEach(function(item, index) {
                item.id = uid();
                item.himoku = item.himoku3;
                item.uchiwake = item.uchiwake3;
                item.shukkin = item.kingaku3;
            });
            buf = buf.concat(items);
        }

        var items = await storeTorokuKouzaIdo.findAsync(_cond);
        if (items) {
            items.forEach(function(item, index){
                item.id = uid();
                item.kouza = item.kouza1;
                item.himoku = item.himoku1;
                item.shukkin = Nz(item.kingaku1) - Nz(item.kingaku3);
                item.saki = item.kouza2;
            });
            buf = buf.concat(items);
        }

        var items = await storeTorokuKouzaIdo.findAsync({ $and:[_cond, { asshukkin:{ $in:[1, true] } }] });
        if (items) {
            for (var item of items) {
                var kouza = await storeSetteiKouza.findOneAsync({ id:item.kouza2 });
                item.id = uid();
                item.kouza = item.kouza2;
                item.himoku = kouza.himoku;
                item.hindo = kouza.hindo;
                item.shukkin = item.kingaku2;
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuKouzaIdo.findAsync({ $and:[_cond, { kingaku3:{ $exists:true } }, { kingaku3:{ $ne:null } }, { kingaku3:{ $ne:0 } }] });
        if (items) {
            items.forEach(function(item, index){
                item.id = uid();
                item.kouza = item.kouza1;
                item.himoku = item.himoku3;
                item.shukkin = item.kingaku3;
                item.saki = item.kouza2;
            });
            buf = buf.concat(items);
        }

        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            items.forEach(function(item){
                item.id = uid();
                item.himoku = item.himoku2;
                item.uchiwake = item.uchiwake2;
                item.shukkin = item.kingaku;
            });
            buf = buf.concat(items);
        }

        return buf;
    }
    catch (err) {
        logger.error('getSuiiShukkin() failed.', err.message);
        throw err;
    }
}

// 入出金推移
//
ipcMain.handle('getSuiiNyuShukkin', async (e, cond) => {
    try {
        var items = await getSuiiNyuShukkin(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getSuiiNyuShukkin(cond) {
    logger.debug('getSuiiNyuShukkin()', formatObj(cond));

    try {
        var buf = [];

        // 入金推移
        var items = await getSuiiNyukin(cond);
        buf = buf.concat(items);

        // 出金推移
        var items = await getSuiiShukkin(cond);
        buf = buf.concat(items);

        return buf;
    } 
    catch (err) {
        logger.error('getSuiiNyuShukkin() failed.', err.message);
        throw err;
    }
}

// 費目別集計
//
ipcMain.handle('getShukeiHimoku', async (e, cond) => {
    try {
        var items = await getShukeiHimoku(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getShukeiHimoku(cond) {
    logger.debug('getShukeiHimoku()', formatObj(cond));

    try {
        var _cond = { $and:[
            { hizuke:{ $gte:cond.from } },
            { hizuke:{ $lte:cond.to } }
        ] };

        var buf = [];

        var items = await storeTorokuNyukin.findAsync(_cond);
        if (items) {
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { hindo:{ $nin:['2','y'] } }] });
        if (items) {
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { kingaku3:{ $exists:true } }, { kingaku3:{ $ne:null } }, { kingaku3:{ $ne:0 } }, { hindo:{ $nin:['2', 'y'] } }] });
        if (items) {
            for (var item of items) {
                item.kingaku = item.kingaku3;
                item.himoku = item.himoku3;
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:moment(cond.from).subtract(11, 'months').format('YYYY-MM-DD') } }, { hizuke:{ $lte: cond.to } }, { hindo:{ $in:['2','y'] } }] });
        if (items) {
            for (var item of items) {
                var split = splitShukkinByMonth(item.hizuke, Nz(item.kingaku), item.himoku, item.hindo == '2' ? 2 : 12, cond.from, cond.to);
                buf = buf.concat(split);
            }
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:moment(cond.from).subtract(11, 'months').format('YYYY-MM-DD') } }, { hizuke:{ $lte: cond.to } }, { hindo:{ $in:['2','y'] } }, { kingaku3:{ $ne:null } }] });
        if (items) {
            for (var item of items) {
                var split = splitShukkinByMonth(item.hizuke, Nz(item.kingaku3), item.himoku3, item.hindo == '2' ? 2 : 12, cond.from, cond.to);
                buf = buf.concat(split);
            }
        }

        var items = await storeTorokuKouzaIdo.findAsync({ $and:[_cond, { asshukkin:{ $in:[1, true] } }] });
        if (items) {
            for (var item of items) {
                var kouza = await storeSetteiKouza.findOneAsync({ id:item.kouza2 });
                item.kingaku = item.kingaku2;
                item.himoku = kouza.himoku;
                item.hindo = kouza.hindo;
            }
            buf = buf.concat(items);
        }        

        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            items.forEach(function(item, index){
                item.himoku = item.himoku1;
                item.uchiwake = item.uchiwake1;
            });
            buf = buf.concat(items);
        }
        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            for (var item of items) {
                item.himoku = item.himoku2;
                item.uchiwake = item.uchiwake2;
            }
            buf = buf.concat(items);
        }

        // 月ごとに集計
        buf = buf.reduce(function(result, current){
            var element = result.find(function(p, i) {
                return p.tsuki == moment(current.hizuke).format("YYYY-MM");
            });
            if (!element) {
                result.push({
                    tsuki: moment(current.hizuke).format("YYYY-MM"),
                    hizuke: moment(current.hizuke).endOf('month').format("YYYY-MM-DD"),
                    count: 1,
                    [current.himoku]: Nz(current.kingaku),
                    ["{0}.{1}".format(current.himoku, current.hindo)]: Nz(current.kingaku),
                });
            } 
            else {
                element.count ++; 
                element[current.himoku] = Nz(element[current.himoku]) + Nz(current.kingaku);
                element["{0}.{1}".format(current.himoku, current.hindo)] = Nz(element["{0}.{1}".format(current.himoku, current.hindo)]) + Nz(current.kingaku);
            }
            return result;
        }, []);

        return buf;
    } 
    catch (err) {
        logger.error('getShukeiHimoku() failed.', err.message);
        throw err;
    }
}

function splitShukkinByMonth(hizuke, kingaku, himoku, months, from, to) {

    if (!kingaku) return [];

    var sign = Math.sign(kingaku);
    var base = Math.floor(Math.abs(kingaku) / months);
    var rem = Math.abs(kingaku) - base * months;
    var buf = [];
    for (let n = 0; n < months; n++) {
        var m = moment(hizuke).startOf('month').add(n, 'months').endOf('month').format('YYYY-MM-DD');
        if (from && moment(m).isBefore(moment(from).startOf('month'))) continue;
        if (to && moment(m).isAfter(to)) break;
        buf.push({
            id: uid(),
            hizuke: m,
            kingaku: sign * ((n < months - 1) ? base : base + rem),
            himoku: himoku,
            hindo: '1',
        });
    }
    return buf;
}

// 入出金残高集計
//
ipcMain.handle('getShukeiZandaka', async (e, cond) => {
    try {
        var items = await getShukeiZandaka(cond);
        return [items, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getShukeiZandaka(cond) {
    logger.debug('getShukeiZandaka()', formatObj(cond));

    try {
        var _cond = { $and:[] };
        if (cond.from) { _cond.$and.push({ hizuke: { $gte: cond.from } }); }
        if (cond.to) { _cond.$and.push({ hizuke: { $lte: cond.to } }); }

        var buf = [];

        var items = await storeTorokuNyukin.findAsync(_cond);
        if (items) {
            for (var item of items) {
                item.nyukin = item.kingaku;
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { hindo:{ $nin:['2','y'] } }] });
        if (items) {
            for (var item of items) {
                item.shukkin = Nz(item.kingaku) + Nz(item.kingaku3);
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { hindo:{ $in:['2','y'] } }] });
        if (items) {
            for (var item of items) {
                item.shukkin = Nz(item.kingaku);
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[_cond, { hindo:{ $in:['2','y'] } }, { kingaku3:{ $ne:null } }] });
        if (items) {
            for (var item of items) {
                item.shukkin = Nz(item.kingaku3);
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:moment(cond.from).subtract(11, 'months').format('YYYY-MM-DD') } }, { hizuke:{ $lte: cond.to } }, { hindo:{ $in:['2','y'] } }] });
        if (items) {
            for (var item of items) {
                var split = splitShukkinByMonth(item.hizuke, Nz(item.kingaku), item.himoku, item.hindo == '2' ? 2 : 12, cond.from, cond.to);
                for (var elem of split) {
                    elem.shukkin2 = elem.kingaku;
                }
                buf = buf.concat(split);
            }
        }

        var items = await storeTorokuShukkin.findAsync({ $and:[{ hizuke:{ $gte:moment(cond.from).subtract(11, 'months').format('YYYY-MM-DD') } }, { hizuke:{ $lte: cond.to } }, { hindo:{ $in:['2','y'] } }, { kingaku3:{ $ne:null } }] });
        if (items) {
            for (var item of items) {
                var split = splitShukkinByMonth(item.hizuke, Nz(item.kingaku3), item.himoku3, item.hindo == '2' ? 2 : 12, cond.from, cond.to);
                for (var elem of split) {
                    elem.shukkin2 = elem.kingaku;
                }
                buf = buf.concat(split);
            }
        }

        var items = await storeTorokuKouzaIdo.findAsync({ $and:[_cond, { asshukkin:{ $in:[1, true] } }] });
        if (items) {
            for (var item of items) {
                item.kouza = item.kouza2;
                item.shukkin = item.kingaku2;
            }
            buf = buf.concat(items);
        }        

        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            for (var item of items) {
                item.nyukin = item.kingaku;
            }
            buf = buf.concat(items);
        }

        var items = await storeTorokuDojiNyushukin.findAsync(_cond);
        if (items) {
            for (var item of items) {
                item.shukkin = item.kingaku;
            }
            buf = buf.concat(items);
        }

        // 設定されている口座の全てに対して
        var items = await storeSetteiKouza.findAsync({});
        if (items) {
            for (var item of items) {
                logger.debug('*kouza:', item.id, item.value);
                // 指定された期間に対して
                var d1 = _cond.$and[0].hizuke.$gte;
                if (!d1) d1 = cond.$and[1].hizuke.$gte;
                var d2 = _cond.$and[0].hizuke.$lte;
                if (!d2) d2 = _cond.$and[1].hizuke.$lte;
                var kouza = item.id;

                if (d1 && d2) {
                    // 既存の推定残高を削除
                    await delSuiteiZandakaBtwn(d1, d2, kouza);

                    // 推定残高を計算してセット
                    await setSuiteiZandakaBtwn(d1, d2, kouza);
                }
            }
        }

        var items = await storeTorokuZandaka.findAsync(_cond);
        if (items) {
            for (var item of items) {
                item.zandaka = item.kingaku;
                if (moment(item.hizuke).isSame(moment(item.hizuke).endOf('month'),'d')){
                    buf.push(item);
                }
            }
        }

        // 月ごとに集計
        buf = buf.reduce(function(result, current){
            var elem = result.find(function(p) {
                return (p.tsuki == moment(current.hizuke).format("YYYY-MM"));
            });
            if (!elem) {
                result.push({
                    tsuki: moment(current.hizuke).format("YYYY-MM"),
                    hizuke: moment(current.hizuke).endOf('month').format("YYYY-MM-DD"),
                    count: 1,
                    nyukin: Nz(current.nyukin),
                    shukkin: Nz(current.shukkin),
                    zougen: Nz(current.nyukin) - Nz(current.shukkin),
                    zandaka: Nz(current.zandaka),
                    nyukin1: current.hindo == '1' ? Nz(current.nyukin) : 0,
                    shukkin1: (current.hindo == '1' ? Nz(current.shukkin) : 0) + Nz(current.shukkin2),
                    zougen1: (current.hindo == '1' ? Nz(current.nyukin) - Nz(current.shukkin) : 0) - Nz(current.shukkin2),
                });
            } 
            else {
                elem.count ++; 
                elem.nyukin += Nz(current.nyukin);
                elem.shukkin += Nz(current.shukkin);
                elem.zougen += (Nz(current.nyukin) - Nz(current.shukkin));
                elem.zandaka += Nz(current.zandaka);
                elem.nyukin1 += (current.hindo == '1' ? Nz(current.nyukin) : 0);
                elem.shukkin1 += (current.hindo == '1' ? Nz(current.shukkin) : 0) + Nz(current.shukkin2);
                elem.zougen1 += (current.hindo == '1' ? Nz(current.nyukin) - Nz(current.shukkin) : 0) - Nz(current.shukkin2);
            }
            return result;
        }, []);

        return buf;
    }
    catch (err) {
        logger.error('getShukeiZandaka() failed.', err.message);
        throw err;
    }
}

// 全データを取得
//
ipcMain.handle('getAllData', async (e) => {
    try {
        var data = await getAllData();
        return [data, null];
    } catch (err) {
        return [null, err.message];
    }
});

async function getAllData() {
    logger.debug('getAllData()');

    var buf = {};

    var targets = [
        [storeTorokuZandaka, 'TorokuZandaka'],
        [storeTorokuNyukin, 'TorokuNyukin'],
        [storeTorokuShukkin, 'TorokuShukkin'],
        [storeTorokuKouzaIdo, 'TorokuKouzaIdo'],
        [storeSetteiKouza, 'SetteiKouza'], 
        [storeSetteiHimoku, 'SetteiHimoku'],
        [storeSetteiUchiwake, 'SetteiUchiwake'],
        [storeSetteiNyukinMoto, 'SetteiNyukinMoto'],
        [storeSetteiShukkinSaki, 'SetteiShukkinSaki'],
        [storeSetteiCredit, 'SetteiCredit'],
        [storeSetteiJidoNyukin, 'SetteiJidoNyukin'],
        [storeSetteiJidoShukkin, 'SetteiJidoShukkin'],
        [storeSetteiJidoIdo, 'SetteiJidoIdo'],
    ];
    for (var target of targets) {
        var [store, name] = target;
        var items = await store.findAsync({});
        if (items) {
            buf[name] = items;
        }
    }

    return buf;
}

// 全データを更新
//
ipcMain.handle('updateAllData', async (e, data) => {
    try {
        await updateAllData(data);
        return [null];
    } catch (err) {
        return [err.message];
    }
});

async function updateAllData(data) {
    logger.debug('updateAllData()');

    var targets = [
        [storeTorokuZandaka, 'TorokuZandaka'],
        [storeTorokuNyukin, 'TorokuNyukin'],
        [storeTorokuShukkin, 'TorokuShukkin'],
        [storeTorokuKouzaIdo, 'TorokuKouzaIdo'],
        [storeSetteiKouza, 'SetteiKouza'], 
        [storeSetteiHimoku, 'SetteiHimoku'],
        [storeSetteiUchiwake, 'SetteiUchiwake'],
        [storeSetteiNyukinMoto, 'SetteiNyukinMoto'],
        [storeSetteiShukkinSaki, 'SetteiShukkinSaki'],
        [storeSetteiCredit, 'SetteiCredit'],
        [storeSetteiJidoNyukin, 'SetteiJidoNyukin'],
        [storeSetteiJidoShukkin, 'SetteiJidoShukkin'],
        [storeSetteiJidoIdo, 'SetteiJidoIdo'],
    ];
    for (var target of targets) {
        var [store, name] = target;
            
        await store.removeAsync({}, { multi: true });

        var items = data[name];
        if (!items) continue;
        await store.insertAsync(items);
    }
}

// デバッグログ
//
const log_path = path.join(app.getPath('userData'), 'debug.log');

const log4js = require('log4js');
const { log } = require('console');
log4js.configure({
    appenders: {
        'app1': {
            type: 'file', 
            filename: log_path,
            layout: {
                type: 'pattern', pattern: '[%d{yyyy-MM-dd hh:mm:ss}] %m'
            },
            maxLogSize: 1024 * 1024,
        },
        'app2': {
            type: 'console',
            layout: {
                type: 'pattern', pattern: '[%d{yyyy-MM-dd hh:mm:ss}] %m'
            },
            encoding: 'Shift_JIS', 
        }
    },
    categories: {
        'default': {
            appenders: ['app1','app2'],
            level: 'all'
        }
    }
});
const logger = log4js.getLogger();

ipcMain.handle('getDebugLog', async (e) => {
    try {
        var logs = getDebugLog();
        return [logs, null];
    } catch (err) {
        return [null, err.message];
    }
});

function getDebugLog() {
    var buf = fs.readFileSync(log_path, { encoding: 'utf8' });
    if (!buf) {
        return "";
    }
    return buf.toString();
}

// #endregion
