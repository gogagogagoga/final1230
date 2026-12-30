/* extra-data.js —— 小測驗題目與「延伸閱讀」推薦清單（可自行修改）
   FX_QUIZ：每個單元總覽頁一份；每題 q=題目、o=選項（第 1 個為正確答案，網頁會自動打亂）、e=解說、p=相關頁面
   FX_RELATED：每頁推薦的延伸閱讀（填入頁面檔名，不含 .html） */
window.FX_QUIZ = {
  'about.html': { title: '認識林口', qs: [
    { q: '林口區位於新北市的哪個方位？', o: ['最西端', '最北端', '最東端', '最南端'], e: '林口區位於新北市最西端，坐落在林口台地，西臨台灣海峽。', p: 'geography.html' },
    { q: '林口舊名是什麼？', o: ['樹林口', '竹林口', '林子口', '山林口'], e: '林口舊名「樹林口」，是從新莊平原循河谷上台地的孔道出入口，日治時期改稱「林口」。', p: 'name.html' },
    { q: '林口區下轄幾個里？', o: ['17個', '12個', '21個', '30個'], e: '2010年12月25日由林口鄉改制為新北市林口區，下轄17個里。', p: 'community.html' } ] },
  'heritage.html': { title: '地方史蹟', qs: [
    { q: '「竹林山」觀音寺的名稱取自哪三個地方？', o: ['蘆竹、林口、龜山', '八里、林口、泰山', '桃園、新莊、板橋', '淡水、三芝、石門'], e: '「竹林山」取自蘆竹的「竹」、林口的「林」與龜山的「山」，象徵三地共祀。', p: 'temple.html' },
    { q: '林口發電廠更新後的新機組共有幾部、總裝置容量多少？', o: ['3部，共240萬瓩', '2部，共100萬瓩', '4部，共240萬瓩', '1部，共80萬瓩'], e: '新機組為3部各80萬瓩的超超臨界燃煤機組，全廠總裝置容量240萬瓩。', p: 'power.html' },
    { q: '林口台地生產的茶葉屬於哪一類，過去多運往哪裡精製？', o: ['粗茶，運往大稻埕', '烏龍茶，運往鶯歌', '綠茶，運往板橋', '紅茶，運往淡水'], e: '林口茶葉屬粗茶，過去多運往台北大稻埕精製。', p: 'history.html' } ] },
  'nature.html': { title: '自然生態', qs: [
    { q: '林口台地的土壤與地質特色是什麼？', o: ['紅土與礫石層，排水良好', '黑色火山灰', '白色沙質土', '鹽鹼地'], e: '林口台地有紅土與礫石層，排水良好，早年茶園遍布。', p: 'redsoil.html' },
    { q: '林口最大的溪流是哪一條？', o: ['林口溪', '淡水河', '南崁溪', '大漢溪'], e: '林口溪是林口最大的溪流，水質改善後可見高蹺鴴與紅領瓣足鷸等候鳥。', p: 'wildlife.html' },
    { q: '新林步道全長約多少，連接哪裡？', o: ['約4公里，連接泰山森林遊樂區與青春嶺', '約10公里，連接陽明山', '約1公里，連接淡水老街', '約20公里，連接大霸尖山'], e: '新林步道全長約4公里，連接泰山森林遊樂區與青春嶺，由義工打造。', p: 'trail.html' } ] },
  'sports.html': { title: '運動林口', qs: [
    { q: '2017年世大運選手村共有多少戶住宅？', o: ['3,408戶', '1,200戶', '5,000戶', '800戶'], e: '選手村興建34棟建物，共3408戶住宅與82戶店鋪，賽後轉為社會住宅。', p: 'universiade.html' },
    { q: '俗稱的「林口體育館」，實際上是哪所學校的綜合體育館？', o: ['國立體育大學', '長庚大學', '臺北市立大學', '國立臺灣師範大學'], e: '林口體育館即國立體育大學綜合體育館，位於桃園龜山，搭機捷A7體育大學站可到達。', p: 'gym.html' },
    { q: '林口體育館約可容納多少人？', o: ['約1萬5000人', '約3,000人', '約5萬人', '約800人'], e: '場館可容納約1萬5000人，常舉辦運動賽事與演唱會。', p: 'gym.html' } ] },
  'tourism.html': { title: '觀光資源', qs: [
    { q: '三井 OUTLET PARK 林口是哪一年開幕的？', o: ['2016年', '2010年', '2019年', '2024年'], e: '三井 OUTLET PARK 林口於2016年1月27日開幕，2024年11月14日二館開幕。', p: 'outlet.html' },
    { q: '三井 OUTLET PARK 林口緊鄰機場捷運哪一站？', o: ['A9林口站', 'A7體育大學站', 'A8長庚醫院站', 'A1台北車站'], e: '三井 OUTLET PARK 緊鄰機捷A9林口站，一、二館以空橋相連。', p: 'outlet.html' },
    { q: '一日遊路線建議上午先到哪裡？', o: ['竹林山觀音寺', '三井 Outlet', '林口體育館', '林口發電廠'], e: '路線建議上午參拜竹林山觀音寺，中午吃在地小吃，下午逛三井 Outlet 再搭機捷回程。', p: 'route.html' } ] },
  'food.html': { title: '在地美食', qs: [
    { q: '老占元拉麵大王以什麼聞名？', o: ['蘿蔔清湯拉麵', '麻辣鍋', '滷肉飯', '鹽酥雞'], e: '老占元拉麵大王開業逾30年，以蘿蔔清湯拉麵出名，週日公休。', p: 'snack.html' },
    { q: '三井對面巷弄的「半邊圓」，下午幾點開賣？', o: ['下午5點', '上午7點', '中午12點', '晚上9點'], e: '半邊圓賣米粉湯與香菇肉粥，下午5點開賣。', p: 'snack.html' },
    { q: '生津製茶廠位於哪個里，哪一年成立？', o: ['湖南里，1988年', '東湖里，1950年', '竹林里，2010年', '南勢里，1999年'], e: '生津製茶廠位於湖南里，1988年成立，轉型為觀光休閒體驗農場。', p: 'gift.html' } ] },
  'life.html': { title: '社區生活', qs: [
    { q: '林口特定區計畫（新市鎮）是在哪個年代公布的？', o: ['1970年代', '1950年代', '1990年代', '2010年代'], e: '1970年代政府公布以國道一號林口交流道為中心的林口特定區計畫，是林口發展的起點。', p: 'newtown.html' },
    { q: '林口長庚紀念醫院實際位於哪裡？', o: ['桃園市龜山區', '新北市林口區', '新北市泰山區', '新北市八里區'], e: '林口長庚地址在桃園市龜山區復興街，因林口特定區計畫而冠名「林口」。', p: 'hospital.html' },
    { q: '林口長庚紀念醫院創立於哪一年？', o: ['1978年', '1968年', '1988年', '2000年'], e: '林口長庚於1978年12月1日創立，病床約3700床。', p: 'hospital.html' } ] },
  'transport.html': { title: '便利交通', qs: [
    { q: '桃園機場捷運是哪一年通車的？', o: ['2017年', '2012年', '2020年', '2022年'], e: '桃園機場捷運於2017年3月2日通車。', p: 'mrt.html' },
    { q: '下列哪一站位於林口區內？', o: ['A9林口站', 'A7體育大學站', 'A8長庚醫院站', 'A3新北產業園區站'], e: '林口區內有A9林口站；A7體育大學站與A8長庚醫院站位於桃園龜山。', p: 'mrt.html' },
    { q: '從台北車站搭直達車到機場，約需多久？', o: ['約35分鐘', '約10分鐘', '約90分鐘', '約3小時'], e: '直達車約35分鐘，普通車約70分鐘。', p: 'mrt.html' } ] },
  'issue.html': { title: '林口議題', qs: [
    { q: '桃園、龜山、林口之間每日往返旅次約有多少？', o: ['約84萬', '約8,400', '約8萬', '約840萬'], e: '捷運局簡報指出，桃園、龜山、林口之間每日往返旅次約84萬。', p: 'traffic.html' },
    { q: '運動園區滯洪公園預計哪一年完工？', o: ['2027年', '2024年', '2030年', '2035年'], e: '運動園區滯洪公園總經費1.26億元，面積約3.8公頃，預計2027年7月底完工。', p: 'env.html' },
    { q: '林口溪曾因什麼原因受損，近年水質逐漸改善？', o: ['畜牧場污水', '工廠廢氣', '海水倒灌', '隕石撞擊'], e: '林口溪曾受畜牧場污水影響，近年經稽查與整治，水質改善後可見候鳥與毛蟹。', p: 'wildlife.html' } ] }
};
window.FX_RELATED = {
  about: ['heritage', 'life', 'tourism'], heritage: ['about', 'tourism', 'food'], nature: ['sports', 'tourism', 'issue'],
  sports: ['nature', 'life', 'tourism'], tourism: ['food', 'heritage', 'transport'], food: ['tourism', 'heritage', 'life'],
  life: ['transport', 'about', 'issue'], transport: ['life', 'tourism', 'issue'], issue: ['life', 'transport', 'nature'],
  gallery: ['tourism', 'heritage', 'nature'], reflection: ['references', 'about', 'gallery'], references: ['reflection', 'about', 'gallery'],
  geography: ['history', 'name', 'redsoil'], history: ['name', 'oldstreet', 'newtown'], community: ['newtown', 'school', 'traffic'], name: ['history', 'geography', 'oldstreet'],
  oldstreet: ['temple', 'snack', 'history'], temple: ['festival', 'oldstreet', 'route'], power: ['env', 'history', 'wildlife'], festival: ['temple', 'oldstreet', 'snack'],
  redsoil: ['geography', 'trail', 'views'], trail: ['sportpark', 'wildlife', 'redsoil'], wildlife: ['env', 'trail', 'redsoil'],
  sportpark: ['trail', 'gym', 'nsu'], nsu: ['gym', 'universiade', 'mrt'], gym: ['nsu', 'universiade', 'mrt'], universiade: ['gym', 'newtown', 'mrt'],
  outlet: ['mall', 'mrt', 'route'], views: ['redsoil', 'route', 'outlet'], route: ['temple', 'snack', 'outlet'],
  snack: ['mall', 'gift', 'oldstreet'], mall: ['outlet', 'snack', 'gift'], gift: ['snack', 'history', 'route'],
  newtown: ['community', 'mrt', 'universiade'], school: ['community', 'newtown', 'hospital'], hospital: ['mrt', 'newtown', 'school'],
  mrt: ['bus', 'outlet', 'traffic'], bus: ['mrt', 'traffic', 'newtown'], env: ['power', 'wildlife', 'traffic'], traffic: ['bus', 'mrt', 'env']
};
