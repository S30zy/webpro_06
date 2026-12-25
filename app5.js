"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let nextId = station2.length + 1;

// 一覧表示
app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', {data: station2});
});

// 新規登録画面
app.get("/keiyo2/create", (req, res) => {
  res.redirect("/public/keiyo2_new.html");
});

// 新規登録処理
app.post("/keiyo2", (req, res) => {
  station2.push({
    id: nextId,
    code: req.body.code,
    name: req.body.name,
    change: req.body.change,
    passengers: Number(req.body.passengers),
    distance: Number(req.body.distance)
  });
  nextId += 1;
  res.redirect("/keiyo2");
});

// 詳細表示
app.get("/keiyo2/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];
  res.render('keiyo2_detail', {id: number, data: detail});
});

// 編集画面
app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];
  res.render('keiyo2_edit', {id: number, data: detail});
});

// 更新処理
app.post("/keiyo2/update/:number", (req, res) => {
  const number = req.params.number;
  station2[number].code = req.body.code;
  station2[number].name = req.body.name;
  station2[number].change = req.body.change;
  station2[number].passengers = Number(req.body.passengers);
  station2[number].distance = Number(req.body.distance);
  res.redirect("/keiyo2");
});

// 削除処理
app.get("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;
  station2.splice(number, 1);
  res.redirect("/keiyo2");
});

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', {data: station});
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', {greet1: message1, greet2: message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', {greet1: "Hello world", greet2: "Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', {
    filename: "./public/Apple_logo_black.svg",
    alt: "Apple Logo"
  });
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor(Math.random() * 6 + 1);
  let luck = '';
  if(num == 1) luck = '大吉';
  else if(num == 2) luck = '中吉';

  res.send('今日の運勢は' + luck + 'です');
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor(Math.random() * 6 + 1);
  let luck = '';
  if(num == 1) luck = '大吉';
  else if(num == 2) luck = '中吉';

  res.render('omikuji2', {result: luck});
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number(req.query.win);
  let total = Number(req.query.total);
  console.log({hand, win, total});

  const num = Math.floor(Math.random() * 3 + 1);
  let cpu = '';
  let judgement = '';

  if(num == 1) cpu = 'グー';
  else if(num == 2) cpu = 'チョキ';
  else cpu = 'パー';

  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;

  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  };

  res.render('janken', display);
});


// 3つの自作システムで共通して使う検索処理
// 管理番号が一致するデータの配列内の位置を返す．
function findDataIndex(data, id) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].id === id) {
      return i;
    }
  }
  // 見つからなかった場合
  return -1;
}

// 入力値が指定された選択肢に含まれているか確認する．
function isAllowed(choices, value) {
  for (let i = 0; i < choices.length; i++) {
    if (choices[i] === value) {
      return true;
    }
  }
  return false;
}

// 歴代所属チームのプロ・注目選手紹介システム

let players = [
  // 葉桜
  {
    id: 1,
    name: "伴場 柑太",
    status: "プロ注目選手",
    team: "葉桜",
    currentTeam: "駒澤大学",
    pastTeam: "葉桜 → 横浜緑ボーイズ → 啓新高校",
    position: "投手",
    height: 183,
    weight: 72,
    throwbat: "右投右打",
    draftYear: 2028,
    draftRank: "B-",
    source: "https://player.draft-kaigi.jp/PlayerInfo.php?PlayerId=34972"
  },

  // 横浜隼人高校
  {
    id: 2,
    name: "沼井 伶穏",
    status: "プロ注目選手",
    team: "横浜隼人高校",
    currentTeam: "東海大学",
    pastTeam: "青葉ドリームズ → 中本牧リトルシニア → 横浜隼人高校",
    position: "投手",
    height: 186,
    weight: 82,
    throwbat: "右投右打",
    draftYear: 2028,
    draftRank: "B+",
    source: "https://player.draft-kaigi.jp/PlayerInfo.php?PlayerId=33621"
  },
  {
  id: 3,
  name: "宗 佑磨",
  status: "プロ野球選手",
  team: "横浜隼人高校",
  currentTeam: "横浜DeNAベイスターズ（2027年～）",
  pastTeam: "横浜隼人高校 → オリックス・バファローズ",
  position: "内野手",
  height: 181,
  weight: 83,
  throwbat: "右投左打",
  draftYear: 2014,
  draftRank: "2位",
  source: "https://npb.jp/bis/players/11815130.html"
　},
  {
    id: 4,
    name: "青山 美夏人",
    status: "プロ野球選手",
    team: "横浜隼人高校",
    currentTeam: "埼玉西武ライオンズ（2027年から育成契約）",
    pastTeam: "横浜隼人高校 → 亜細亜大学",
    position: "投手",
    height: 184,
    weight: 94,
    throwbat: "右投右打",
    draftYear: 2022,
    draftRank: "4位",
    source: "https://npb.jp/bis/players/51155157.html"
  },
  {
    id: 5,
    name: "佐藤 一磨",
    status: "プロ野球選手",
    team: "横浜隼人高校",
    currentTeam: "中日ドラゴンズ（2027年～）",
    pastTeam: "横浜隼人高校 → オリックス・バファローズ",
    position: "投手",
    height: 190,
    weight: 97,
    throwbat: "左投左打",
    draftYear: 2019,
    draftRank: "育成1位",
    source: "https://npb.jp/bis/players/51055151.html"
  },
  {
    id: 6,
    name: "前嶋 藍",
    status: "プロ野球選手",
    team: "横浜隼人高校",
    currentTeam: "中日ドラゴンズ（2027年～）",
    pastTeam: "オセアン横浜ヤング → 横浜隼人高校 → 亜細亜大学",
    position: "捕手",
    height: 175,
    weight: 86,
    throwbat: "右投右打",
    draftYear: 2026,
    draftRank: "3位",
    source: "https://www.dragons.jp/teamdata/players/player.php?num=27&posi=catcher"
  },
  {
    id: 7,
    name: "左澤 優",
    status: "元プロ野球選手",
    team: "横浜隼人高校",
    currentTeam: "現役引退（現在の野球チーム所属未確認）",
    pastTeam: "横浜隼人高校 → 横浜商科大学 → JX-ENEOS → オリックス・バファローズ",
    position: "投手",
    height: 171,
    weight: 75,
    throwbat: "左投左打",
    draftYear: 2018,
    draftRank: "6位",
    source: "https://npb.jp/bis/players/61465138.html"
  },
  {
    id: 8,
    name: "小宮山 慎二",
    status: "元プロ野球選手",
    team: "横浜隼人高校",
    currentTeam: "阪神タイガース（球団スタッフ）",
    pastTeam: "横浜隼人高校 → 阪神タイガース",
    position: "捕手",
    height: 178,
    weight: 85,
    throwbat: "右投右打",
    draftYear: 2003,
    draftRank: "5巡目",
    source: "https://npb.jp/bis/players/41545119.html"
  },

  // 横浜青葉
  {
    id: 9,
    name: "大貫 晋一",
    status: "プロ野球選手",
    team: "横浜青葉",
    currentTeam: "横浜DeNAベイスターズ（2027年から育成契約）",
    pastTeam: "横浜青葉 → 桐陽高校 → 日本体育大学 → 新日鉄住金鹿島",
    position: "投手",
    height: 181,
    weight: 76,
    throwbat: "右投右打",
    draftYear: 2018,
    draftRank: "3位",
    source: "https://npb.jp/bis/players/01305138.html"
  },
  {
    id: 10,
    name: "福田 永将",
    status: "元プロ野球選手",
    team: "横浜青葉",
    currentTeam: "中日ドラゴンズ（打撃コーチ）",
    pastTeam: "横浜青葉 → 横浜高校 → 中日ドラゴンズ",
    position: "内野手・捕手",
    height: 181,
    weight: 90,
    throwbat: "右投右打",
    draftYear: 2006,
    draftRank: "高校生ドラフト3巡目",
    source: "https://npb.jp/bis/players/31635114.html"
  },
  {
    id: 11,
    name: "下水流 昂",
    status: "元プロ野球選手",
    team: "横浜青葉",
    currentTeam: "広島東洋カープ（スカウト）",
    pastTeam: "横浜青葉 → 横浜高校 → 青山学院大学 → Honda → 広島東洋カープ → 東北楽天ゴールデンイーグルス",
    position: "外野手",
    height: 178,
    weight: 88,
    throwbat: "右投右打",
    draftYear: 2012,
    draftRank: "4位",
    source: "https://npb.jp/bis/players/91795137.html"
  },
  {
    id: 12,
    name: "茶谷 健太",
    status: "プロ野球選手",
    team: "横浜青葉",
    currentTeam: "千葉ロッテマリーンズ",
    pastTeam: "横浜青葉 → 帝京第三高校 → 福岡ソフトバンクホークス",
    position: "内野手",
    height: 186,
    weight: 88,
    throwbat: "右投右打",
    draftYear: 2015,
    draftRank: "4位",
    source: "https://npb.jp/bis/players/71275132.html"
  },
  {
    id: 13,
    name: "田上 健一",
    status: "元プロ野球選手",
    team: "横浜青葉",
    currentTeam: "横浜DeNAベイスターズ（球団スタッフ）",
    pastTeam: "横浜青葉 → 創価高校 → 創価大学 → 阪神タイガース",
    position: "外野手",
    height: 181,
    weight: 73,
    throwbat: "右投左打",
    draftYear: 2009,
    draftRank: "育成2位",
    source: "https://npb.jp/bis/players/51955131.html"
  },
  {
    id: 14,
    name: "佐々木 明都",
    status: "プロ野球選手",
    team: "横浜青葉",
    currentTeam: "福島レッドホープス（独立リーグ・2027年～）",
    pastTeam: "横浜青葉 → 学法福島高校 → 福岡ソフトバンクホークス",
    position: "投手",
    height: 182,
    weight: 82,
    throwbat: "右投右打",
    draftYear: 2022,
    draftRank: "育成6位",
    source: "https://npb.jp/bis/players/11915157.html"
  },

  // 千葉工業大学
  {
    id: 15,
    name: "西澤 洋介",
    status: "元プロ野球選手",
    team: "千葉工業大学",
    currentTeam: "現役引退（現在の所属未確認）",
    pastTeam: "前橋育英高校 → 千葉工業大学 → 横浜ベイスターズ",
    position: "投手",
    height: 188,
    weight: 85,
    throwbat: "右投右打",
    draftYear: 1993,
    draftRank: "5位",
    source: "https://npb.jp/bis/players/31933889.html"
  },
  {
    id: 16,
    name: "栗田 雄介",
    status: "元プロ野球選手",
    team: "千葉工業大学",
    currentTeam: "千葉ロッテマリーンズ（アカデミーコーチ）",
    pastTeam: "千葉工業高校 → 千葉工業大学 → 宮城建設 → 大阪近鉄バファローズ → オリックス・バファローズ → 興農ブルズ",
    position: "投手",
    height: 173,
    weight: 80,
    throwbat: "左投左打",
    draftYear: 2003,
    draftRank: "7巡目",
    source: "https://npb.jp/bis/players/71575119.html"
  }
];


// 所属チームの表示順
const teamOrder = [
  "葉桜",
  "横浜青葉",
  "横浜隼人高校",
  "千葉工業大学"
];

// 選手一覧表示
app.get("/players", (req, res) => {
  players.sort((a, b) => {
    return teamOrder.indexOf(a.team) - teamOrder.indexOf(b.team);
  });
  res.render('players', {data: players});
});

let nextPlayerId = players.length + 1;

// 選手新規登録画面
app.get("/players/create", (req, res) => {
  res.redirect("/public/players_new.html");
});

// 選手情報の入力チェック（新規登録・更新で共通）
function validPlayerInput(body) {
  if (typeof body.name !== "string" || body.name.trim() === "") {
    return false;
  }

  if (!isAllowed(["プロ野球選手", "元プロ野球選手", "プロ注目選手"], body.status)) {
    return false;
  }

  if (!isAllowed(["投手", "捕手", "内野手", "外野手"], body.position)) {
    return false;
  }

  if (typeof body.height !== "string" || typeof body.weight !== "string") {
    return false;
  }

  const height = Number(body.height);
  const weight = Number(body.weight);

  if (!Number.isFinite(height) || height <= 0 ||
      !Number.isFinite(weight) || weight <= 0) {
    return false;
  }

  // ドラフト年は空欄でもよい．入力する場合は正の整数とする．
  if (typeof body.draftYear !== "string") {
    return false;
  }

  if (body.draftYear.trim() !== "") {
    const year = Number(body.draftYear);
    if (!Number.isInteger(year) || year <= 0) {
      return false;
    }
  }

  return true;
}

// 選手新規登録処理
app.post("/players", (req, res) => {
  if (!validPlayerInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。区分・ポジションを選択し、身長・体重は正の数、ドラフト年は空欄または正の整数で入力してください。");
  }

  let draftYear = null;
  if (req.body.draftYear.trim() !== "") {
    draftYear = Number(req.body.draftYear);
  }

  players.push({
    id: nextPlayerId,
    name: req.body.name,
    status: req.body.status,
    team: req.body.team,
    currentTeam: req.body.currentTeam,
    pastTeam: req.body.pastTeam,
    position: req.body.position,
    height: Number(req.body.height),
    weight: Number(req.body.weight),
    throwbat: req.body.throwbat,
    draftYear: draftYear,
    draftRank: req.body.draftRank,
    source: req.body.source
  });
  nextPlayerId += 1;
  res.redirect("/players");
});

// 選手詳細表示
app.get("/players/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(players, number);

  if (index === -1) {
    return res.status(404).send("選手が見つかりません");
  }

  const detail = players[index];

  res.render("players_detail", {id: number, data: detail});
});

// 選手編集画面
app.get("/players/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(players, number);

  if (index === -1) {
    return res.status(404).send("選手が見つかりません");
  }

  const detail = players[index];

  res.render("players_edit", {id: number, data: detail});
});

// 選手更新処理
app.post("/players/update/:number", (req, res) => {
  const number = findDataIndex(players, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("選手が見つかりません");
  }

  if (!validPlayerInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。区分・ポジションを選択し、身長・体重は正の数、ドラフト年は空欄または正の整数で入力してください。");
  }

  players[number].name = req.body.name;
  players[number].status = req.body.status;
  players[number].team = req.body.team;
  players[number].currentTeam = req.body.currentTeam;
  players[number].pastTeam = req.body.pastTeam;
  players[number].position = req.body.position;
  players[number].height = Number(req.body.height);
  players[number].weight = Number(req.body.weight);
  players[number].throwbat = req.body.throwbat;
  players[number].draftYear = null;
  if (req.body.draftYear.trim() !== "") {
    players[number].draftYear = Number(req.body.draftYear);
  }
  players[number].draftRank = req.body.draftRank;
  players[number].source = req.body.source;
  res.redirect("/players");
});

// 選手削除処理
app.get("/players/delete/:number", (req, res) => {
  const number = findDataIndex(players, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("選手が見つかりません");
  }

  players.splice(number, 1);
  res.redirect("/players");
});

// 1990年代スポーツカー一覧システム

let cars = [
  // 日産
  {
    id: 1,
    name: "スカイライン",
    maker: "日産",
    model: "BNR32",
    grade: "GT-R",
    year: 1989,
    displacement: 2568,
    power: 280,
    weight: 1430,
    engine: "RB26DETT",
    drive: "4WD",
    transmission: "5速MT",
    description: "直列6気筒ツインターボエンジンと電子制御4WDシステムのATTESA E-TSを搭載する。",
    history: "1989年に16年ぶりにGT-Rが復活した。全日本ツーリングカー選手権では29戦29勝を記録した。",
    source: "https://www.nissan.co.jp/HERITAGE/DETAIL/210.html\nhttps://gazoo.com/catalog/maker/NISSAN/SKYLINE/198905/1501472/"
  },
  {
    id: 2,
    name: "スカイライン",
    maker: "日産",
    model: "BNR34",
    grade: "GT-R",
    year: 1999,
    displacement: 2568,
    power: 280,
    weight: 1540,
    engine: "RB26DETT",
    drive: "4WD",
    transmission: "6速MT",
    description: "RB26DETTエンジンを搭載し、6速MTと電子制御4WDを採用した高性能スポーツカー。",
    history: "1999年に登場したスカイラインGT-R。スカイラインの名称を持つ最後のGT-Rとなった。",
    source: "https://www.nissan.co.jp/HERITAGE/DETAIL/306.html\nhttps://gazoo.com/catalog/maker/NISSAN/SKYLINE/199805/1501420/"
  },
  {
    id: 3,
    name: "シルビア",
    maker: "日産",
    model: "S13",
    grade: "K's",
    year: 1988,
    displacement: 1809,
    power: 175,
    weight: 1120,
    engine: "CA18DET",
    drive: "FR",
    transmission: "5速MT",
    description: "軽量なFRクーペで、K'sには1.8Lターボエンジンが搭載されている。",
    history: "1988年に5代目シルビアとして登場した。美しいデザインが評価され、日本カー・オブ・ザ・イヤーを受賞した。",
    source: "https://www.nissan.co.jp/HERITAGE/DETAIL/275.html\nhttps://gazoo.com/catalog/maker/NISSAN/SILVIA/198805/1502085/"
  },
  {
    id: 4,
    name: "180SX",
    maker: "日産",
    model: "RS13",
    grade: "TYPE II",
    year: 1989,
    displacement: 1809,
    power: 175,
    weight: 1170,
    engine: "CA18DET",
    drive: "FR",
    transmission: "5速MT",
    description: "リトラクタブルヘッドライトとハッチバック形状が特徴のFRスポーツカー。",
    history: "1989年に日本で発売された。S13型シルビアと車体の基本構造を共有している。",
    source: "https://www.nissan.co.jp/HERITAGE/DETAIL/323.html\nhttps://gazoo.com/catalog/maker/NISSAN/180SX/198903/1500400/"
  },

  // トヨタ
  {
    id: 5,
    name: "スープラ",
    maker: "トヨタ",
    model: "JZA80",
    grade: "RZ",
    year: 1993,
    displacement: 2997,
    power: 280,
    weight: 1490,
    engine: "2JZ-GTE",
    drive: "FR",
    transmission: "6速MT",
    description: "3.0L直列6気筒ツインターボエンジンとゲトラグ製6速MTを搭載する。",
    history: "1993年に登場した国内2代目のスープラ。高い動力性能を備え、モータースポーツでも活躍した。",
    source: "https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006850/index.html\nhttps://gazoo.com/catalog/maker/TOYOTA/SUPRA/199305/1000910/"
  },
  {
    id: 6,
    name: "MR2",
    maker: "トヨタ",
    model: "SW20",
    grade: "G-Limited",
    year: 1989,
    displacement: 1998,
    power: 165,
    weight: 1180,
    engine: "3S-GE",
    drive: "MR",
    transmission: "5速MT",
    description: "エンジンを車体中央付近に配置した2人乗りのスポーツカー。自然吸気エンジンを搭載する。",
    history: "1989年に2代目MR2として登場した。初代から引き継いだミッドシップ構造によって運動性能を追求した。",
    source: "https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60000728/index.html\nhttps://gazoo.com/catalog/maker/TOYOTA/MR2/198910/1002255/"
  },

  // ホンダ
  {
    id: 7,
    name: "NSX",
    maker: "ホンダ",
    model: "NA1",
    grade: "標準モデル",
    year: 1990,
    displacement: 2977,
    power: 280,
    weight: 1350,
    engine: "C30A",
    drive: "MR",
    transmission: "5速MT",
    description: "V型6気筒VTECエンジンとオールアルミ製モノコックボディを採用する。",
    history: "1990年に登場したホンダのスーパースポーツカー。高い走行性能と日常での扱いやすさの両立を目指して開発された。",
    source: "https://www.honda.co.jp/sportscar/sportscar/nsx/\nhttps://www.honda.co.jp/factbook/auto/NSX/19900913/ns90-036.html"
  },
  {
    id: 8,
    name: "S2000",
    maker: "ホンダ",
    model: "AP1",
    grade: "標準モデル",
    year: 1999,
    displacement: 1997,
    power: 250,
    weight: 1240,
    engine: "F20C",
    drive: "FR",
    transmission: "6速MT",
    description: "高回転型の自然吸気VTECエンジンを搭載した2人乗りのオープンスポーツカー。",
    history: "ホンダの創立50周年を記念して開発され、1999年に発売された。",
    source: "https://www.honda.co.jp/sportscar/sportscar/s2000/\nhttps://www.honda.co.jp/factbook/auto/s2000/199904/050.html"
  },

  // マツダ
  {
    id: 9,
    name: "サバンナRX-7",
    maker: "マツダ",
    model: "FC3S",
    grade: "アンフィニ（∞）Ⅲ",
    year: 1989,
    displacement: 1308,
    power: 215,
    weight: 1230,
    engine: "13B",
    drive: "FR",
    transmission: "5速MT",
    description: "ロータリーターボエンジンを搭載した2人乗りの限定モデル。車両重量はカタログ上の参考値。",
    history: "2代目RX-7は1985年に登場した。1989年にはエンジン性能や足回りを強化したアンフィニⅢが600台限定で発売された。",
    source: "https://www.mazda.com/ja/about/history/greatcar/rx-7/02/\nhttps://web.motormagazine.co.jp/_ct/17287229\nhttps://www.carsensor.net/catalog/mazda/savanna_rx-7/F001/M002G009/"
  },
  {
    id: 10,
    name: "アンフィニRX-7",
    maker: "マツダ",
    model: "FD3S",
    grade: "Type R",
    year: 1991,
    displacement: 1308,
    power: 255,
    weight: 1260,
    engine: "13B-REW",
    drive: "FR",
    transmission: "5速MT",
    description: "シーケンシャルツインターボ付きロータリーエンジンと軽量な車体を特徴とする。",
    history: "1991年に3代目RX-7として登場した。軽量化と運動性能を重視したスポーツカーとして開発された。",
    source: "https://www.mazda.com/ja/about/history/greatcar/rx-7/03/\nhttps://gazoo.com/catalog/maker/MAZDA/EFINI_RX7/199112/2501590/"
  },

  // 三菱
  {
    id: 11,
    name: "ランサーエボリューション",
    maker: "三菱",
    model: "CP9A",
    grade: "GSRエボリューションVI",
    year: 1999,
    displacement: 1997,
    power: 280,
    weight: 1360,
    engine: "4G63",
    drive: "4WD",
    transmission: "5速MT",
    description: "2.0Lターボエンジンと4WDを備えた高性能スポーツセダン。大型のリアウイングが特徴。",
    history: "1999年に発売された。世界ラリー選手権での競技活動を背景に開発され、空力性能などが改良された。",
    source: "https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1999/\nhttps://www.nextage.jp/carcatalog/mitsubishi/lancer/gf-cp9a/4003219/"
  },

  // スバル
  {
    id: 12,
    name: "インプレッサ",
    maker: "スバル",
    model: "GC8",
    grade: "WRX STI Version V",
    year: 1998,
    displacement: 1994,
    power: 280,
    weight: 1270,
    engine: "EJ20",
    drive: "4WD",
    transmission: "5速MT",
    description: "水平対向4気筒ターボエンジンと4WDを搭載した4ドアの高性能モデル。",
    history: "1998年にVersion Vが発売された。スバルが1995年から1997年までWRCで3年連続メーカータイトルを獲得した経験が開発に生かされている。",
    source: "https://www.subaru.co.jp/news/archives/98_7_9/09_03.html\nhttps://gazoo.com/catalog/maker/SUBARU/IMPREZA/199211/4501145/"
  }
];
// メーカー一覧表示
app.get("/cars", (req, res) => {
  let makers = [];

  for(let i = 0; i < cars.length; i++) {
    let index = -1;
    for (let j = 0; j < makers.length; j++) {
      if (makers[j].name === cars[i].maker) {
        index = j;
      }
    }

    if (index !== -1) {
      makers[index].count += 1;
    } else {
      makers.push({
        name: cars[i].maker,
        count: 1
      });
    }
  }

  res.render("cars", {data: makers});
});
// メーカー別車両一覧表示
app.get("/cars/maker/:maker", (req, res) => {
  const maker = req.params.maker;

  let list = [];
  for (let i = 0; i < cars.length; i++) {
    if (cars[i].maker === maker) {
      list.push(cars[i]);
    }
  }

  res.render("cars_list", {maker: maker, data: list});
});
let nextCarId = cars.length + 1;

// 車両新規登録画面
app.get("/cars/create", (req, res) => {
  res.redirect("/public/cars_new.html");
});

// 車両情報の入力チェック（新規登録・更新で共通）
function validCarInput(body) {
  if (typeof body.name !== "string" || body.name.trim() === "") {
    return false;
  }

  if (!isAllowed(["日産", "トヨタ", "ホンダ", "マツダ", "三菱", "スバル"], body.maker)) {
    return false;
  }

  if (!isAllowed(["FR", "4WD", "MR", "FF", "RR"], body.drive)) {
    return false;
  }

  if (typeof body.year !== "string" ||
      typeof body.displacement !== "string" ||
      typeof body.power !== "string" ||
      typeof body.weight !== "string") {
    return false;
  }

  const year = Number(body.year);
  const displacement = Number(body.displacement);
  const power = Number(body.power);
  const weight = Number(body.weight);

  if (!Number.isInteger(year) || year < 1980 || year > 1999) {
    return false;
  }

  if (!Number.isInteger(displacement) || displacement <= 0 ||
      !Number.isInteger(power) || power <= 0 ||
      !Number.isInteger(weight) || weight <= 0) {
    return false;
  }

  return true;
}

// 車両新規登録処理
app.post("/cars", (req, res) => {
  if (!validCarInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。メーカー・駆動方式を選択し、発売年は1980～1999年、排気量・最高出力・車両重量は正の整数で入力してください。");
  }

  cars.push({
    id: nextCarId,
    name: req.body.name,
    maker: req.body.maker,
    model: req.body.model,
    grade: req.body.grade,
    year: Number(req.body.year),
    displacement: Number(req.body.displacement),
    power: Number(req.body.power),
    weight: Number(req.body.weight),
    engine: req.body.engine,
    drive: req.body.drive,
    transmission: req.body.transmission,
    description: req.body.description,
    history: req.body.history,
    source: req.body.source
  });

  nextCarId += 1;
  res.redirect("/cars");
});
// 車両詳細表示
app.get("/cars/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(cars, number);

  if (index === -1) {
    return res.status(404).send("車両が見つかりません");
  }

  const detail = cars[index];

  res.render("cars_detail", {id: number, data: detail});
});
// 車両編集画面
app.get("/cars/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(cars, number);

  if (index === -1) {
    return res.status(404).send("車両が見つかりません");
  }

  const detail = cars[index];

  res.render("cars_edit", {id: number, data: detail});
});

// 車両更新処理
app.post("/cars/update/:number", (req, res) => {
  const number = findDataIndex(cars, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("車両が見つかりません");
  }

  if (!validCarInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。メーカー・駆動方式を選択し、発売年は1980～1999年、排気量・最高出力・車両重量は正の整数で入力してください。");
  }

  cars[number].name = req.body.name;
  cars[number].maker = req.body.maker;
  cars[number].model = req.body.model;
  cars[number].grade = req.body.grade;
  cars[number].year = Number(req.body.year);
  cars[number].displacement = Number(req.body.displacement);
  cars[number].power = Number(req.body.power);
  cars[number].weight = Number(req.body.weight);
  cars[number].engine = req.body.engine;
  cars[number].drive = req.body.drive;
  cars[number].transmission = req.body.transmission;
  cars[number].description = req.body.description;
  cars[number].history = req.body.history;
  cars[number].source = req.body.source;

  res.redirect("/cars");
});
// 車両削除処理
app.get("/cars/delete/:number", (req, res) => {
  const number = findDataIndex(cars, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("車両が見つかりません");
  }

  cars.splice(number, 1);
  res.redirect("/cars");
});
// 千葉工業大学硬式野球部1年生紹介システム

let members = [
  {
    id: 1,
    name: "髙松唯人",
    uniform: "17",
    position: "投手",
    throwbat: "右投右打",
    height: 175,
    weight: 80,
    highschool: "横浜隼人高等学校",
    department: "情報工学科",
    goal: "150km出す"
  },
  {
    id: 2,
    name: "坂田純",
    uniform: "21",
    position: "投手",
    throwbat: "左投左打",
    height: 173,
    weight: 95,
    highschool: "船橋芝山高校",
    department: "経営デザイン科学科",
    goal: "一部昇格"
  },
  {
    id: 3,
    name: "山本正人",
    uniform: "9",
    position: "外野手",
    throwbat: "右投右打",
    height: 182,
    weight: 88,
    highschool: "二松学舎大付属",
    department: "経営デザイン学科",
    goal: "6期連続ベストナイン"
  },
  {
    id: 4,
    name: "橋口輝也",
    uniform: "53",
    position: "内野手",
    throwbat: "右投右打",
    height: 167.9,
    weight: 69,
    highschool: "千葉商業高校",
    department: "経営デザイン科学科",
    goal: "ホームラン打ちたいです"
  },
  {
    id: 5,
    name: "原田豪",
    uniform: "22",
    position: "内野手",
    throwbat: "右投右打",
    height: 174,
    weight: 73,
    highschool: "青藍泰斗",
    department: "経営デザイン",
    goal: "キャプテン"
  },
  {
    id: 6,
    name: "三井津 希偉",
    uniform: "5",
    position: "捕手",
    throwbat: "右投右打",
    height: 173,
    weight: 75,
    highschool: "横浜隼人高等学校",
    department: "経営デザイン科学科",
    goal: "ベストナインとその他の賞を獲る"
  },
  {
    id: 7,
    name: "大久保恒星",
    uniform: "14",
    position: "投手",
    throwbat: "右投右打",
    height: 170,
    weight: 70,
    highschool: "八戸学院光星高校",
    department: "電気電子工学科",
    goal: "140キロ投げる"
  },
  {
    id: 8,
    name: "吉田英十",
    uniform: "19",
    position: "外野手",
    throwbat: "右投右打",
    height: 175,
    weight: 85,
    highschool: "武南高校",
    department: "都市環境工学科",
    goal: "確信歩きすること"
  },
  {
    id: 9,
    name: "小林佳翔",
    uniform: "12",
    position: "投手",
    throwbat: "右投右打",
    height: 186,
    weight: 82,
    highschool: "西武台千葉",
    department: "経営デザイン科",
    goal: ""
  }
];

let nextMemberId = members.length + 1;

// 部員一覧表示（背番号順）
app.get("/members", (req, res) => {
  members.sort((a, b) => {
    return Number(a.uniform) - Number(b.uniform);
  });

  res.render("members", {data: members});
});

// 部員新規登録画面
app.get("/members/create", (req, res) => {
  res.redirect("/public/members_new.html");
});

// 部員情報の入力チェック（新規登録・更新で共通）
function validMemberInput(body) {
  if (typeof body.name !== "string" || body.name.trim() === "") {
    return false;
  }

  // 0と00を区別できるよう，背番号は文字列として扱う．
  if (typeof body.uniform !== "string" || body.uniform === "") {
    return false;
  }

  // 背番号の文字を1文字ずつ確認する．
  for (let i = 0; i < body.uniform.length; i++) {
    if (body.uniform[i] < "0" || body.uniform[i] > "9") {
      return false;
    }
  }

  // 正確に扱えないほど大きな整数を登録しない．
  if (!Number.isSafeInteger(Number(body.uniform))) {
    return false;
  }

  // ポジションは1つ以上選択する．複数選択にも対応する．
  let positions = [];
  if (Array.isArray(body.position)) {
    positions = body.position;
  } else {
    positions.push(body.position);
  }

  if (positions.length === 0) {
    return false;
  }

  for (let i = 0; i < positions.length; i++) {
    if (!isAllowed(["投手", "捕手", "内野手", "外野手"], positions[i])) {
      return false;
    }
  }

  if (!isAllowed(["右投右打", "右投左打", "左投右打", "左投左打", "右投両打", "左投両打"], body.throwbat)) {
    return false;
  }

  if (typeof body.height !== "string" || typeof body.weight !== "string") {
    return false;
  }

  const height = Number(body.height);
  const weight = Number(body.weight);

  if (!Number.isFinite(height) || height <= 0 ||
      !Number.isFinite(weight) || weight <= 0) {
    return false;
  }

  if (typeof body.highschool !== "string" || body.highschool.trim() === "" ||
      typeof body.department !== "string" || body.department.trim() === "") {
    return false;
  }

  return true;
}

// 部員新規登録処理
app.post("/members", (req, res) => {
  if (!validMemberInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。背番号は数字のみ、ポジションは1つ以上、身長・体重は正の数で入力してください。");
  }

  for (let i = 0; i < members.length; i++) {
    if (members[i].uniform === req.body.uniform) {
      return res.status(400).send("同じ背番号が登録されています。");
    }
  }

  let position = req.body.position;
  if (Array.isArray(position)) {
    position = position.join("・");
  }

  members.push({
    id: nextMemberId,
    name: req.body.name,
    uniform: req.body.uniform,
    position: position,
    throwbat: req.body.throwbat,
    height: Number(req.body.height),
    weight: Number(req.body.weight),
    highschool: req.body.highschool,
    department: req.body.department,
    goal: req.body.goal || ""
  });

  nextMemberId += 1;
  res.redirect("/members");
});

// 部員詳細表示
app.get("/members/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(members, number);

  if (index === -1) {
    return res.status(404).send("部員が見つかりません");
  }

  const detail = members[index];

  res.render("members_detail", {id: number, data: detail});
});

// 部員編集画面
app.get("/members/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const index = findDataIndex(members, number);

  if (index === -1) {
    return res.status(404).send("部員が見つかりません");
  }

  const detail = members[index];

  res.render("members_edit", {id: number, data: detail});
});

// 部員更新処理
app.post("/members/update/:number", (req, res) => {
  const number = findDataIndex(members, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("部員が見つかりません");
  }

  if (!validMemberInput(req.body)) {
    return res.status(400).send("入力内容を確認してください。背番号は数字のみ、ポジションは1つ以上、身長・体重は正の数で入力してください。");
  }

  for (let i = 0; i < members.length; i++) {
    if (members[i].id !== members[number].id &&
        members[i].uniform === req.body.uniform) {
      return res.status(400).send("同じ背番号が登録されています。");
    }
  }

  members[number].name = req.body.name;
  members[number].uniform = req.body.uniform;
  members[number].position = req.body.position;
  if (Array.isArray(req.body.position)) {
    members[number].position = req.body.position.join("・");
  }
  members[number].throwbat = req.body.throwbat;
  members[number].height = Number(req.body.height);
  members[number].weight = Number(req.body.weight);
  members[number].highschool = req.body.highschool;
  members[number].department = req.body.department;
  members[number].goal = req.body.goal || "";

  res.redirect("/members");
});

// 部員削除処理
app.get("/members/delete/:number", (req, res) => {
  const number = findDataIndex(members, Number(req.params.number));

  if (number === -1) {
    return res.status(404).send("部員が見つかりません");
  }

  members.splice(number, 1);
  res.redirect("/members");
});

// サーバー起動
app.listen(8080, () => console.log("Example app listening on port 8080!"));
