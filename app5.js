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
  {
    id: 1,
    name: "テスト選手",
    status: "プロ注目選手",
    team: "所属チーム名",
    currentTeam: "現在の所属チーム名",
    pastTeam: "過去の所属チーム名",
    position: "投手",
    height: 180,
    weight: 80,
    throwbat: "右投右打",
    draftYear: 2027,
    draftRank: "A",
    source: ""
  }
];

// 選手一覧表示
app.get("/players", (req, res) => {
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
  const number = req.params.number;
  const detail = players[number];
  res.render("players_detail", {id: number, data: detail});
});

// 選手編集画面
app.get("/players/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = players[number];
  res.render("players_edit", {id: number, data: detail});
});

// 選手更新処理
app.post("/players/update/:number", (req, res) => {
  const number = req.params.number;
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
  const number = req.params.number;
  players.splice(number, 1);
  res.redirect("/players");
});


// サーバ起動
app.listen(8080, () => console.log("Example app listening on port 8080!"));