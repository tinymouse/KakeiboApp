/*

app.js

*/

// #region // 画面の定義 
//
// ホーム画面
var viewHome = {
    id:'viewHome',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[はじめよう]", autowidth:true },
                { }
            ]
        },
        {
            padding:5,
            rows:[
                {
                    view:'template', autoheight:true, borderless:true,
                    template:"家計簿を始めましょう。",
                },
                {
                    view:'button',
                    label:"事前の設定する",
                    click:function(){
                        $$('viewSetteiMenu').show();
                    },
                    height:42
                },
                {
                    view:'button',
                    label:"残高を登録する",
                    click:function(){
                        $$('viewTorokuZandaka').show();
                        $$('viewTorokuZandaka').load();
                    },
                    height:42
                },
                {
                    view:'button',
                    label:"入金を登録する",
                    click:function(){
                        $$('viewTorokuNyukin').show();
                        $$('viewTorokuNyukin').load();
                    },
                    height:42
                },
                {
                    view:'button',
                    label:"出金を登録する",
                    click:function(){
                        $$('viewTorokuShukkin').show();
                        $$('viewTorokuShukkin').load();
                    },
                    height:42
                },
                {
                    view:'button',
                    label:"推移や集計を見る",
                    click:function(){
                        $$('viewShukeiMenu').show();
                    },
                    height:42
                },
            ]
        },
        { }
    ],
};

// 口座設定
var viewSetteiKouza = {
    id:'viewSetteiKouza',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[口座設定]", autowidth:true },
                { view:'button', id:'buttonDeleteKouza', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiKouza',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'value', header:"口座", editor:'text', required:true },
                { id:'shubetsu', header:"種別", editor:'richselect', collection:[], source:'dataShubetsuKouza', required:true },
                { id:'himoku', header:"代表費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                { id:'memo', header:"メモ", editor:'text' },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimokuWithNull', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku3' },
                { id:'notzandaka', header:"残高管理しない", template:'{common.checkbox()}' },
            /*  { id:'asshukkin', header:"出金先とみなす", template:'{common.checkbox()}' }  */
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (a.no > b.no) ? 1 : -1;
                }
            },
            drag:'order',
            target:'storeSetteiKouza',
        /*  buttonDelete:'buttonDeleteKouza',  */
            parent:'viewSetteiKouza',
        },
    ],
};

// 費目設定
var viewSetteiHimoku = {
    id:'viewSetteiHimoku',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[費目設定]", autowidth:true },
                { view:'button', id:'buttonDeleteHimoku', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiHimoku',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'shubetsu', header:"種別", editor:'richselect', collection:[], source:'dataShubetsuHimoku', required:true },
                { id:'value', header:"費目", editor:'text', required:true },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'memo', header:"メモ", editor:'text' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    if (a.shubetsu == b.shubetsu)
                        return (a.no > b.no) ? 1 : -1;
                    else
                        return (a.shubetsu > b.shubetsu) ? 1 : -1;                    
                }
            },
            drag:'order',
            target:'storeSetteiHimoku',
        /*  buttonDelete:'buttonDeleteHimoku',  */
            parent:'viewSetteiHimoku'
        },
    ],
};

// 内訳設定 
var viewSetteiUchiwake = {
    id:'viewSetteiUchiwake',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[内訳設定]", autowidth:true },
                { view:'button', id:'buttonDeleteUchiwake', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiUchiwake',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', required:true },
                { id:'value', header:"内訳", editor:'text', required:true },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'memo', header:"メモ", editor:'text' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    if (a.himoku == b.himoku)
                        return (a.no > b.no) ? 1 : -1;
                    else {
                        var _a = dataSetteiHimoku().find(function(element, index){ return element.id == a.himoku; });
                        var _b = dataSetteiHimoku().find(function(element, index){ return element.id == b.himoku; });
                        if (_a && _b) return (_a.no > _b.no) ? 1 : -1;    
                        else return 1;
                    }
                }
            },
            drag:'order',
            target:'storeSetteiUchiwake',
        /*  buttonDelete:'buttonDeleteUchiwake',  */
            parent:'viewSetteiUchiwake'
        },
    ],
};

// 入金元設定
var viewSetteiNyukinMoto = {
    id:'viewSetteiNyukinMoto',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[入金元設定]", autowidth:true },
                { view:'button', id:'buttonDeleteNyukinMoto', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiNyukinMoto',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'value', header:"入金元", editor:'text', required:true },
                { id:'himoku', header:"代表費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'1', required:true },
                { id:'uchiwake', header:"代表内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'memo', header:"メモ", editor:'text' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (a.no > b.no) ? 1 : -1;
                }
            },
            drag:'order',
            target:'storeSetteiNyukinMoto',
        /*  buttonDelete:'buttonDeleteNyukinMoto',  */
            parent:'viewSetteiNyukinMoto'
        },
    ],
};

// 出金先設定
var viewSetteiShukkinSaki = {
    id:'viewSetteiShukkinSaki',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[出金先設定]", autowidth:true },
                { view:'button', id:'buttonDeleteShukkinSaki', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiShukkinSaki',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'value', header:"出金先", editor:'text', required:true },
                { id:'himoku', header:"代表費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                { id:'uchiwake', header:"代表内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'memo', header:"メモ", editor:'text' },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimokuWithNull', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku3' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (a.no > b.no) ? 1 : -1;
                }
            },
            drag:'order',
            target:'storeSetteiShukkinSaki',
        /*  buttonDelete:'buttonDeleteShukkinSaki',  */
            parent:'viewSetteiShukkinSaki'
        },
    ],
};

// クレジット設定
var viewSetteiCredit = {
    id:'viewSetteiCredit',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[クレジット設定]", autowidth:true },
                { view:'button', id:'buttonDeleteCredit', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiCredit',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'value', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'simebi', header:"締日", editor:'select', collection:[], source:'dataSimebi', required:true },
                { id:'hikimoto', header:"引落元", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'hikizuki', header:"引落月", editor:'select', collection:[], source:'dataHikizuki', required:true },
                { id:'hikibi', header:"引落日", editor:'select', collection:[], source:'dataHikibi', required:true },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (a.no > b.no) ? 1 : -1;
                }
            },
            drag:'order',
            target:'storeSetteiCredit',
            buttonDelete:'buttonDeleteCredit',
            parent:'viewSetteiCredit'
        },
    ],
};

// 自動入金設定
var viewSetteiJidoNyukin = {
    id:'viewSetteiJidoNyukin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[自動入金設定]", autowidth:true },
                { },
            ]
        },
        { }
    ]
};

// 自動出金設定
var viewSetteiJidoShukkin = {
    id:'viewSetteiJidoShukkin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[自動出金設定]", autowidth:true },
                { view:'button', id:'buttonDeleteJidoShukkin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSetteiJidoShukkin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
             /* { id:'kubun', header:"区分", editor:'richselect', collection:[], required:true }, */
                { id:'dayofmonth', header:"日", editor:'select', collection:[], source:'dataSimebi', required:true },
                { id:'kyujitsu', header:"休日対応", editor:'richselect', collection:[], source:'dataKyujitsuTaio', required:true },
                { id:'kouza', header:"出金元", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataSetteiShukkinSaki', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku' ,shubetsu:'2', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
                { id:'kingaku1', header:"通帳金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'kingaku3', header:"差額", format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimokuWithNull', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku3' },
                { id:'start', header:"有効日", editor:'date', format:function(value){
                    return moment(value).isValid() ? webix.Date.dateToStr("%Y-%m-%d")(value) : "(指定なし)";
                } },
                { id:'end', header:"無効日", editor:'date', format:function(value){
                    return moment(value).isValid() ? webix.Date.dateToStr("%Y-%m-%d")(value) : "(指定なし)";
                } },
            ],
            select:'row', undo:true,
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (a.no > b.no) ? 1 : -1;
                }
            },
            drag:'order',
            target:'storeSetteiJidoShukkin',
            buttonDelete:'buttonDeleteJidoShukkin',
            parent:'viewSetteiJidoShukkin'
        },
    ],
};

// 自動口座間入出金設定
var viewSetteiJidoIdo = {
    id:'viewSetteiJidoIdo',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[自動口座入出金設定]", autowidth:true },
                { },
            ]
        },
        { }
    ]
};

// 残高登録
var viewTorokuZandaka = {
    id:'viewTorokuZandaka',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[残高登録]", autowidth:true },
                { view:'datepicker', id:'dateTorokuZandaka1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateTorokuZandaka0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectZandakaKouza', label:"口座", options:[], width:160, labelWidth:40, labelAlign:'right', value:'*' },
                { view:'button', id:'buttonDeleteZandaka', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true, autoheight:true },
                { },
                { view:'button', label:"入出金推移", type:'icon', icon:'mdi mdi-table', autowidth:true, click:function(){ 
                    if (!$$('subviewSuiiNyuShukkin').isVisible()) {
                        $$('subviewSuiiNyuShukkin').show(); $$('resizerSuiiNyuShukkin').show();
                    }
                    else {
                        $$('subviewSuiiNyuShukkin').hide(); $$('resizerSuiiNyuShukkin').hide();
                    }
                } },
            ]
        },
        {
            view:'datatable', id:'tableTorokuZandaka',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true }, 
                { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'shosai', header:"備考", editor:'text' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                },
            },
            target:'storeTorokuZandaka',
            dateKijunbi0:'dateTorokuZandaka0',
            dateKijunbi1:'dateTorokuZandaka1',
            selectKouza:'selectZandakaKouza',
            buttonDelete:'buttonDeleteZandaka',
            parent:'viewTorokuZandaka'
        },
        // 入出金推移
        {
            view:'resizer',
            id:'resizerSuiiNyuShukkin',
            hidden:true
        },
        {
            id:'subviewSuiiNyuShukkin',
            hidden:true,
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[入出金推移]", autowidth:true },
                        { },
                    ]
                },
                {
                    view:'datatable', id:'subSuiiNyuShukkin@Zandaka',
                    columns:[
                        { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                        { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                        { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                        { id:'shukkin', header:"出金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataShukkinSakiKouza', required:true },
                        { id:'nyukin', header:"入金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataNyukinMotoKouza', required:true },
                        { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                        { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                        { id:'shosai', header:"詳細", editor:'text' },
                    ],
                    select:'row',
                    editable:false,
                    resizeColumn:true,
                    scheme:{                
                        $sort:function(a, b){
                            return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.suitei && (!b.suitei)) ? 1 : ((a.dt > b.dt) ? 1 : (a.nyukin > 0 ? 1 : -1)))));
                        },
                        $change:function(item){
                            if (item.suitei) {
                                item.$css = { 'background-color':'silver' };
                            }
                            if (item.jido) {
                                item.$css = { 'background-color':'SkyBlue' };
                            }
                        },
                    },
                    dateKijunbi0:'dateTorokuZandaka0',
                    dateKijunbi1:'dateTorokuZandaka1',
                    selectKouza:'selectZandakaKouza',
                    parent:'subviewSuiiNyuShukkin'
                },
            ]
        },
    ],
};

// 入金登録
var viewTorokuNyukin = {
    id:'viewTorokuNyukin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[入金登録]", autowidth:true },
                { view:'datepicker', id:'dateTorokuNyukin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateTorokuNyukin0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectNyukinKouza', label:"入金先", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectNyukinHimoku', label:"費目", options:[], shubetsu:'1', width:160, labelWidth:40, labelAlign:'right', value:'*' },
                { view:'button', id:'buttonDeleteNyukin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableTorokuNyukin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, required:true },
                { id:'kouza', header:"入金先",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:webix.Number.numToStr({ groupDelimiter:",", groupSize:3 }), css:{ 'text-align':'right' }, required:true },
                { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataSetteiNyukinMoto', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'1', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                }
            },
            target:'storeTorokuNyukin',
            dateKijunbi0:'dateTorokuNyukin0',
            dateKijunbi1:'dateTorokuNyukin1',
            selectKouza:'selectNyukinKouza',
            selectHimoku:'selectNyukinHimoku',
            buttonDelete:'buttonDeleteNyukin',
            parent:'viewTorokuNyukin'
        },
    ],
};

// 出金登録
var viewTorokuShukkin = {
    id:'viewTorokuShukkin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[出金登録]", autowidth:true },
                { view:'datepicker', id:'dateTorokuShukkin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateTorokuShukkin0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectShukkinKouza', label:"出金元", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectTorokuShukkinSaki', label:"出金先", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectShukkinHimoku', label:"費目", options:[], shubetsu:'2', width:160, labelWidth:40, labelAlign:'right', value:'*' },
                { view:'button', id:'buttonDeleteShukkin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
                { view:'button', label:"入金登録", type:'icon', icon:'mdi mdi-table-edit', autowidth:true, click:function(){ 
                    if (!$$('subviewTorokuNyukin').isVisible()) {
                        $$('subviewTorokuNyukin').show(); $$('resizerTorokuNyukin').show();
                    }
                    else {
                        $$('subviewTorokuNyukin').hide(); $$('resizerTorokuNyukin').hide();
                    }
                } },
                { view:'button', label:"残高推移", type:'icon', icon:'mdi mdi-table', autowidth:true, click:function(){ 
                    if (!$$('subviewSuiiZandaka').isVisible()) {
                        $$('subviewSuiiZandaka').show(); $$('resizerSuiiZandaka').show();
                    }
                    else {
                        $$('subviewSuiiZandaka').hide(); $$('resizerSuiiZandaka').hide();
                    }
                } },
                { view:'button', label:"入出金推移", type:'icon', icon:'mdi mdi-table', autowidth:true, click:function(){ 
                    if (!$$('subviewSuiiNyuShukkinShukkin').isVisible()) {
                        $$('subviewSuiiNyuShukkinShukkin').show(); $$('resizerSuiiNyuShukkinShukkin').show();
                    }
                    else {
                        $$('subviewSuiiNyuShukkinShukkin').hide(); $$('resizerSuiiNyuShukkinShukkin').hide();
                    }
                } },
            ]
        },
        {
            view:'datatable', id:'tableTorokuShukkin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kouza', header:"出金元",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataSetteiShukkinSaki', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku' ,shubetsu:'2', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
                { id:'kingaku1', header:"通帳金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'kingaku3', header:"差額", format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimokuWithNull', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku3' },
            ],
            select:'row',
            editable:true, undo:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                }
            },
            target:'storeTorokuShukkin',
            dateKijunbi0:'dateTorokuShukkin0',
            dateKijunbi1:'dateTorokuShukkin1',
            selectKouza:'selectShukkinKouza',
            selectHimoku:'selectShukkinHimoku',
            buttonDelete:'buttonDeleteShukkin',
            parent:'viewTorokuShukkin'
        },
        // 入金登録
        {
            view:'resizer',
            id:'resizerTorokuNyukin',
            hidden:true
        },
        {
            id:'subviewTorokuNyukin',
            hidden:true,
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[入金登録]", autowidth:true },
                        { view:'button', id:'subDeleteNyukin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                        { },
                    ]
                },
                {
                    view:'datatable', id:'subTorokuNyukin',
                    columns:[
                        { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                        { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, required:true },
                        { id:'kouza', header:"入金先",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                        { id:'kingaku', header:"金額", editor:'text', format:webix.Number.numToStr({ groupDelimiter:",", groupSize:3 }), css:{ 'text-align':'right' }, required:true },
                        { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataSetteiNyukinMoto', required:true },
                        { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'1', required:true },
                        { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku' },
                        { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                        { id:'shosai', header:"詳細", editor:'text' },
                    ],
                    select:'row',
                    editable:true, undo:true,
                    resizeColumn:true,
                    scheme:{
                        $sort:function(a, b){
                            return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                        },
                        $change:function(item){
                            if (item.suitei) {
                                item.$css = { 'background-color':'silver' };
                            }
                            if (item.jido) {
                                item.$css = { 'background-color':'SkyBlue' };
                            }
                        }
                    },
                    target:'storeTorokuNyukin',
                    dateKijunbi0:'dateTorokuShukkin0',
                    dateKijunbi1:'dateTorokuShukkin1',
                    selectKouza:'selectShukkinKouza',
                    selectHimoku:'selectShukkinHimoku',
                    buttonDelete:'subDeleteNyukin',
                    parent:'subviewTorokuNyukin'
                },
            ]
        },
        // 残高推移
        {
            view:'resizer',
            id:'resizerSuiiZandaka',
            hidden:true
        },
        {
            id:'subviewSuiiZandaka',
            hidden:true,
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[残高推移]", autowidth:true },
                        { },
                    ]
                },
                {
                    view:'datatable', id:'subSuiiZandaka',
                    columns:[
                        { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                        { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true }, 
                        { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                        { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                    ],
                    select:'row',
                    editable:false,
                    resizeColumn:true,
                    on:{
                        onBeforeEditStart:function(id){
                            var item = this.getItem(id);
                            if (item.suitei) {
                                return false;
                            }
                        }
                    },
                    scheme:{
                        $sort:function(a, b){
                            return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                        },
                        $change:function(item){
                            if (item.suitei) {
                                item.$css = { 'background-color':'silver' };
                            }
                        },
                    },
                    target:'storeTorokuZandaka',
                    dateKijunbi0:'dateTorokuZandaka0',
                    dateKijunbi1:'dateTorokuZandaka1',
                    selectKouza:'selectZandakaKouza',
                    parent:'subviewSuiiZandaka'
                },
            ]
        },
        // 入出金推移
        {
            view:'resizer',
            id:'resizerSuiiNyuShukkinShukkin',
            hidden:true
        },
        {
            id:'subviewSuiiNyuShukkinShukkin',
            hidden:true,
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[入出金推移]", autowidth:true },
                        { },
                    ]
                },
                {
                    view:'datatable', id:'subSuiiNyuShukkin@Shukkin',
                    columns:[
                        { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                        { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                        { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                        { id:'shukkin', header:"出金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataShukkinSakiKouza', required:true },
                        { id:'nyukin', header:"入金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataNyukinMotoKouza', required:true },
                        { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                        { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                        { id:'shosai', header:"詳細", editor:'text' },
                    ],
                    select:'row',
                    editable:false,
                    resizeColumn:true,
                    scheme:{
                        $sort:function(a, b){
                            return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.suitei && (!b.suitei)) ? 1 : ((a.dt > b.dt) ? 1 : (a.nyukin > 0 ? 1 : -1)))));
                        },
                        $change:function(item){
                            if (item.suitei) {
                                item.$css = { 'background-color':'silver' };
                            }
                            if (item.jido) {
                                item.$css = { 'background-color':'SkyBlue' };
                            }
                        },
                    },
                    dateKijunbi0:'dateTorokuShukkin0',
                    dateKijunbi1:'dateTorokuShukkin1',
                    selectKouza:'selectShukkinKouza',
                    parent:'subviewSuiiNyuShukkinShukkin'
                },
            ]
        },
    ],
};

// 口座間入出金登録
var viewTorokuKouzaIdo = {
    id:'viewTorokuKouzaIdo',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[口座間入出金登録]", autowidth:true },
                { view:'datepicker', id:'dateTorokuKouzaIdo1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateTorokuKouzaIdo0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectKouzaIdoMoto', label:"元口座", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectKouzaIdoSaki', label:"先口座", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'button', id:'buttonDeleteKouzaIdo', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableTorokuKouzaIdo',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kouza1', header:"元口座",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kouza2', header:"先口座",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku1', header:"元金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'kingaku2', header:"先金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'shosai', header:"詳細", editor:'text' },
                { id:'kingaku3', header:"差額", format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku3' },
                { id:'asshukkin', header:"出金とみなす", template:'{common.checkbox()}' },
            ],
            select:'row',
            editable:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                }
            },
            target:'storeTorokuKouzaIdo',
            dateKijunbi0:'dateTorokuKouzaIdo0',
            dateKijunbi1:'dateTorokuKouzaIdo1',
            buttonDelete:'buttonDeleteKouzaIdo',
            parent:'viewTorokuKouzaIdo'
        },
    ],
};

// 同時入出金登録
var viewTorokuDojiNyushukin = {
    id:'viewTorokuDojiNyushukin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[同時入出金登録]", autowidth:true },
                { view:'datepicker', id:'dateTorokuDojiNyushukin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateTorokuDojiNyushukin0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectDojiNyushukinSaki', label:"出金先", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'button', id:'buttonDeleteDojiNyushukin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableTorokuDojiNyushukin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataSetteiNyukinMoto', required:true },
                { id:'himoku1', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'1', required:true },
                { id:'uchiwake1', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku1' },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataSetteiShukkinSaki', required:true },
                { id:'himoku2', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku' ,shubetsu:'2', required:true },
                { id:'uchiwake2', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku2' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
            ],
            select:'row',
            editable:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
            },
            target:'storeTorokuDojiNyushukin',
            dateKijunbi0:'dateTorokuDojiNyushukin0',
            dateKijunbi1:'dateTorokuDojiNyushukin1',
            selectShukkinSaki:'selectDojiNyushukinSaki',
            buttonDelete:'buttonDeleteDojiNyushukin',
            parent:'viewTorokuDojiNyushukin'
        },
    ],
};

// 残高推移
var viewSuiiZandaka = {
    id:'viewSuiiZandaka',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[残高推移]", autowidth:true },
                { view:'datepicker', id:'dateSuiiZandaka1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateSuiiZandaka2', label:'最終日', date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectSuiiZandakaKouza', label:"口座", options:[], width:160, labelWidth:40, labelAlign:'right', value:'*' },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSuiiZandaka',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
            ],
            select:'row',
            editable:false,
            resizeColumn:true,
            scheme:{                
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : (a.suitei && (!b.suitei) ? 1 : ((a.dt > b.dt) ? 1 : -1))));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                },
            },
            target:'TorokuZandaka',
            dateKijunbi1:'dateSuiiZandaka1',
            dateKijunbi2:'dateSuiiZandaka2',
            selectKouza:'selectSuiiZandakaKouza',
            parent:'viewSuiiZandaka'
        },
    ],
};

// 入金推移
var viewSuiiNyukin = {
    id:'viewSuiiNyukin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[入金推移]", autowidth:true },
                { view:'datepicker', id:'dateSuiiNyukin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateSuiiNyukin2', label:'最終日', date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectSuiiNyukinKouza', label:"入金先", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSuiiNyukin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, required:true },
                { id:'kouza', header:"入金先",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:webix.Number.numToStr({ groupDelimiter:",", groupSize:3 }), css:{ 'text-align':'right' }, required:true },
                { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataNyukinMotoKouza', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'1', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku' },
                { id:'shosai', header:"詳細", editor:'text' },
            ],
            select:'row',
            editable:false,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : (a.suitei && (!b.suitei) ? 1 : ((a.dt > b.dt) ? 1 : -1))));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                }
            },
            dateKijunbi1:'dateSuiiNyukin1',
            dateKijunbi2:'dateSuiiNyukin2',
            selectKouza:'selectSuiiNyukinKouza',
            parent:'viewSuiiNyukin'
        },
    ],
};

// 出金推移
var viewSuiiShukkin = {
    id:'viewSuiiShukkin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[出金推移]", autowidth:true },
                { view:'datepicker', id:'dateSuiiShukkin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateSuiiShukkin2', label:'最終日', date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectSuiiShukkinKouza', label:"出金元", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSuiiShukkin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kouza', header:"出金元", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'shukkin', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataShukkinSakiKouza', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku' ,shubetsu:'2', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
                { id:'kingaku1', header:"通帳金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'kingaku3', header:"差額", format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku3' },
            ],
            select:'row',
            editable:false,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.suitei && (!b.suitei)) ? 1 : ((a.dt > b.dt) ? 1 : (a.nyukin > 0 ? 1 : -1)))));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                }
            },
            target:'storeTorokuShukkin',
            dateKijunbi0:'dateTorokuShukkin0',
            dateKijunbi1:'dateTorokuShukkin1',
            selectKouza:'selectShukkinKouza',
            selectHimoku:'selectShukkinHimoku',
            parent:'subviewTorokuShukkin'
        },
    ],
};

// 入出金推移
var viewSuiiNyuShukkin = {
    id:'viewSuiiNyuShukkin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[入出金推移]", autowidth:true },
                { view:'datepicker', id:'dateSuiiNyuShukkin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateSuiiNyuShukkin2', label:'最終日', date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'richselect', id:'selectSuiiNyuShukkinKouza', label:"口座", options:[], width:160, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectSuiiNyuShukkinSaki', label:"出金先", options:[], width:150, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectSuiiNyuShukkinMoto', label:"入金元", options:[], width:150, labelWidth:48, labelAlign:'right', value:'*' },
                { view:'richselect', id:'selectSuiiNyuShukkinHimoku', label:"費目", options:[], width:150, labelWidth:48, labelAlign:'right', value:'*' },
                { },
            ]
        },
        {
            view:'datatable', id:'tableSuiiNyuShukkin',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'shukkin', header:"出金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataShukkinSakiKouza', required:true },
                { id:'nyukin', header:"入金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataNyukinMotoKouza', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwakeWithNull', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo' },
                { id:'shosai', header:"詳細", editor:'text' },
            ],
            select:'row',
            editable:false,
            resizeColumn:true,
            scheme:{                
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.suitei && (!b.suitei)) ? 1 : ((a.dt > b.dt) ? 1 : (a.nyukin > 0 ? 1 : -1)))));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                    if (item.jido) {
                        item.$css = { 'background-color':'SkyBlue' };
                    }
                },
            },
            dateKijunbi1:'dateSuiiNyuShukkin1',
            dateKijunbi2:'dateSuiiNyuShukkin2',
            selectKouza:'selectSuiiNyuShukkinKouza',
            selectHimoku:'selectSuiiNyuShukkinHimoku',
            selectSaki:'selectSuiiNyuShukkinSaki',
            selectMoto:'selectSuiiNyuShukkinMoto',
            parent:'viewSuiiNyuShukkin'
        },
    ],
};

// 費目別集計
var viewShukeiHimoku = {
    id:'viewShukeiHimoku',
    cols:[
        {
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[費目別月別集計]", autowidth:true },
                        { view:'datepicker', id:'dateShukeiHimoku1', label:"先頭月", date:new Date(), format:webix.Date.dateToStr("%Y-%m"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                        { view:'datepicker', id:'dateShukeiHimoku2', label:"最終月", date:new Date(), format:webix.Date.dateToStr("%Y-%m"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                        { },
                        { view:'button', id:'buttonToggleSuiiShukkinShukeiHimoku', type:'icon', icon:'mdi mdi-table', label:"入出金推移", autowidth:true, click:function(){
                            var subview = $$('subviewSuiiShukkinShukeiHimoku');
                            var resizer = $$('resizerSuiiShukkinShukeiHimoku');
                            if (subview.isVisible()) {
                                subview.hide();
                                resizer.hide();
                            }
                            else {
                                subview.show();
                                resizer.show();
                            }
                        } },
                    ]
                },
                /*         
                {
                    view:'htmlform',
                    template:"<div id='ShukeiHimoku' style='height:100%' ></div>",
                }
                */
                {
                    view:'datatable', id:'tableShukeiHimoku',
                    columns:[
                        { id:'tsuki', header:"年月", editor:'text', footer:[ "合計","平均" ] },
                    ],
                    select:'row',
                    editable:false,
                    resizeColumn:true,
                    scheme:{
                        $sort:function(a, b){
                            return (moment(a.tsuki).isAfter(b.tsuki)) ? 1 : -1;
                        },
                    },
                    footer:true,
                    autoheight:true,
                    leftSplit:1,
                    parent:'viewShukeiHimoku',
                },
                { }
            ]
        },
        {
            view:'resizer',
            id:'resizerSuiiShukkinShukeiHimoku',
            hidden:true
        },
        {
            id:'subviewSuiiShukkinShukeiHimoku',
            hidden:true,
            rows:[
                {
                    view:'toolbar', padding:5,
                    cols:[
                        { view:'label', label:"[入出金推移]", autowidth:true },
                        { }
                    ]
                },
                {
                    view:'datatable', id:'subSuiiNyuShukkin@ShukeiHimoku',
                    columns:[
                        { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                        { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                        { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                        { id:'shukkin', header:"出金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataShukkinSakiKouza', required:true },
                        { id:'nyukin', header:"入金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                        { id:'moto', header:"入金元", editor:'richselect', collection:[], source:'dataNyukinMotoKouza', required:true },
                        { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2', required:true },
                        { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku' },
                        { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                        { id:'shosai', header:"詳細", editor:'text' }
                    ],
                    select:'row',
                    editable:false,
                    resizeColumn:true,
                    scheme:{
                        $sort:function(a, b){
                            return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.suitei && (!b.suitei)) ? 1 : ((a.dt > b.dt) ? 1 : (a.nyukin > 0 ? 1 : -1)))));
                        },
                        $change:function(item){
                            if (item.suitei) {
                                item.$css = { 'background-color':'silver' };
                            }
                            if (item.jido) {
                                item.$css = { 'background-color':'SkyBlue' };
                            }
                        }
                    }
                }
            ]
        }
    ]
};

// 入出金残高集計
var viewShukeiZandaka = {
    id:'viewShukeiZandaka',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[入出金残高集計]", autowidth:true },
                { view:'datepicker', id:'dateShukeiZandaka1', label:"先頭月", date:new Date(), format:webix.Date.dateToStr("%Y-%m"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateShukeiZandaka2', label:"最終月", date:new Date(), format:webix.Date.dateToStr("%Y-%m"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { }
            ]
        },
        {
            view:'datatable', id:'tableShukeiZandaka',
            columns:[
                { id:'tsuki', header:[{text:"年月",rowspan:2},""], editor:'text', footer:[ "合計", "平均" ] },
                { id:'nyukin', header:[{text:"入金",colspan:2},""], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right' } },{ content:"avrgColumn", css:{ 'text-align':'right' } }] },
                { id:'nyukin1', header:["","うち日常的"], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right', 'background-color':'gainsboro' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } },{ content:"avrgColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } }] },
                { id:'shukkin', header:[{text:"出金",colspan:2},""],
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right' } },{ content:"avrgColumn", css:{ 'text-align':'right' } }] },
                { id:'shukkin1', header:["","うち日常的"], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right', 'background-color':'gainsboro' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } },{ content:"avrgColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } }] },
                { id:'zougen', header:[{text:"増減",colspan:2},""], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right' } },{ content:"avrgColumn", css:{ 'text-align':'right' } }] },
                { id:'zougen1', header:["","うち日常的"], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right', 'background-color':'gainsboro' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } },{ content:"avrgColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } }] },
                { id:'zandaka', header:[{text:"残高",rowspan:2},""], 
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
            ],
            select:'row',
            editable:false,
            resizeColumn:true,
            scheme:{                
                $sort:function(a, b){
                    return (moment(a.tsuki).isAfter(b.tsuki)) ? 1 : -1;
                },
            },
            footer:true,
            autoheight:true,
            leftSplit:1,
            parent:'viewShukeiZandaka'
        },
    ],
};

// データ管理
var viewKanriData = {
    id:'viewKanriData',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[データ管理]", autowidth:true },
                { },
                { view:'button', type:'icon', icon:'mdi mdi-home', label:"戻る", autowidth:true, click:function(){ $$('viewHome').show(); } },
            ]
        },
        {
            padding:5,
            rows:[
                {
                    view:'template', autoheight:true, borderless:true,
                    template:"データ管理する。",
                },
                {
                    view:'button', id:'buttonSave',
                    value:"データをファイルに保存",
                    height:36
                },
                {
                    view:'button', id:'buttonRestore',
                    value:"データをファイルから復元",
                    height:36
                },
                {
                    view:'button',
                    value:"残高を管理する",
                    click:function(){
                        $$('viewKanriZandaka').show();
                        $$('viewKanriZandaka').load();
                    },
                    height:36,
                /*     disabled:true */
                },
                {
                    view:'button',
                    value:"出金を管理する",
                    click:function(){
                        $$('viewKanriShukkin').show();
                        $$('viewKanriShukkin').load();
                    },
                    height:36,
                /*     disabled:true */
                },
                {
                    view:'button', id:'buttonImport',
                    value:"データをファイルから読込",
                    height:36,
                    disabled:true,
                },
            ]
        },
        { }
    ],
};

// 残高管理
var viewKanriZandaka = {
    id:'viewKanriZandaka',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[残高管理]", autowidth:true },
                { view:'datepicker', id:'dateKanriZandaka1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateKanriZandaka0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'button', id:'kanriDeleteZandaka', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true, autoheight:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableKanriZandaka',
            columns:[
                { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true }, 
                { id:'dt', header:"日時", editor:'text', required:true, width:130 },
                { id:'kouza', header:"口座", editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
            ],
            select:'row',
            editable:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : (moment(a.dt).isBefore(b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                },
            },
            target:'storeTorokuZandaka',
            dateKijunbi1:'dateKanriZandaka1',
            dateKijunbi0:'dateKanriZandaka0',
            buttonDelete:'kanriDeleteZandaka',
            parent:'viewKanriZandaka'
        },
    ],
};

// 出金管理
var viewKanriShukkin = {
    id:'viewKanriShukkin',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[出金管理]", autowidth:true },
                { view:'datepicker', id:'dateKanriShukkin1', label:"先頭日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'datepicker', id:'dateKanriShukkin0', label:"基準日", date:new Date(), format:webix.Date.dateToStr("%Y-%m-%d"), timepicker:false, width:160, labelWidth:48, labelAlign:'right' },
                { view:'button', id:'kanriDeleteShukkin', type:'icon', icon:'mdi mdi-close', label:"行削除", autowidth:true, autoheight:true },
                { },
            ]
        },
        {
            view:'datatable', id:'tableKanriShukkin',
            columns:[
            { id:'no', header:"NO", width:40, css:{ 'text-align':'center' } },
                { id:'hizuke', header:"日付", editor:'date', format:webix.Date.dateToStr("%Y-%m-%d"), required:true },
                { id:'dt', header:"日時", editor:'text', required:true, width:130 },
                { id:'kouza', header:"出金元",editor:'richselect', collection:[], source:'dataSetteiKouza', required:true },
                { id:'kingaku', header:"金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, required:true },
                { id:'saki', header:"出金先", editor:'richselect', collection:[], source:'dataSetteiShukkinSaki', required:true },
                { id:'himoku', header:"費目", editor:'richselect', collection:[], source:'dataSetteiHimoku' ,shubetsu:'2', required:true },
                { id:'uchiwake', header:"内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku' },
                { id:'hindo', header:"頻度", editor:'richselect', collection:[], source:'dataHindo', required:true },
                { id:'shosai', header:"詳細", editor:'text' },
                { id:'kingaku1', header:"通帳金額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'kingaku3', header:"差額", editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' } },
                { id:'himoku3', header:"差額の費目", editor:'richselect', collection:[], source:'dataSetteiHimoku', shubetsu:'2' },
                { id:'uchiwake3', header:"差額の内訳", editor:'richselect', collection:[], source:'dataSetteiUchiwake', filterby:'himoku3' },
            ],
            select:'row',
            editable:true,
            resizeColumn:true,
            scheme:{
                $sort:function(a, b){
                    return (moment(a.hizuke).isAfter(b.hizuke) ? 1 : (moment(a.hizuke).isBefore(b.hizuke) ? -1 : ((a.dt > b.dt) ? 1 : -1)));
                },
                $change:function(item){
                    if (item.suitei) {
                        item.$css = { 'background-color':'silver' };
                    }
                },
            },
            target:'storeTorokuShukkin',
            dateKijunbi1:'dateKanriShukkin1',
            dateKijunbi0:'dateKanriShukkin0',
            buttonDelete:'kanriDeleteShukkin',
            parent:'viewKanriShukkin'
        },
    ],
};

// 各種設定
var viewSetteiMenu = {
    id:'viewSetteiMenu',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[各種設定]", autowidth:true },
                { },
                { view:'button', type:'icon', icon:'mdi mdi-home', label:"戻る", autowidth:true, click:function(){ $$('viewHome').show(); } },
            ]
        },
        {
            padding:5,
            rows:[
                {
                    view:'template', autoheight:true, borderless:true,
                    template:"事前の設定しましょう。",
                },
                {
                    view:'button', id:'buttonSetteiKouza',
                    value:"口座設定",
                    click:function(){
                        $$('viewSetteiKouza').show();
                        $$('viewSetteiKouza').load();
                    },
                    height:36
                },
                {
                    view:'button', id:'buttonSetteiHimoku',
                    value:"費目設定",
                    click:function(){
                        $$('viewSetteiHimoku').show();
                        $$('viewSetteiHimoku').load();
                    },
                    height:36
                },
                {
                    view:'button', id:'buttonSetteiUchiwake',
                    value:"内訳設定",
                    click:function(){
                        $$('viewSetteiUchiwake').show();
                        $$('viewSetteiUchiwake').load();
                    },
                    height:36
                },
                {
                    view:'button', id:'buttonSetteiNyukinMoto',
                    value:"入金元設定",
                    click:function(){
                        $$('viewSetteiNyukinMoto').show();
                        $$('viewSetteiNyukinMoto').load();
                    },
                    height:36
                },
                {
                    view:'button', id:'buttonSetteiShukkinSaki',
                    value:"出金先設定",
                    click:function(){
                        $$('viewSetteiShukkinSaki').show();
                        $$('viewSetteiShukkinSaki').load();
                    },
                    height:36
                },
                {
                    view:'button', id:'buttonSetteiCredit',
                    value:"クレジット設定",
                    click:function(){
                        $$('viewSetteiCredit').show();
                        $$('viewSetteiCredit').load();
                    },
                    height:36
                },
            ]
        },
        { }
    ],
};

// 推移集計
var viewShukeiMenu = {
    id:'viewShukeiMenu',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[推移集計]", autowidth:true },
                { },
                { view:'button', type:'icon', icon:'mdi mdi-home', label:"戻る", autowidth:true, click:function(){ $$('viewHome').show(); } },
            ]
        },
        {
            padding:5,
            rows:[
                {
                    view:'template', autoheight:true, borderless:true,
                    template:"推移や集計を見ましょう。",
                },
                {
                    view:'button', id:'buttonSuiiZandaka',
                    value:"残高推移",
                    click:function(){
                        $$('viewSuiiZandaka').show();
                        $$('viewSuiiZandaka').load();
                    },
                    height:42
                },
                {
                    view:'button', id:'buttonSuiiNyuShukkin',
                    value:"入出金推移",
                    click:function(){
                        $$('viewSuiiNyuShukkin').show();
                        $$('viewSuiiNyuShukkin').load();
                    },
                    height:42
                },
                {
                    view:'button', id:'buttonShukeiHimoku',
                    value:"費目別集計",
                    click:function(){
                        $$('viewShukeiHimoku').show();
                        $$('viewShukeiHimoku').load();
                    },
                    height:42
                },
                {
                    view:'button', id:'buttonShukeiZandaka',
                    value:"入出金残高集計",
                    click:function(){
                        $$('viewShukeiZandaka').show();
                        $$('viewShukeiZandaka').load();
                    },
                    height:42
                }
            ]
        },
        { }
    ],
};

// デバッグ
var viewDebugInfo = {
    id:'viewDebugInfo',
    rows:[
        {
            view:'toolbar', padding:5,
            cols:[
                { view:'label', label:"[デバッグ情報]", autowidth:true },
                { },
                { view:'button', type:'icon', icon:'mdi mdi-home', label:"戻る", autowidth:true, click:function(){ $$('viewHome').show(); } },
            ]
        },
        {
            padding:5,
            rows:[
                {
                    view:'textarea', id:'textDebugLog',
                    label:"デバッグログ", 
                    labelPosition:'top', 
                }
            ]
        },
        { }
    ],
};

// メイン画面
var viewApp = {
    rows:[
        {
            rows:[
                {
                    autoheight:true, padding:8,
                    cols:[
                        {
                            view:'label', label:"EZ 家計簿", 
                            autowidth:true,
                            click:function(){ $$('viewHome').show(); }
                        },
                        {
                            width:10
                        },                        
                        {
                            view:'menu', id:"menuMain",
                            type: {
                                height:38, css:"mainmenu"
                            },
                            data:[
                                {
                                    icon:'mdi mdi-home', id:'menuHome', value:'', 
                                    id:'viewHome'
                                },
                                {
                                    value:"残高登録", icon:'mdi mdi-table-edit',
                                    id:'viewTorokuZandaka',
                                },
                                {
                                    value:"入金登録", icon:'mdi mdi-table-edit',
                                    id:'viewTorokuNyukin',
                                },
                                {
                                    value:"出金登録", icon:'mdi mdi-table-edit',
                                    id:'viewTorokuShukkin',
                                },
                                {
                                    value:"口座間登録", icon:'mdi mdi-table-edit',
                                    id:'viewTorokuKouzaIdo',
                                },
                                {
                                    value:"同時入出金", icon:'mdi mdi-table-edit',
                                    id:'viewTorokuDojiNyushukin',
                                },
                                {
                                    value:"推移集計", id:'menuShukei', icon:'mdi mdi-table',
                                    submenu:[
                                        { id:'viewSuiiZandaka', value:"残高推移", icon:'mdi mdi-table' },
                                        { id:'viewSuiiNyuShukkin', value:"入出金推移", icon:'mdi mdi-table' },
                                        { id:'viewShukeiHimoku', value:"費目別集計", icon:'mdi mdi-table' },
                                        { id:'viewShukeiZandaka', value:"入出金残高集計", icon:'mdi mdi-table' },
                                    ]
                                },
                                {
                                    value:"各種設定", id:'menuSettei', icon:'mdi mdi-cog',
                                    submenu:[
                                        { id:'viewSetteiKouza', value:"口座設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiHimoku', value:"費目設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiUchiwake', value:"内訳設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiNyukinMoto', value:"入金元設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiShukkinSaki', value:"出金先設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiCredit', value:"クレジット設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiJidoNyukin', value:"自動入金設定", icon:'mdi mdi-cog', disabled:true },
                                        { id:'viewSetteiJidoShukkin', value:"自動出金設定", icon:'mdi mdi-cog' },
                                        { id:'viewSetteiJidoIdo', value:"自動口座間入出金設定", icon:'mdi mdi-cog', disabled:true },
                                        { id:'viewKanriData', value:"データ管理", icon:'mdi mdi-cog' },
                                        { id:'viewDebugInfo', value:"デバッグ情報", icon:'mdi mdi-cog' },
                                    ]
                                }
                            ],
                            openAction:'click',
                            on:{
                                onMenuItemClick:function(id){
                                    if (!$$(id)) return;
                                    $$(id).show();
                                    $$(id).load();
                                },
                            },                            
                        },
                    ]
                },
            ]
        },
        {
            cols:[
                {
                    view:'multiview', id:'viewMain',
                    cells:[
                        viewHome,
                        viewTorokuZandaka,
                        viewTorokuNyukin,
                        viewTorokuShukkin,
                        viewTorokuKouzaIdo,
                        viewTorokuDojiNyushukin,
                        viewShukeiMenu,
                        viewSuiiZandaka,
                        viewSuiiNyukin,
                        viewSuiiShukkin,
                        viewSuiiNyuShukkin,
                        viewShukeiHimoku,
                        viewShukeiZandaka,
                        viewSetteiMenu,
                        viewSetteiKouza,
                        viewSetteiHimoku,
                        viewSetteiUchiwake,
                        viewSetteiNyukinMoto,
                        viewSetteiShukkinSaki,
                        viewSetteiCredit,
                        viewSetteiJidoNyukin,
                        viewSetteiJidoShukkin,
                        viewSetteiJidoIdo,
                        viewKanriData,
                        viewKanriZandaka,
                        viewKanriShukkin,
                        viewDebugInfo,
                    ],
                    animate:false,
                },
            ],
        },
    ],
};
//
// #endregion

// #region // 初期化
//
webix.ready(async function(){
    webix.i18n.setLocale('ja-JP');

    // メイン画面を初期化
    webix.ui(viewApp);

    // データベースを初期化
    var [err] = await data.initDb();
    if (err) {
        webix.message({ type:"error", text:"データベースの初期化に失敗しました: " + err });
    }

    // ロジックを初期化
    await initApp();
})

async function initApp() {
    // 全般
    [
        'tableSetteiKouza',
        'tableSetteiHimoku',
        'tableSetteiUchiwake',
        'tableSetteiNyukinMoto',
        'tableSetteiShukkinSaki',
        'tableSetteiCredit',
        'tableSetteiJidoNyukin',
        'tableSetteiJidoShukkin',
        'tableSetteiJidoIdo',

        'tableTorokuZandaka',
        'subSuiiNyuShukkin@Zandaka',
        'tableTorokuNyukin',
        'tableTorokuShukkin',
        'subTorokuNyukin',
        'subSuiiZandaka',
        'subSuiiNyuShukkin@Shukkin',
        'tableTorokuKouzaIdo',
        'tableTorokuDojiNyushukin',

        'tableSuiiZandaka',
        'tableSuiiNyukin',
        'tableSuiiShukkin',
        'tableSuiiNyuShukkin',

        'tableKanriZandaka',
        'tableKanriShukkin',
    ]
    .forEach(function(obj) {
        var datatable = $$(obj);
        if (!datatable) return;
        // データ読込
        var parent = $$(datatable.config.parent);
        if (parent) {
            parent.load = function(){
                datatable.load();
            }
        }
        datatable.load = async function(){
            var [items, err] = await data.getItems(datatable.config.target, {});
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        datatable.attachEvent('onBeforeLoad', async function(){
            datatable.disable();
            datatable.clearAll(); 
        });
        datatable.attachEvent('onAfterLoad', function(){
            datatable.filterByAll();
            datatable.render();
            datatable.enable();
        });
        // 追加時処理
        datatable.canAdd = function(){
            var canAdd = true;
            var item = datatable.getItem(datatable.getLastId());
            if (!item) {
                canAdd = false;
            }
            else {
                canAdd = datatable.config.columns
                    .filter(function(col) { 
                        return col.required; 
                    })
                    .every(function(col) { 
                        return !(!item[col.id]); 
                    });
            }
            return canAdd;
        };
        datatable.attachEvent('onBeforeRender', function(){
            if (datatable.disabled) return;
            if (datatable.count() == 0 && datatable.config.editable){
                datatable.add({});
            }
            if (datatable.canAdd() && datatable.config.editable) {
                datatable.add({});
            }
            datatable.data.each(function(obj, i){
                obj.no = i + 1;
            });
        });
        datatable.canDel = function(item){
            var canDel = datatable.config.columns
            .some(function(col) {
                return col.required && !item[col.id];
            });
            canDel &= (!item.suitei);
            canDel &= (!item.jido);
            return canDel;
        };
        datatable.attachEvent('onAfterFilter', function(){
            if (!datatable.config.editable) return;
            var ids = [];
            datatable.eachRow(function(row){ 
                var item = datatable.getItem(row);
                if (datatable.canDel(item)) {
                    ids.push(item.id);
                }
            });
            datatable.blockEvent();
            datatable.remove(ids);
            datatable.unblockEvent();
        });
        // 更新時処理
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.config.editor == 'date') {
                values.value = formatHizuke(values.value);  // 日付文字列にする
            }
            if (editor.column.startsWith('himoku') || editor.column.startsWith('uchiwake')) {
                if (values.value == '*') values.value = null;
            }
            var item = datatable.getItem(editor.row);
            item.id = String(item.id);  // 文字列にする
        });
        datatable.attachEvent('onDataUpdate', function(id, item){
            if (!datatable.canUpdate(item)){
                return false;
            }
            return datatable.doUpdate(item);
        });
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            return canUpdate;
        };
        datatable.doUpdate = async function(item){
            var [err] = await data.upsertItem(datatable.config.target, item);
            if (err) {
                webix.message('更新に失敗しました: ' + err, 'error');
            }
        };
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            var item = datatable.getItem(editor.row);
            if (item && item.hizuke){
                item.hizuke9 = item.hizuke;
            }
            if (item && item.kouza){
                item.kouza9 = item.kouza;
            }
            if (item && item.kingaku){
                item.kingaku9 = item.kingaku;
            }
        });
        // [削除]ボタン
        if (datatable.config.buttonDelete) {
            var buttonDelete = $$(datatable.config.buttonDelete);
            buttonDelete.attachEvent('onItemClick', function(){
                var item = datatable.getSelectedItem();
                if (!item) return false;
                datatable.remove(item['id']);
            });
            buttonDelete.disable();
            datatable.attachEvent('onSelectChange', function(){
                if (datatable.getSelectedItem()) {
                    buttonDelete.enable();
                }
                else {
                    buttonDelete.disable();
                }
            });
        }
        // 削除時処理
        datatable.attachEvent('onBeforeDelete', function(id){
            if (!datatable.config.editable) return;
            return datatable.doDelete(id);
        });
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteItem(datatable.config.target, item);
            if (err) {
                webix.message('削除に失敗しました: ' + err, 'error');
                datatable.undo();
            }
        };
        // [口座]など初期化
        datatable.attachEvent('onBeforeLoad', async function(){
            [
                _dataSetteiKouza,
                _dataSetteiHimoku,
                _dataSetteiUchiwake,
                _dataSetteiNyukinMoto,
                _dataSetteiShukkinSaki,
                _dataSetteiCredit,
                _dataShubetsuKouza,
                _dataShubetsuHimoku,
                _dataSimebi,
                _dataHikizuki,
                _dataHikibi,
                _dataHindo,
                _dataKyujitsuTaio
            ] = await Promise.all([
                getSetteiKouza(),
                getSetteiHimoku(),
                getSetteiUchiwake(),
                getSetteiNyukinMoto(),
                getSetteiShukkinSaki(),
                getSetteiCredit(),
                getShubetsuKouza(),
                getShubetsuHimoku(),
                getSimebi(),
                getHikizuki(),
                getHikibi(),
                getHindo(),
                getKyujitsuTaio()
            ]);
            datatable.eachColumn(function(id){
                var conf = datatable.getColumnConfig(id);
                if (!conf.collection || !conf.source) return;
                var source = eval(`${conf.source}()`);
                conf.collection.clearAll();
                conf.collection.parse(source);
            });
            datatable.enable();
        });
        // [費目]
        datatable.attachEvent('onBeforeEditStart', function(cell){
            var conf = datatable.getColumnConfig(cell.column);
            if (!conf.source) return;
            if (!conf.source.startsWith('dataSetteiHimoku')) return;
            conf.collection.filter(function(elem){
                return (elem.id == '*') || (!conf.shubetsu) || (elem.shubetsu == conf.shubetsu);
            });
        });
        // [内訳]←[費目]
        datatable.attachEvent('onBeforeEditStart', function(cell){
            var conf = datatable.getColumnConfig(cell.column);
            if (!conf.source) return;
            if (!conf.source.startsWith('dataSetteiUchiwake')) return;
            var item = datatable.getItem(cell.row);
            var himoku = item[conf.filterby];
            if (!himoku) return;
            conf.collection.filter(function(elem){
                return (elem.id == '*') || (!himoku) || (elem.himoku == himoku);
            });
        });
        // [費目]→[内訳]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'himoku') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            if (values.value == item.himoku) return;
            item.uchiwake = null;
        });
        // [費目]→[頻度]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'himoku') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.himoku = values.value;
            datatable.updateHindo(item);  // 頻度をセット
        });
        // [内訳]→[頻度]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'uchiwake') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            if (!item.himoku) return;
            item.uchiwake = values.value;
            datatable.updateHindo(item);  // 頻度をセット
        });
        // →[頻度]
        datatable.updateHindo = function(item){
            if (!item.himoku) return;
            var himoku = dataSetteiHimoku().find(function(element, index){
                return (element.id == item.himoku);
            });
            if (!himoku) {
                webix.message('取得に失敗しました: ' + item.himoku, 'error');
                return false;
            }
            item.hindo = himoku.hindo;
            if (!item.uchiwake) return;
            var uchiwake = dataSetteiUchiwake().find(function(element, index){
                return (element.id == item.uchiwake);
            });
            if (!uchiwake) {
                webix.message('取得に失敗しました: ' + item.uchiwake, 'error');
                return false;
            }
            item.hindo = uchiwake.hindo;
        };
        // 並替したとき
        datatable.attachEvent('onAfterDrop', function(id, index, event){
            datatable.eachRow(function(row){
                var item = datatable.getItem(row);
                if (!item) return;
                if (!datatable.canUpdate(item)) return;
                datatable.doUpdate(item);
            },true);
        });
        // 基準日の指定あるとき
        if (datatable.config.dateKijunbi0 && datatable.config.dateKijunbi1) {
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            // 基準日で絞込
            var d0 = moment();
            var d1 = moment(d0);    // 先頭日は基準日と同じ
            dateKijunbi0.blockEvent();
            dateKijunbi1.blockEvent();
            dateKijunbi0.setValue(d0.toDate());
            dateKijunbi1.setValue(d1.toDate());
            dateKijunbi0.unblockEvent();
            dateKijunbi1.unblockEvent();
            dateKijunbi0.attachEvent('onChange', function(newv, oldv){
                if (moment(dateKijunbi0.getValue()).isBefore(dateKijunbi1.getValue())) {
                    dateKijunbi1.blockEvent();
                    dateKijunbi1.setValue(dateKijunbi0.getValue());
                    dateKijunbi1.unblockEvent();
                }
                datatable.load();
            });
            dateKijunbi1.attachEvent('onChange', function(newv, oldv){
                if (moment(dateKijunbi0.getValue()).isBefore(dateKijunbi1.getValue())) {
                    dateKijunbi0.blockEvent();
                    dateKijunbi0.setValue(dateKijunbi1.getValue());
                    dateKijunbi0.unblockEvent();
                }
                datatable.load();
            });
            // 入力の日付の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                item.hizuke = dateKijunbi0.getValue();
            });
            // データ読込（置換）
            // →別個に実装
        }
        // 範囲の指定あるとき
        if (datatable.config.dateKijunbi1 && datatable.config.dateKijunbi2) {
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi2);
            // 指定した範囲で絞込
            var d2 = moment();
            var d1 = moment([d2.year(),d2.month(),1]);    // 先頭日は最終日の月の初日
            dateKijunbi1.blockEvent();
            dateKijunbi2.blockEvent();
            dateKijunbi1.setValue(d1.toDate());
            dateKijunbi2.setValue(d2.toDate());
            dateKijunbi1.unblockEvent();
            dateKijunbi2.unblockEvent();
            dateKijunbi1.attachEvent('onChange', function(newv, oldv){
                if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                    dateKijunbi2.blockEvent();
                    dateKijunbi2.setValue(dateKijunbi1.getValue());
                    dateKijunbi2.unblockEvent();
                }
                datatable.load();
            });
            dateKijunbi2.attachEvent('onChange', function(newv, oldv){
                if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                    dateKijunbi1.blockEvent();
                    dateKijunbi1.setValue(dateKijunbi2.getValue());
                    dateKijunbi1.unblockEvent();
                }
                datatable.load();
            });
            // データ読込（置換）
            // →別個に実装
        }
        // 口座の指定あるとき
        if (datatable.config.selectKouza) {
            var selectKouza = $$(datatable.config.selectKouza);
            selectKouza.attachEvent('onAfterRender', function(){
                var list = selectKouza.getList();
                list.clearAll();
                list.parse(dataSetteiKouzaWithAll());
            });
            selectKouza.attachEvent('onFocus', function(){
                selectKouza.callEvent('onAfterRender');
            });
            // 指定した口座で絞込
            datatable.registerFilter(selectKouza, { columnId:'kouza' }, {
                getValue: function(obj){
                    return function(kouza) {
                        return (obj.getValue() != '*') ? (kouza == obj.getValue()) : (kouza);
                    };
                },
            });
            selectKouza.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            // 入力の口座の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                if (!datatable.config.editable) return;
                item.kouza = selectKouza.getValue();
            });
        }
        // 費目の指定あるとき
        if (datatable.config.selectHimoku) {
            var selectHimoku = $$(datatable.config.selectHimoku);
            selectHimoku.attachEvent('onAfterRender', function(){
                var list = selectHimoku.getList();
                list.clearAll();
                list.parse(dataSetteiHimokuWithAll().filter(function(elem){
                    return !(selectHimoku.config.shubetsu && elem.shubetsu) || (elem.shubetsu == selectHimoku.config.shubetsu);
                }));
            });
            selectHimoku.attachEvent('onFocus', function(){
                selectHimoku.callEvent('onAfterRender');
            });
            // 指定した費目で絞込
            datatable.registerFilter(selectHimoku, { columnId:'himoku' }, {
                getValue:function(obj){
                    return function(himoku) {
                        return (obj.getValue() == '*') || (himoku == obj.getValue());
                    };
                },
            });
            selectHimoku.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            // 入力の費目の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                if (!datatable.config.editable) return;
                item.himoku = selectHimoku.getValue();
            });
        }
        // 出金先の指定あるとき
        if (datatable.config.selectShukkinSaki) {
            var selectShukkinSaki = $$(datatable.config.selectShukkinSaki);
            selectShukkinSaki.attachEvent('onAfterRender', function(){
                var list = selectShukkinSaki.getList();
                list.clearAll();
                list.parse(dataSetteiHimokuWithAll().filter(function(elem){
                    return !(selectShukkinSaki.config.shubetsu && elem.shubetsu) || (elem.shubetsu == selectShukkinSaki.config.shubetsu);
                }));
            });
            selectShukkinSaki.attachEvent('onFocus', function(){
                selectShukkinSaki.callEvent('onAfterRender');
            });
            // 指定した費目で絞込
            datatable.registerFilter(selectShukkinSaki, { columnId:'himoku' }, {
                getValue:function(obj){
                    return function(himoku) {
                        return (obj.getValue() != '*') ? (himoku == obj.getValue()) : (himoku);
                    };
                },
            });
            selectShukkinSaki.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            // 入力の費目の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                if (!datatable.config.editable) return;
                item.himoku = selectShukkinSaki.getValue();
            });
        }
        // 出金先の指定あるとき
        if (datatable.config.selectSaki) {
            var selectSaki = $$(datatable.config.selectSaki);
            selectSaki.attachEvent('onAfterRender', function(){
                var list = selectSaki.getList();
                list.clearAll();
                list.parse(dataShukkinSakiKouzaWithAll());
            });
            selectSaki.attachEvent('onFocus', function(){
                selectSaki.callEvent('onAfterRender');
            });
            datatable.registerFilter(selectSaki, { columnId:'saki' }, {
                getValue:function(obj){
                    return function(saki) {
                        return (obj.getValue() == '*') || (saki == obj.getValue());
                    };
                },
            });
            selectSaki.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
        }
        // 入金元の指定あるとき
        if (datatable.config.selectMoto) {
            var selectMoto = $$(datatable.config.selectMoto);
            selectMoto.attachEvent('onAfterRender', function(){
                var list = selectMoto.getList();
                list.clearAll();
                list.parse(dataNyukinMotoKouzaWithAll());
            });
            selectMoto.attachEvent('onFocus', function(){
                selectMoto.callEvent('onAfterRender');
            });
            datatable.registerFilter(selectMoto, { columnId:'moto' }, {
                getValue:function(obj){
                    return function(moto) {
                        return (obj.getValue() == '*') || (moto == obj.getValue());
                    };
                },
            });
            selectMoto.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
        }
        // キー操作
        webix.UIManager.addHotKey('F3', function(){
            if (!datatable.config.dateKijunbi0) return;
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            if (!datatable.isVisible()) return;
            if (!datatable.config.editable) return;
            datatable.editCancel();
            webix.UIManager.setFocus(dateKijunbi0);
            var popup = dateKijunbi0.getPopup();
            popup.show(dateKijunbi0.getInputNode() || dateKijunbi0.$view);
        });            
        webix.UIManager.addHotKey('F2', function(){
            if (datatable.config.dateKijunbi0) {
                var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
                var popup = dateKijunbi0.getPopup();
                popup.hide();
            }
            if (!datatable.isVisible()) return;
            if (!datatable.config.editable) return;
            webix.UIManager.setFocus(datatable);
            datatable.select(datatable.getLastId());
            datatable.editCell(datatable.getLastId(), datatable.columnId(1));  // 最初のセルを編集
        });
        datatable.attachEvent('onBeforeEditStart', function(cell){
            datatable.currentCell = cell;  // 現在のセルを記憶
        });
        datatable.attachEvent('onkeyPress', function(code, e){
            if (code != 13) return;  // [Enter]キー
            if (!datatable.isVisible()) return;
            if (!datatable.config.editable) return;
            webix.delay(() => { datatable.editNext(true, datatable.currentCell) }, datatable);
        });
        datatable.attachEvent('onAfterEditStop', function(values, editor){
            if (editor.config.editor == 'richselect') {
                webix.UIManager.setFocus(datatable, true);
            }
        });
        webix.UIManager.addHotKey('F1', function(){
            datatable.editCancel();
            $$('viewHome').show();
        });
        webix.UIManager.addHotKey('F5', function(){
            datatable.editCancel();
            $$('viewTorokuZandaka').show();
            $$('viewTorokuZandaka').load();
        });
        webix.UIManager.addHotKey('F6', function(){
            datatable.editCancel();
            $$('viewTorokuNyukin').show();
            $$('viewTorokuNyukin').load();
        });
        webix.UIManager.addHotKey('F7', function(){
            datatable.editCancel();
            $$('viewTorokuShukkin').show();
            $$('viewTorokuShukkin').load();
        });
        datatable.attachEvent('onKeyPress', function(code, e){
            if (webix.version <= "10.1.0") return;

            var editor = datatable.getEditor();
            if (!editor) return;
            if (editor.config.editor !== 'richselect') return;

            var list = editor.getInputNode();
            if (!list.isVisible()) return;

            if (e.key === "ArrowDown" || e.keyCode === 40) {
                list.moveSelection("down");
            } 
            else if (e.key === "ArrowUp" || e.keyCode === 38) {
                list.moveSelection("up");
            } 
            else {
                return;
            }

            e.preventDefault();
            e.stopPropagation();
        });
    });
    
    // ホーム画面
    (() => {
        $$('viewHome').load = function(){};  // このビューはデータ読込しない
    })();
    // 口座設定
    (() => {
        var datatable = $$('tableSetteiKouza');
        // データ読込（追加）
        datatable.attachEvent('onAfterLoad', function(){

        });
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateKouza(item);
            if (err) {
                webix.message('更新に失敗しました: ');
            }
        };
        // [削除]ボタン（置換）
        $$('buttonDeleteKouza').attachEvent('onItemClick', function(){
            var item = datatable.getSelectedItem();
            if (item['value']) {
                // 確認フォームを開く
                webix.ui({
                    view:'window',
                    height:200, width:300,
                    modal:true, position:'center',
                    head:"確認",
                    body:{
                        view:'form',
                        elements:[
                            { view:'template', template:"削除する口座に対して代わりになる口座を指定して下さい。", borderless:true },
                            { view:'richselect', name:'id2', label:"口座", 
                                options:dataSetteiKouza().filter(function(elem, index){ return (elem.value != item.value) }), 
                                on:{
                                    onChange: function(newv, oldv){
                                        if (newv) {
                                            this.getFormView().elements['ok'].enable();
                                        }
                                    },
                                }
                            },
                            {
                                cols:[
                                    { view:'button', name:'ok', label:"OK", 
                                        click:async function(){
                                            item.id2 = this.getFormView().elements['id2'].getValue();
                                            if (!item.id2) {
                                                webix.message("口座を指定して下さい。");
                                                return;
                                            }
                                            // 行削除する
                                            datatable.remove(item['id']);
                                            // フォームを閉じる
                                            this.getFormView().getParentView().close();
                                        },
                                        on:{
                                            onAfterRender: function(){
                                                this.disable();
                                            }
                                        }
                                    },
                                    { view:'button', name:'cancel', label:"キャンセル",
                                        click:function(){
                                            this.getFormView().getParentView().close();
                                        }                                    
                                    }
                                ]
                            }
                        ],
                    }
                })
                .show();
            }
            else {
                // 置換なしで行削除する
                datatable.unblockEvent();
            }
        });
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteKouza(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            if (!item.notzandaka) {
                item.asshukkin = 0;
                datatable.refresh();
            }
            if (!item.notzandaka && item.asshukkin) {
                webix.message('残高管理する口座は出金先とみなす指定できません.');
                return false;
            }
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            return canUpdate;
        };
    })();
    // 費目設定
    (() => {
        var datatable = $$('tableSetteiHimoku');
        // [削除]ボタン（置換）
        $$('buttonDeleteHimoku').attachEvent('onItemClick', function(){
            var item = datatable.getSelectedItem();
            if (item['value']) {
                // 確認フォームを開く
                webix.ui({
                    view:'window',
                    height:200, width:300,
                    modal:true, position:'center',
                    head:"確認",
                    body:{
                        view:'form',
                        elements:[
                            { view:'template', template:"削除する費目に対して代わりになる費目を指定して下さい。", borderless:true },
                            { view:'richselect', name:'id2', label:"費目", 
                                options:dataSetteiHimoku().filter(function(elem, index){ return (elem.value != item.value) }), 
                                on:{
                                    onChange: function(newv, oldv){
                                        if (newv) {
                                            this.getFormView().elements['ok'].enable();
                                        }
                                    }
                                }
                            },
                            {
                                cols:[
                                    { view:'button', name:'ok', label:"OK", 
                                        click:async function(){
                                            item.id2 = this.getFormView().elements['id2'].getValue();
                                            if (!item.id2) {
                                                webix.message("費目を指定して下さい。");
                                                return;
                                            }
                                            // 行削除する
                                            datatable.remove(item['id']);
                                            // フォームを閉じる
                                            this.getFormView().getParentView().close();
                                        },
                                        on:{
                                            onAfterRender: function(){
                                                this.disable();
                                            }
                                        }
                                    },
                                    { view:'button', name:'cancel', label:"キャンセル",
                                        click:function(){
                                            this.getFormView().getParentView().close();
                                        }                                    
                                    }
                                ]
                            }
                        ]
                    }
                })
                .show();
                datatable.undo();  // 行削除をキャンセルしておく
            }
            else {
                // 置換なしで行削除する
                datatable.remove(item['id']);
            }
        });
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteHimoku(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
    })();
    // 内訳設定
    (() => {
        var datatable = $$('tableSetteiUchiwake');
        // [削除]ボタン（置換）
        $$('buttonDeleteUchiwake').attachEvent('onItemClick', function(){
            var item = datatable.getSelectedItem();
            if (item['value']) {
                // 確認フォームを開く
                webix.ui({
                    view:'window',
                    height:200, width:300,
                    modal:true, position:'center',
                    head:"確認",
                    body:{
                        view:'form',
                        elements:[
                            { view:'template', template:"削除する内訳に対して代わりになる内訳を指定して下さい。", borderless:true },
                            { view:'richselect', name:'id2', label:"内訳", 
                                options:dataSetteiUchiwake().filter(function(elem, index){ return (elem.value != item.value) }), 
                                on:{
                                    onChange: function(newv, oldv){
                                        if (newv) {
                                            this.getFormView().elements['ok'].enable();
                                        }
                                    }
                                }
                            },
                            {
                                cols:[
                                    { view:'button', name:'ok', label:"OK", 
                                        click:async function(){
                                            item.id2 = this.getFormView().elements['id2'].getValue();
                                            if (!item.id2) {
                                                webix.message("内訳を指定して下さい。");
                                                return;
                                            }
                                            // 行削除する
                                            datatable.remove(item['id']);
                                            // フォームを閉じる
                                            this.getFormView().getParentView().close();
                                        },
                                        on:{
                                            onAfterRender: function(){
                                                this.disable();
                                            }
                                        }
                                    },
                                    { view:'button', name:'cancel', label:"キャンセル",
                                        click:function(){
                                            this.getFormView().getParentView().close();
                                        }                                    
                                    }
                                ]
                            }
                        ]
                    }
                })
                .show();
            }
            else {
                // 置換なしで行削除する
                datatable.remove(item['id']);
            }
        });
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteUchiwake(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
    })();
    // 入金元設定
    (() => {
        var datatable = $$('tableSetteiNyukinMoto');
        // [削除]ボタン（置換）
        $$('buttonDeleteNyukinMoto').attachEvent('onItemClick', function(){
            var item = datatable.getSelectedItem();
            if (item['value']) {
                // 確認フォームを開く
                webix.ui({
                    view:'window',
                    height:200, width:300,
                    modal:true, position:'center',
                    head:"確認",
                    body:{
                        view:'form',
                        elements:[
                            { view:'template', template:"削除する入金元に対して代わりになる入金元を指定して下さい。", borderless:true },
                            { view:'richselect', name:'id2', label:"入金元", 
                                options:dataSetteiNyukinMoto().filter(function(elem, index){ return (elem.value != item.value) }),
                                on:{
                                    onChange: function(newv, oldv){
                                        if (newv) {
                                            this.getFormView().elements['ok'].enable();
                                        }
                                    }
                                }
                            },
                            {
                                cols:[
                                    { view:'button', name:'ok', label:"OK", 
                                        click:async function(){
                                            item.id2 = this.getFormView().elements['id2'].getValue();
                                            if (!item.id2) {
                                                webix.message("入金元を指定して下さい。");
                                                return;
                                            }
                                            // 行削除する
                                            datatable.remove(item['id']);
                                            // フォームを閉じる
                                            this.getFormView().getParentView().close();
                                        },
                                        on:{
                                            onAfterRender: function(){
                                                this.disable();
                                            }
                                        }
                                    },
                                    { view:'button', name:'cancel', label:"キャンセル",
                                        click:function(){
                                            this.getFormView().getParentView().close();
                                        }                                    
                                    }
                                ]
                            }
                        ]
                    }
                })
                .show();
            }
            else {
                // 置換なしで行削除する
                datatable.remove(item['id']);
            }
        });
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteNyukinMoto(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
    })();
    // 出金先設定
    (() => {
        var datatable = $$('tableSetteiShukkinSaki');
        // [削除]ボタン（置換）
        $$('buttonDeleteShukkinSaki').attachEvent('onItemClick', function(){
            var item = datatable.getSelectedItem();
            if (item['value']) {
                // 確認フォームを開く
                webix.ui({
                    view:'window',
                    height:200, width:300,
                    modal:true, position:'center',
                    head:"確認",
                    body:{
                        view:'form',
                        elements:[
                            { view:'template', template:"削除する出金先に対して代わりになる出金先を指定して下さい。", borderless:true },
                            { view:'richselect', name:'id2', label:"出金先", 
                                options:dataSetteiShukkinSaki().filter(function(elem, index){ return (elem.value != item.value) }),
                                on:{
                                    onChange: function(newv, oldv){
                                        if (newv) {
                                            this.getFormView().elements['ok'].enable();
                                        }
                                    }
                                }
                            },
                            {
                                cols:[
                                    { view:'button', name:'ok', label:"OK", 
                                        click:async function(){
                                            item.id2 = this.getFormView().elements['id2'].getValue();
                                            if (!item.id2) {
                                                webix.message("出金先を指定して下さい。");
                                                return;
                                            }
                                            // 行削除する
                                            datatable.remove(item['id']);
                                            // フォームを閉じる
                                            this.getFormView().getParentView().close();
                                        },
                                        on:{
                                            onAfterRender: function(){
                                                this.disable();
                                            }
                                        }
                                    },
                                    { view:'button', name:'cancel', label:"キャンセル",
                                        click:function(){
                                            this.getFormView().getParentView().close();
                                        }                                    
                                    }
                                ]
                            }
                        ]
                    }
                })
                .show();
            }
            else {
                // 置換なしで行削除する
                datatable.remove(item['id']);
            }
        });
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteShukkinSaki(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
    })();
    // クレジット設定
    (() => {
        var datatable = $$('tableSetteiCredit');
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateCredit(item);
            if (err) {
                webix.message('更新に失敗しました: ');
                datatable.undo();
            }
        };
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteCredit(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
    })();
    // 自動出金設定
    (() => {
        var datatable = $$('tableSetteiJidoShukkin');
        // [出金先]→[費目]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'saki') return;
            if (!values.value) return;
            var kouza = dataSetteiShukkinSaki().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value);
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.himoku = kouza.himoku;
            item.uchiwake = kouza.uchiwake;
        //  datatable.updateHindo(editor.row, item);  // 頻度もセット
            datatable.refresh();
        });
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            if (!canUpdate){
                return false;
            }
            if (item.kingaku3 && !item.himoku3) {
                webix.message('差額があるときは費目を指定して下さい.');
                return false;
            }
            return true;
        }
        // [出金金額]→[差額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku') return;
        //  if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.kingaku = values.value;
            item.kingaku3 = item.kingaku1 ? Number(item.kingaku1) - Number(item.kingaku) : null;  // 差額をセット
            datatable.updateHimoku3(item);  // 差額の費目をセット
        });
        // [通帳金額]→[差額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku1') return;
        //  if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.kingaku1 = values.value;
            item.kingaku3 = item.kingaku1 ? Number(item.kingaku1) - Number(item.kingaku) : null;  // 差額をセット
            datatable.updateHimoku3(item);  // 差額の費目をセット
        });
        // [差額]→[差額の費目]
        datatable.updateHimoku3 = function(item){
            item.himoku3 = null;
            item.uchiwake3 = null;
            if (!item.kingaku3) return;
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == item.kouza);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + item.kouza);
                return false;
            }
            item.himoku3 = kouza.himoku3;
            item.uchiwake3 = kouza.uchiwake3;
            var saki = dataSetteiShukkinSaki().find(function(element, index){
                return (element.id == item.saki);
            });
            if (!saki){
                webix.message('取得に失敗しました: ' + item.saki);
                return false;
            }
            if (!saki.himoku) return;
            item.himoku3 = saki.himoku3;
            item.uchiwake3 = saki.uchiwake3;
        };
    })();
    
    // 残高登録
    (() => {
        var datatable = $$('tableTorokuZandaka');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            // データ読込
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            } 
        };
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateZandaka(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err);
            }
            else {
                webix.message('更新しました。');
            }
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Zandaka').load();
        };
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            if (!canUpdate){
                return false;
            }
            if (!item.hizuke || !item.kouza) {
                return false;
            }
            return true;
        }
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteZandaka(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Zandaka').load();
        };
    })();
    (() => {
        var datatable = $$('subSuiiNyuShukkin@Zandaka');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            // データ読込
            var [items, err] = await data.getSuiiNyuShukkin({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else { 
                datatable.parse(items);
            }
        };
    })();
    (() => {
        $$('viewTorokuZandaka').load = function(){
            $$('tableTorokuZandaka').load();
            $$('subSuiiNyuShukkin@Zandaka').load();
        };
    })();

    // 入金登録
    (() => {
        var datatable = $$('tableTorokuNyukin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            // データ読込
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateNyukin(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err);
            }
            else {
                webix.message('更新しました。');
            }
        };
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteNyukin(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
        };
        // [入金元]→[費目]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'moto') return;
            if (!values.value) return;
            var kouza = dataSetteiNyukinMoto().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value);
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.moto = values.value;
            item.himoku = kouza.himoku;
            item.uchiwake = kouza.uchiwake;
            datatable.updateHindo(item);  // 頻度もセット
        });
    })();

    // 出金登録
    (() => {
        var datatable = $$('tableTorokuShukkin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            // データ読込
            var [items, err] = await data.getShukkin({ hizuke1:formatHizuke(d1), hizuke0:formatHizuke(d0) });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateShukkin(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err);
            }
            else {
                webix.message('更新しました。');
            }
            // 残高推移を更新
            $$('subSuiiZandaka').load();
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteShukkin(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
            // 残高推移を更新
            $$('subSuiiZandaka').load();
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            if (!canUpdate){
                return false;
            }
            if (item.kingaku3 && !item.himoku3) {
                webix.message('差額があるときは費目を指定して下さい.');
                return false;
            }
            return true;
        }
        // [出金先]→[費目]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'saki') return;
            if (!values.value) return;
            var kouza = dataSetteiShukkinSaki().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value);
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.saki = values.value;
            item.himoku = kouza.himoku;
            item.uchiwake = kouza.uchiwake;
            datatable.updateHindo(item);  // 頻度もセット
        });
        // [出金金額]→[差額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku') return;
        /*  if (!values.value) return;  */
            var item = datatable.getItem(editor.row);
            item.kingaku = values.value;
            item.kingaku3 = item.kingaku1 ? Number(item.kingaku1) - Number(item.kingaku) : null;  // 差額をセット
            datatable.updateHimoku3(item);  // 差額の費目をセット
        });
        // [通帳金額]→[差額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku1') return;
        /*  if (!values.value) return;  */
            var item = datatable.getItem(editor.row);
            item.kingaku1 = values.value;
            item.kingaku3 = item.kingaku1 ? Number(item.kingaku1) - Number(item.kingaku) : null;  // 差額をセット
            datatable.updateHimoku3(item);  // 差額の費目をセット
        });
        // [差額]→[差額の費目]
        datatable.updateHimoku3 = function(item){
            item.himoku3 = null;
            item.uchiwake3 = null;
            if (!item.kingaku3) return;
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == item.kouza);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + item.kouza);
                return false;
            }
            item.himoku3 = kouza.himoku3;
            item.uchiwake3 = kouza.uchiwake3;
            var saki = dataSetteiShukkinSaki().find(function(element, index){
                return (element.id == item.saki);
            });
            if (!saki){
                webix.message('取得に失敗しました: ' + item.saki);
                return false;
            }
            if (!saki.himoku3) return;
            item.himoku3 = saki.himoku3;
            item.uchiwake3 = saki.uchiwake3;
        };
        // [出金元]→[管理有無]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kouza') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value);
                return false;
            }
            if (kouza.notzandaka) {
                item.notzandaka = kouza.notzandaka;
            }
            else {
                delete item.notzandaka;
            }
        });
        // 指定した出金先で絞込
        (() => {
            var selectShukkinSaki = $$('selectTorokuShukkinSaki');
            selectShukkinSaki.attachEvent('onAfterRender', function(){
                var list = selectShukkinSaki.getList();
                list.clearAll();
                list.parse(dataSetteiShukkinSakiWithAll());
            });
            selectShukkinSaki.attachEvent('onFocus', function(){
                selectShukkinSaki.callEvent('onAfterRender');
            });
            datatable.registerFilter(selectShukkinSaki, { columnId:'saki' }, {
                getValue:function(obj){
                    return function(saki) {
                        return (obj.getValue() == '*') || (saki == obj.getValue());
                    };
                },
            });
            selectShukkinSaki.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
        })();
    })();
    (() => {
        var datatable = $$('subTorokuNyukin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            // データ読込
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateNyukin(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err);
            }
            else {
                webix.message('更新しました。');
            }
            // 残高推移を更新
            $$('subSuiiZandaka').load();
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteNyukin(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
            // 残高推移を更新
            $$('subSuiiZandaka').load();
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
        // [入金元]→[費目]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'moto') return;
            if (!values.value) return;
            var kouza = dataSetteiNyukinMoto().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value);
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.moto = values.value;
            item.himoku = kouza.himoku;
            item.uchiwake = kouza.uchiwake;
            datatable.updateHindo(item);  // 頻度もセット
        });
    })();
    (() => {
        var datatable = $$('subSuiiZandaka');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();

            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0) });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateZandaka(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err);
            }
            else {
                webix.message('更新しました。');
            }
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!item[col.id]); 
                });
            if (!canUpdate){
                return false;
            }
            if (!item.hizuke || !item.kouza) {
                return false;
            }
            return true;
        }
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteZandaka(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err);
                datatable.undo();
            }
            // 入出金推移を更新
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
    })();
    (() => {
        var datatable = $$('subSuiiNyuShukkin@Shukkin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();

            var [items, err] = await data.getSuiiNyuShukkin({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else { 
                datatable.parse(items);
            }
        };
    })();
    (() => {
        $$('viewTorokuShukkin').load = function(){
            $$('tableTorokuShukkin').load();
            $$('subTorokuNyukin').load();
            $$('subSuiiZandaka').load();
            $$('subSuiiNyuShukkin@Shukkin').load();
        };
    })();

    // 口座間入出金登録
    (() => {
        var datatable = $$('tableTorokuKouzaIdo');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err);
            }
            else {
                datatable.parse(items);
            }
        };
        // 口座による絞込（独自）
        (() => {
            var selectKouza1 = $$('selectKouzaIdoMoto');
            var selectKouza2 = $$('selectKouzaIdoSaki');
            selectKouza1.attachEvent('onAfterRender', function(){
                var list = selectKouza1.getList();
                list.clearAll();
                list.parse(dataSetteiKouzaWithAll());
            });
            selectKouza1.attachEvent('onFocus', function(){
                selectKouza1.callEvent('onAfterRender');
            });
            selectKouza2.attachEvent('onAfterRender', function(){
                var list = selectKouza2.getList();
                list.clearAll();
                list.parse(dataSetteiKouzaWithAll());
            });
            selectKouza2.attachEvent('onFocus', function(){
                selectKouza2.callEvent('onAfterRender');
            });
            // 指定した元口座で絞込
            datatable.registerFilter(selectKouza1, { columnId:"kouza1" }, {
                getValue:function(obj){
                    return function(kouza) {
                        return (obj.getValue() != '*') ? (kouza == obj.getValue()) : (kouza);
                    };
                },
            });
            // 指定した口座で絞込
            datatable.registerFilter(selectKouza2, { columnId:"kouza2" }, {
                getValue:function(obj){
                    return function(kouza) {
                        return (obj.getValue() != '*') ? (kouza == obj.getValue()) : (kouza);
                    };
                },
            });
            selectKouza1.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            selectKouza2.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            // 入力の口座の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                if (!datatable.config.editable) return;
                item.kouza1 = selectKouza1.getValue();
                item.kouza2 = selectKouza2.getValue();
            });
        })();
        // 更新時処理（追加）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            var item = datatable.getItem(editor.row);
            if (item.kouza1) {
                item.kouza1q = item.kouza1;
            }
            if (item.kouza2) {
                item.kouza2q = item.kouza2;
            }
            if (item.kingaku1) {
                item.kingaku1q = item.kingaku1;
            }
            if (item.kingaku2) {
                item.kingaku2q = item.kingaku2;
            }
        });
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            delete item.jido; delete item.$css;
            var [err] = await data.updateKouzaIdo(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err, 'error');
            }
            else {
                webix.message('更新しました。');
            }
        };
        // [元金額]→[先金額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku1') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.kingaku1 = values.value;
            item.kingaku2 = values.value;
            item.kingaku3 = 0;
        });
        // [先金額]→[差額]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kingaku2') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.kingaku2 = values.value;
            item.kingaku3 = Number(item.kingaku1) - Number(item.kingaku2);
            datatable.updateHimoku3(item);  // 差額の費目をセット
        });
        // [差額]→[差額の費目]
        datatable.updateHimoku3 = function(item){
            item.himoku3 = null;
            item.uchiwake3 = null;
            if (!item.kingaku3) return;
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == item.kouza1);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + item.kouza1, 'error');
                return false;
            }
            item.himoku3 = kouza.himoku3;
            item.uchiwake3 = kouza.uchiwake3;
            var saki = dataSetteiKouza().find(function(element, index){
                return (element.id == item.kouza2);
            });
            if (!saki){
                webix.message('取得に失敗しました: ' + item.kouza2, 'error');
                return false;
            }
            if (!saki.himoku) return;
            item.himoku3 = saki.himoku3;
            item.uchiwake3 = saki.uchiwake3;
        };
        // 更新可能か確認（置換）
        datatable.canUpdate = function(item){
            var canUpdate = datatable.config.columns
                .filter(function(col) { 
                    return col.required; 
                })
                .every(function(col) { 
                    return !(!nullif(item[col.id],'*')); 
                });
            if (!canUpdate){
                return false;
            }
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == item.kouza1);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + item.kouza1, 'error');
                return false;
            }
            if (kouza.asshukkin) {
                webix.message('出金先とみなす設定の口座は出金元に指定できません.', 'error');
                return false;
            }
            if (item.kouza1 == item.kouza3) {
                webix.message('元口座と先口座が同じは入力不可です.', 'error');
                return false;
            }
            if (Number(item.kingaku3) != 0 && !item.himoku3) {
                webix.message('差額があるときは費目を指定して下さい.', 'error');
                return false;
            }
            return true;
        }
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteKouzaIdo(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err, 'error');
                datatable.undo();
            }
        };
        // [出金先]→[管理有無]
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'kouza2') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            var kouza = dataSetteiKouza().find(function(element, index){
                return (element.id == values.value);
            });
            if (!kouza){
                webix.message('取得に失敗しました: ' + values.value, 'error');
                return false;
            }
            if (kouza.notzandaka) {
                item.notzandaka = kouza.notzandaka;
            }
            else {
                delete item.notzandaka;
            }
            if (kouza.asshukkin) {
                item.asshukkin = kouza.asshukkin;
            }
            else {
                delete item.asshukkin;
            }
        });
    })();
    (() => {
        $$('viewTorokuKouzaIdo').load = function(){
            $$('tableTorokuKouzaIdo').load();
        };
    })();

    // 同時入出金登録
    (() => {
        var datatable = $$('tableTorokuDojiNyushukin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            // データ読込
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            }
        };
        // 出金先による絞込（独自）
        (() => {
            var selectShukkinSaki = $$('selectDojiNyushukinSaki');
            selectShukkinSaki.attachEvent('onAfterRender', function(){
                var list = selectShukkinSaki.getList();
                list.clearAll();
                list.parse(dataSetteiShukkinSakiWithAll());
            });
            selectShukkinSaki.attachEvent('onFocus', function(){
                selectShukkinSaki.callEvent('onAfterRender');
            });
            // 指定した出金先で絞込
            datatable.registerFilter(selectShukkinSaki, { columnId:"saki" }, {
                getValue:function(obj){
                    return function(saki) {
                        return (obj.getValue() != '*') ? (saki == obj.getValue()) : (saki);
                    };
                },
            });
            selectShukkinSaki.attachEvent('onChange', function(newv, oldv){
                datatable.filterByAll();
                datatable.render();
            });
            // 入力の出金先の初期値にする
            datatable.attachEvent('onBeforeAdd', function(id, item){
                if (!datatable.config.editable) return;
                item.saki = selectShukkinSaki.getValue();
            });
        })();
        // 更新時処理（追加）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            var item = datatable.getItem(editor.row);
            if (item.himoku1) {
                item.mimoku1q = item.himoku1;
            }
            if (item.himoku2) {
                item.himoku2q = item.himoku2;
            }
            if (item.uchiwake1) {
                item.uchiwake1q = item.uchiwake1;
            }
            if (item.uchiwake2) {
                item.uchiwake2q = item.uchiwake2;
            }
        });
        // 更新時処理（置換）
        datatable.doUpdate = async function(item){
            var [err] = await data.updateDojiNyushukin(item);
            if (err) {
                webix.message('更新に失敗しました: ' + err, 'error');
            }
            else {
                webix.message('更新しました。');
            }
        };
        // 削除時処理（置換）
        datatable.doDelete = async function(id){
            datatable.editCancel();
            var item = datatable.getItem(id);
            var [err] = await data.deleteDojiNyushukin(item);
            if (err) {
                webix.message('削除に失敗しました: ' + err, 'error');
                datatable.undo();
            }
            else {
                webix.message('削除しました。');
            }
        };
        // [入金元]→[費目]（置換）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'moto') return;
            if (!values.value) return;
            var moto = dataSetteiNyukinMoto().find(function(element, index){
                return (element.id == values.value);
            });
            if (!moto){
                webix.message('取得に失敗しました: ' + values.value, 'error');
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.moto = values.value;
            item.himoku1 = moto.himoku;
            item.uchiwake1 = moto.uchiwake;
        /*  datatable.updateHindo(item);  // 頻度もセット  */
        });
        // [出金先]→[費目]（置換）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'saki') return;
            if (!values.value) return;
            var saki = dataSetteiShukkinSaki().find(function(element, index){
                return (element.id == values.value);
            });
            if (!saki){
                webix.message('取得に失敗しました: ' + values.value, 'error');
                return false;
            }
            var item = datatable.getItem(editor.row);
            item.saki = values.value;
            item.himoku2 = saki.himoku;
            item.uchiwake2 = saki.uchiwake;
            datatable.updateHindo(item);  // 頻度もセット
        });
        // [費目]→[内訳]（置換）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'himoku1') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.uchiwake0 = null;
        });
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'himoku2') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.uchiwake1 = null;
        });
        // [費目]→[頻度]（置換）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'himoku2') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            item.himoku1 = values.value;
            datatable.updateHindo(item);  // 頻度をセット
        });
        // [内訳]→[頻度]（置換）
        datatable.attachEvent('onBeforeEditStop', function(values, editor){
            if (editor.column != 'uchiwake2') return;
            if (!values.value) return;
            var item = datatable.getItem(editor.row);
            if (!item.himoku1) return;
            item.uchiwake1 = values.value;
            datatable.updateHindo(item);  // 頻度をセット
        });
        // →[頻度]（置換）
        datatable.updateHindo = function(item){
            if (!item.himoku2) return;
            var himoku = dataSetteiHimoku().find(function(element, index){
                return (element.id == item.himoku2);
            });
            if (!himoku) {
                webix.message('取得に失敗しました: ' + item.himoku2, 'error');
                return false;
            }
            item.hindo = himoku.hindo;
            if (!item.uchiwake2) return;
            var uchiwake = dataSetteiUchiwake().find(function(element, index){
                return (element.id == item.uchiwake2);
            });
            if (!uchiwake) {
                webix.message('取得に失敗しました: ' + item.uchiwake2, 'error');
                return false;
            }
            item.hindo = uchiwake.hindo;
        };
    })();
    (() => {
        $$('viewTorokuDojiNyushukin').load = function(){
            $$('tableTorokuDojiNyushukin').load();
        };
    })();

    // 残高推移
    (() => {
        var datatable = $$('tableSuiiZandaka');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi2);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            var [items, err] = await data.getSuiiZandaka({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else { 
                datatable.parse(items);
            }
        };
    })();

    // 出金推移
    (() => {
        var datatable = $$('tableSuiiShukkin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi2);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            var [items, err] = await data.getSuiiShukkin({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            }
        };
    })();

    // 入金推移
    (() => {
        var datatable = $$('tableSuiiNyukin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi2);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            var [items, err] = await data.getSuiiNyukin({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            }
        };
    })();

    // 入出金推移
    (() => {
        var datatable = $$('tableSuiiNyuShukkin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi2 = $$(datatable.config.dateKijunbi2);
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            var [items, err] = await data.getSuiiNyuShukkin({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            }
        };
    })();

    // 費目別集計
    (() => {
        // [基準日]の動作
        var dateKijunbi1 = $$('dateShukeiHimoku1');
        var dateKijunbi2 = $$('dateShukeiHimoku2');
        var tableShukei = $$('tableShukeiHimoku');
        var tableSuii = $$('subSuiiNyuShukkin@ShukeiHimoku');
        var setColumnVisibility = function(id, visible){
            if (tableSuii.isColumnVisible(id) == visible) return;
            if (visible) tableSuii.showColumn(id);
            else tableSuii.hideColumn(id);
        };
        tableShukei.attachEvent('onItemClick', function(id){
            var column = id.column;
            if (!column || column == 'tsuki') return;
            var item = tableShukei.getItem(id.row);
            var match = String(column).match(/^(\d+)(?:\.(1|9))?$/);
            if (!item || !match) return;

            var month = moment(item.tsuki, 'YYYY-MM');
            var from = month.clone().startOf('month').toDate();
            var to = month.clone().endOf('month').toDate();
            var himoku = match[1];
            var hindo = match[2];
            tableSuii.load(from, to, himoku, hindo);
        /*  setTimeout(function(){
                var subview = $$('subviewSuiiShukkinShukeiHimoku');
                var resizer = $$('resizerSuiiShukkinShukeiHimoku');
                if (!subview.isVisible()) {
                    subview.show();
                    resizer.show();
                }
            }, 0); */
        });
        tableSuii.attachEvent('onBeforeRender', function(){
            tableSuii.data.each(function(item, index){
                item.no = index + 1;
            });
        });
        tableSuii.load = async function(from, to, himoku, hindo){
            tableSuii.clearAll();
            [
                _dataSetteiKouza,
                _dataSetteiHimoku,
                _dataSetteiUchiwake,
                _dataSetteiNyukinMoto,
                _dataSetteiShukkinSaki,
                _dataHindo
            ] = await Promise.all([
                getSetteiKouza(),
                getSetteiHimoku(),
                getSetteiUchiwake(),
                getSetteiNyukinMoto(),
                getSetteiShukkinSaki(),
                getHindo()
            ]);
            var sources = {
                dataSetteiKouza:dataSetteiKouza,
                dataShukkinSakiKouza:dataShukkinSakiKouza,
                dataNyukinMotoKouza:dataNyukinMotoKouza,
                dataSetteiHimoku:dataSetteiHimoku,
                dataSetteiUchiwake:dataSetteiUchiwake,
                dataHindo:dataHindo
            };
            tableSuii.eachColumn(function(id){
                var column = tableSuii.getColumnConfig(id);
                var source = sources[column.source];
                if (!column.collection || !source) return;
                column.collection.clearAll();
                column.collection.parse(source());
            });
            var [items, err] = await data.getSuiiNyuShukkin({ from:formatHizuke(from), to:formatHizuke(to) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
                return;
            }
            var filtered = items.filter(function(item){
                return String(item.himoku) == String(himoku) &&
                    (!hindo || String(item.hindo) == String(hindo));
            });
            var hasNyukin = filtered.some(function(item){ return item.nyukin > 0; });
            var hasShukkin = filtered.some(function(item){ return item.shukkin > 0; });
            if (hasNyukin && !hasShukkin) {
                setColumnVisibility('shukkin', false);
                setColumnVisibility('saki', false);
                setColumnVisibility('nyukin', true);
                setColumnVisibility('moto', true);
            }
            else if (hasShukkin && !hasNyukin) {
                setColumnVisibility('nyukin', false);
                setColumnVisibility('moto', false);
                setColumnVisibility('shukkin', true);
                setColumnVisibility('saki', true);
            }
            else {
                setColumnVisibility('shukkin', true);
                setColumnVisibility('saki', true);
                setColumnVisibility('nyukin', true);
                setColumnVisibility('moto', true);
            }
            tableSuii.parse(filtered);
        };
        var d2 = moment().subtract(1, 'months').endOf('month');    // 最終日は前月末日
        var d1 = moment([d2.year(), d2.month() - 11, 1]);    // 先頭日は最終日の一年前の初日
        dateKijunbi1.blockEvent();
        dateKijunbi2.blockEvent();
        dateKijunbi1.setValue(d1.toDate());
        dateKijunbi2.setValue(d2.toDate());
        dateKijunbi1.unblockEvent();
        dateKijunbi2.unblockEvent();
        dateKijunbi1.attachEvent('onChange', function(newv, oldv){
            dateKijunbi1.blockEvent();
            dateKijunbi1.setValue(moment(dateKijunbi1.getValue()).startOf('month').toDate());
            dateKijunbi1.unblockEvent();
            if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                dateKijunbi2.blockEvent();
                dateKijunbi2.setValue(moment(dateKijunbi1.getValue()).endOf('month').toDate());
                dateKijunbi2.unblockEvent();
            }
            $$('viewShukeiHimoku').load();
        });
        dateKijunbi2.attachEvent('onChange', function(newv, oldv){
            dateKijunbi2.blockEvent();
            dateKijunbi2.setValue(moment(dateKijunbi2.getValue()).endOf('month').toDate());
            dateKijunbi2.unblockEvent();
            if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                dateKijunbi1.blockEvent();
                dateKijunbi1.setValue(moment(dateKijunbi2.getValue()).startOf('month').toDate());
                dateKijunbi1.unblockEvent();
            }
            $$('viewShukeiHimoku').load();
        });
        // データ読込（置換）
        $$('viewShukeiHimoku').load = async function(){
            var items = await data.getSetteiHimoku();
            var columns = [
                { id:'tsuki', header:"年月", editor:'text', footer:[ "合計", "平均" ] },
            ];
            items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
            items.forEach(function(element, index){
                columns.push({
                    id:"{0}".format(element.id),
                    header:[{ text:element.value, colspan:3 }, "" ],
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right' } },{ content:"avrgColumn", css:{ 'text-align':'right' } }]
                });
                columns.push({
                    id:"{0}.1".format(element.id),
                    header:[ null, "うち日常的" ], batch:1,
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right', 'background-color':'gainsboro' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } },{ content:"avrgColumn", css:{ 'text-align':'right', 'background-color':'gainsboro'} }]
                });
                columns.push({
                    id:"{0}.9".format(element.id),
                    header:[ null, "うち不定期" ], batch:9,
                    editor:'text', format:function(value){ return formatKingaku(value) }, css:{ 'text-align':'right', 'background-color':'gainsboro' }, 
                    footer:[{ content:"summColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } },{ content:"avrgColumn", css:{ 'text-align':'right', 'background-color':'gainsboro' } }]
                });
            });
            $$('tableShukeiHimoku').refreshColumns(columns);
            $$('tableShukeiHimoku').showColumnBatch(9, false);
            //
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            webix.extend($$('tableShukeiHimoku'), webix.ProgressBar);
            $$('tableShukeiHimoku').showProgress({ type:'icon' });
            var [items, err] = await data.getShukeiHimoku({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else { 
                $$('tableShukeiHimoku').clearAll();
                $$('tableShukeiHimoku').parse(items);
            }
        };
    })();

    // 入出金残高集計
    (() => {
        // [基準日]の動作
        var dateKijunbi1 = $$('dateShukeiZandaka1');
        var dateKijunbi2 = $$('dateShukeiZandaka2');
        var d2 = moment().subtract(1, 'months').endOf('month');    // 最終日は前月末日
        var d1 = moment([d2.year(), d2.month() - 11, 1]);    // 先頭日は最終日の一年前の初日
        dateKijunbi1.blockEvent();
        dateKijunbi2.blockEvent();
        dateKijunbi1.setValue(d1.toDate());
        dateKijunbi2.setValue(d2.toDate());
        dateKijunbi1.unblockEvent();
        dateKijunbi2.unblockEvent();
        dateKijunbi1.attachEvent('onChange', function(newv, oldv){
            dateKijunbi1.blockEvent();
            dateKijunbi1.setValue(moment(dateKijunbi1.getValue()).startOf('month').toDate());
            dateKijunbi1.unblockEvent();
            if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                dateKijunbi2.blockEvent();
                dateKijunbi2.setValue(moment(dateKijunbi1.getValue()).endOf('month').toDate());
                dateKijunbi2.unblockEvent();
            }
            $$('viewShukeiZandaka').load();
        });
        dateKijunbi2.attachEvent('onChange', function(newv, oldv){
            dateKijunbi2.blockEvent();
            dateKijunbi2.setValue(moment(dateKijunbi2.getValue()).endOf('month').toDate());
            dateKijunbi2.unblockEvent();
            if (moment(dateKijunbi2.getValue()).isBefore(dateKijunbi1.getValue())) {
                dateKijunbi1.blockEvent();
                dateKijunbi1.setValue(moment(dateKijunbi2.getValue()).startOf('month').toDate());
                dateKijunbi1.unblockEvent();
            }
            $$('viewShukeiZandaka').load();
        });
        // データ読込（置換）
        $$('viewShukeiZandaka').load = async function(){
            var d1 = dateKijunbi1.getValue();
            var d2 = dateKijunbi2.getValue();
            webix.extend($$('tableShukeiZandaka'), webix.ProgressBar);
            $$('tableShukeiZandaka').showProgress({ type:'icon' });
            var [items, err] = await data.getShukeiZandaka({ from:formatHizuke(d1), to:formatHizuke(d2) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else { 
                $$('tableShukeiZandaka').clearAll();
                $$('tableShukeiZandaka').parse(items);
            }
        };
    })();

    // データ管理
    (() => {
        $$('viewKanriData').load = function(){
            // 何もしない            
        };
        $$('buttonSave').attachEvent('onItemClick', function(){
            saveAllData();
        });
        $$('buttonRestore').attachEvent('onItemClick', function(){
            restoreAllData();
        });
        $$('buttonImport').attachEvent('onItemClick', function(){
            importAllData();
        });
    })();
    (() => {
        var datatable = $$('tableKanriZandaka');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0) });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            } 
        };
    })();
    (() => {
        var datatable = $$('tableKanriShukkin');
        // データ読込（置換）
        datatable.load = async function(){
            var dateKijunbi1 = $$(datatable.config.dateKijunbi1);
            var dateKijunbi0 = $$(datatable.config.dateKijunbi0);
            var d1 = dateKijunbi1.getValue();
            var d0 = dateKijunbi0.getValue();
            var [items, err] = await data.getItems(datatable.config.target, { from:formatHizuke(d1), to:formatHizuke(d0), notsuitei:true });
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                datatable.parse(items);
            } 
        };
    })();

    // デバッグ情報
    (() => {
        $$('viewDebugInfo').load = async function(){
            var [logs, err] = await data.getDebugLog();
            if (err) {
                webix.message('読込に失敗しました: ' + err, 'error');
            }
            else {
                $$('textDebugLog').setValue(logs);
            }
        };
    })();

    // 日付選択を同期
    (() => {
        [
            'dateTorokuZandaka1', 'dateTorokuNyukin1', 'dateTorokuShukkin1', 'dateTorokuKouzaIdo1', 'dateTorokuDojiNyushukin1', 'dateSuiiZandaka1', 'dateSuiiNyukin1', 'dateSuiiShukkin1', 'dateSuiiNyuShukkin1'
        ]
        .forEach(function(obj1, index, array){
            array.forEach(function(obj2, index){
                if (obj2 == obj1) return;
                $$(obj1).attachEvent('onChange', function(newv, oldv){
                    $$(obj2).setValue($$(obj1).getValue());
                });
            });
        });
        [
            'dateTorokuZandaka0', 'dateTorokuNyukin0', 'dateTorokuShukkin0', 'dateTorokuKouzaIdo0', 'dateTorokuDojiNyushukin0', 'dateSuiiZandaka2', 'dateSuiiNyukin2', 'dateSuiiShukkin2', 'dateSuiiNyuShukkin2'
        ]
        .forEach(function(obj1, index, array){
            array.forEach(function(obj2, index){
                if (obj2 == obj1) return;
                $$(obj1).attachEvent('onChange', function(newv, oldv){
                    $$(obj2).setValue($$(obj1).getValue());
                });
            });
        });
        [
            'selectZandakaKouza', 'selectNyukinKouza', 'selectShukkinKouza',/*'selectKouzaIdoMoto',*/'selectSuiiZandakaKouza', 'selectSuiiNyukinKouza', 'selectSuiiShukkinKouza', 'selectSuiiNyuShukkinKouza'
        ]
        .forEach(function(obj1, index, array){
            array.forEach(function(obj2, index){
                if (obj2 == obj1) return;
                $$(obj1).attachEvent('onChange', function(newv, oldv){
                    $$(obj2).setValue($$(obj1).getValue());
                });
            });
        });
        [
            'dateShukeiHimoku1', 'dateShukeiZandaka1'
        ]
        .forEach(function(obj1, index, array){
            array.forEach(function(obj2, index){
                if (obj2 == obj1) return;
                $$(obj1).attachEvent('onChange', function(newv, oldv){
                    $$(obj2).setValue($$(obj1).getValue());
                });
            });
        });
        [
            'dateShukeiHimoku2', 'dateShukeiZandaka2'
        ]
        .forEach(function(obj1, index, array){
            array.forEach(function(obj2, index){
                if (obj2 == obj1) return;
                $$(obj1).attachEvent('onChange', function(newv, oldv){
                    $$(obj2).setValue($$(obj1).getValue());
                });
            });
        });
    })();

    // キー操作
    (() => {
        function keepCalendarOpenOnArrow(calendar){
            if (calendar._appArrowSelectionGuard) return;
            var guard = calendar._appArrowSelectionGuard = { active:false };
            var callEvent = calendar.callEvent;
            calendar.callEvent = function(name){
                if (name == 'onAfterDateSelect' && guard.active) return true;
                return callEvent.apply(this, arguments);
            };
        }

        function markCalendarArrowSelection(calendar){
            keepCalendarOpenOnArrow(calendar);
            var guard = calendar._appArrowSelectionGuard;
            guard.active = true;
            setTimeout(function(){ guard.active = false; }, 0);
        }

        webix.editors.date.popupInit = function(popup){
            var calendar = popup.getChildViews()[0];
            webix.event(calendar.$view, 'click', function(e){
                if (e.target.closest && e.target.closest('.webix_cal_day')) {
                    webix.callEvent('onEditEnd', [calendar.getSelectedDate()]);
                }
            });
        };

        document.addEventListener('keydown', function(e){
            var code = e.which || e.keyCode;
            if ([37, 38, 39, 40].indexOf(code) == -1) return;
            var masterId = e.target.webix_master_id;
            if (!masterId) return;
            var datepicker = $$(masterId);
            if (!datepicker || datepicker.config.view !== 'datepicker') return;
            var popup = datepicker.getPopup();
            if (!popup || !popup.isVisible()) return;
            var calendar = popup.getList();
            markCalendarArrowSelection(calendar);
            if (code == 37 || code == 39) {
                calendar.moveSelection(code == 37 ? 'left' : 'right', false, false);
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);
    })();
}

// データをファイルに保存
//
async function saveAllData() {

    var [buf, err] = await data.getAllData();
    if (err) {
        webix.message('更新に失敗しました: ' + err, 'error');
        return false;
    }
    var blob = new Blob([ JSON.stringify(buf) ], { type:"text/plain" });
    var a = document.createElement('a');
    var filename = "KakeiboData.json";

    if (window.navigator.msSaveBlob) { 
        window.navigator.msSaveBlob(blob, filename); 
    }
    else {
        window.URL = window.URL || window.webkitURL;
        a.href = window.URL.createObjectURL(blob);
        a.download = filename;
        a.click();
    }
}

// データをファイルから復元
//
async function restoreAllData() {

    var u = document.createElement('input');
    u.type = 'file';
    u.onchange = function(){
        var file = u.files[0];
        var reader = new FileReader();

        reader.onload = async function(){
            var buf = JSON.parse(reader.result);
        /*  console.log(data);  */
            var [err] = await data.updateAllData(buf);
            if (err) {
                webix.message('更新に失敗しました: ' + err, 'error');
                return false;
            }
            webix.message('更新に成功しました: ', 'info');
            return true;
        }
        reader.readAsText(file);
    }
    u.click();    
}

// データをファイルから読込
//
async function importAllData() {

    var u = document.createElement('input');
    u.type = 'file';
    u.onchange = function(){
        var file = u.files[0];
        var reader = new FileReader();

        reader.onload = function(){
            var lines = reader.result.split('\n');
            var header = {};
            if (lines.length > 0) {
                header = lines[0].split(',');
            }
            var data = [];
            for (var i = 1; i < lines.length - 1; i++) {
                var b = lines[i].split(',');
                var c = {};
                for (var j = 0; j < b.length - 1; j++) {
                    c[header[j]] = b[j];
                }
                data.push(c);
            }
        /*  console.log(data);  */
        }
        reader.readAsText(file);
    }
    u.click();
}
//
// #endregion

// #region // 項目の一覧
//
var _dataSetteiKouza = [];

async function getSetteiKouza() {
    var items = await data.getSetteiKouza();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiKouza() {
    return _dataSetteiKouza;
}

function dataSetteiKouzaWithAll() {
    var items = [].concat(_dataSetteiKouza);
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataSetteiHimoku = [];

async function getSetteiHimoku() {
    var items = await data.getSetteiHimoku();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiHimoku() {
    return _dataSetteiHimoku;
}

function dataSetteiHimokuWithNull() {
    var items = [].concat(_dataSetteiHimoku);
    items.unshift({ id:'*', value:"" });
    return items;
}

function dataSetteiHimokuWithAll() {
    var items = [].concat(_dataSetteiHimoku);
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataSetteiUchiwake = [];

async function getSetteiUchiwake() {
    var items = await data.getSetteiUchiwake();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiUchiwake() {
    return _dataSetteiUchiwake;
}

function dataSetteiUchiwakeWithNull() {
    var items = [].concat(_dataSetteiUchiwake);
    items.unshift({ id:'*', value:"" });
    return items;
}

var _dataSetteiNyukinMoto = [];

async function getSetteiNyukinMoto() {
    var items = await data.getSetteiNyukinMoto();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiNyukinMoto() {
    return _dataSetteiNyukinMoto;
}

function dataSetteiNyukinMotoWithAll() {
    var items = [].concat(_dataSetteiNyukinMoto);
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataSetteiShukkinSaki = [];

async function getSetteiShukkinSaki() {
    var items = await data.getSetteiShukkinSaki();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiShukkinSaki() {
    return _dataSetteiShukkinSaki;
}

function dataSetteiShukkinSakiWithAll() {
    var items = [].concat(_dataSetteiShukkinSaki);
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataSetteiCredit = [];

async function getSetteiCredit() {
    var items = await data.getSetteiCredit();
    items.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; });
    return items;
}

function dataSetteiCredit() {
    return _dataSetteiCredit;
}

function dataNyukinMotoKouza() {
    var buf = [].concat(_dataSetteiKouza.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; }));
    buf = buf.concat(_dataSetteiNyukinMoto.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; }));
    return buf;
}

function dataNyukinMotoKouzaWithAll() {
    var items = dataNyukinMotoKouza();
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

function dataShukkinSakiKouza() {
    var buf = [].concat(_dataSetteiKouza.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; }));
    buf = buf.concat(_dataSetteiShukkinSaki.sort(function(a, b){ return (a.no > b.no) ? 1 : -1; }));
    return buf;
}

function dataShukkinSakiKouzaWithAll() {
    var items = dataShukkinSakiKouza();
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataShubetsuKouza = [];

async function getShubetsuKouza() {
    var items = await data.getShubetsuKouza();
    return items;
}

function dataShubetsuKouza() {
    return _dataShubetsuKouza;
}

function dataShubetsuKouzaWithNull() {
    var items = [].concat(_dataShubetsuKouza);
    items.unshift({ id:'*', value:"" });
    return items;
}

function dataShubetsuKouzaWithAll() {
    var items = [].concat(_dataShubetsuKouza);
    items.unshift({ id:'*', value:"(全て)" });
    return items;
}

var _dataShubetsuHimoku = [];

async function getShubetsuHimoku() {
    var items = await data.getShubetsuHimoku();
    return items;
}

function dataShubetsuHimoku() {
    return _dataShubetsuHimoku;
}

var _dataSimebi = [];

async function getSimebi() {
    var items = await data.getSimebi();
    return items;
}

function dataSimebi() {
    return _dataSimebi;
}

var _dataHikizuki = [];

async function getHikizuki() {
    var items = await data.getHikizuki();
    return items;
}

function dataHikizuki() {
    return _dataHikizuki;
}

var _dataHikibi = [];

async function getHikibi() {
    var items = await data.getHikibi();
    return items;
}

function dataHikibi() {
    return _dataHikibi;
}

var _dataHindo = [];

async function getHindo() {
    var items = await data.getHindo();
    return items;
}

function dataHindo() {
    return _dataHindo;
}

var _dataKyujitsuTaio = [];

async function getKyujitsuTaio() {
    var items = await data.getKyujitsuTaio();
    return items;
}

function dataKyujitsuTaio() {
    return _dataKyujitsuTaio;
}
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

function formatKingaku(value) {
    var buf = webix.Number.format(value, { groupDelimiter:",", groupSize:3, });
    if (value < 0 && buf[0] != '-') buf = '-' + buf;
    return buf;
}

webix.ui.datafilter.avrgColumn = webix.extend({
    refresh:function(master, node, value){ 
        var result = 0;
        master.mapCells(null, value.columnId, null, 1, function(value){
            value = value * 1;
            if (!isNaN(value)) result += value;
            return value;
        }, true);
        result = Math.round(result / master.count())
        if (value.format)
            result = value.format(result);
        if (value.template)
            result = value.template({value:result});
        node.innerText = result;
    }
}, webix.ui.datafilter.summColumn);

// #endregion