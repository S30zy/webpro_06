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

// 選手新規登録処理
app.post("/players", (req, res) => {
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
    draftYear: Number(req.body.draftYear),
    draftRank: req.body.draftRank,
    source: req.body.source
  });
  nextPlayerId += 1;
  res.redirect("/players");
});

// 選手詳細表示
app.get("/players/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = players.find(player => player.id === number);

  if (!detail) {
    return res.status(404).send("選手が見つかりません");
  }

  res.render("players_detail", {id: number, data: detail});
});

// 選手編集画面
app.get("/players/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = players.find(player => player.id === number);

  if (!detail) {
    return res.status(404).send("選手が見つかりません");
  }

  res.render("players_edit", {id: number, data: detail});
});

// 選手更新処理
app.post("/players/update/:number", (req, res) => {
  const number = players.findIndex(
    player => player.id === Number(req.params.number)
  );

  if (number === -1) {
    return res.status(404).send("選手が見つかりません");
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
  players[number].draftYear = Number(req.body.draftYear);
  players[number].draftRank = req.body.draftRank;
  players[number].source = req.body.source;
  res.redirect("/players");
});

// 選手削除処理
app.get("/players/delete/:number", (req, res) => {
  const number = players.findIndex(
    player => player.id === Number(req.params.number)
  );

  if (number === -1) {
    return res.status(404).send("選手が見つかりません");
  }

  players.splice(number, 1);
  res.redirect("/players");
});


// サーバ起動
app.listen(8080, () => console.log("Example app listening on port 8080!"));