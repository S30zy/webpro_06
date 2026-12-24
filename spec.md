

# 開発者向け仕様書

## 歴代所属チームのプロ・注目選手紹介システム

### 概要

本システムは，自分がこれまで所属してきた野球チームの先輩を紹介するシステムである．プロ野球選手になった先輩や，現在プロから注目されている先輩を対象とし，選手の基本情報や野球経歴，ドラフト情報などを紹介する．また，自分と共通する所属チームを表示することで，どのチームの先輩であるかを確認できる．

本システムでは，選手情報の一覧表示，詳細表示，新規登録，編集，削除を行うことができる．

### データ構造

選手情報は配列を用いて管理する．各選手のデータ構造を以下に示す．

変数名 | 内容 | データ型
-|-|-
id | 管理番号 | Number
name | 選手名 | String
status | 選手の区分 | String
team | 自分と共通する所属チーム | String
currentTeam | 現在の所属チーム | String
pastTeam | 過去の所属チーム | String
position | ポジション | String
height | 身長（cm） | Number
weight | 体重（kg） | Number
throwbat | 投打 | String
draftYear | ドラフト指名年・予定年 | Number
draftRank | ドラフト指名順位・評価ランク | String
source | 選手情報の参照元URL | String

各データの取り扱いを以下に示す．

項目名 | 取り扱い
-|-
id | 管理番号を自動で割り当てる
status | プロ野球選手とプロ注目選手を区別する
team | 自分と共通する所属チーム名を入力する
pastTeam | 過去に所属していたチームを記録する
draftYear | プロ野球選手の場合はドラフト指名年，プロ注目選手の場合はドラフト予定年を入力する
draftRank | プロ野球選手の場合はドラフト指名順位，プロ注目選手の場合は情報源に掲載されている評価ランクを入力する
source | 選手情報を参照したWebサイトのURLを記録する

### 選手情報の出典

本システムで使用する選手の基本情報，野球経歴，
ドラフト情報及び評価ランクは，主に以下のWebサイトを参考にする．

- [ドラフト会議ホームページ](https://player.draft-kaigi.jp/)

プロ注目選手の評価ランクは，参照元のWebサイトに
掲載されている評価を使用する．
また，選手の詳細画面には情報の参照元を表示する．

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 選手名をクリック
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 登録
    更新処理 --> 一覧表示
    一覧表示 --> 追加画面: 新規登録
    追加画面 --> 登録処理: 登録
    登録処理 --> 一覧表示
    詳細表示 --> 削除処理: 削除
    削除処理 --> 一覧表示
    詳細表示 --> 一覧表示: 一覧に戻る
```

### HTTPメソッドとリソース名一覧

本システムでは，GETとPOSTを使用したREST APIもどきによって選手情報の操作を行う．

HTTPメソッド | リソース名 | 機能 | 処理後の表示
-|-|-|-
GET | /players | 一覧表示 | 選手一覧
GET | /players/create | 新規登録画面 | 選手情報の入力画面
POST | /players | 新規登録処理 | 選手一覧
GET | /players/:number | 詳細表示 | 選手の詳細情報
GET | /players/edit/:number | 編集画面 | 選手情報の編集画面
POST | /players/update/:number | 更新処理 | 選手一覧
GET | /players/delete/:number | 削除処理 | 選手一覧

なお，numberは配列内における選手情報の位置を表す．

### リソース名ごとの機能の詳細

#### 一覧表示

- HTTPメソッド：GET
- リソース名：/players
- パラメータ：なし
- 処理内容：配列に登録されている選手情報を取得する．
- 処理結果：選手の一覧を表示する．

#### 詳細表示

- HTTPメソッド：GET
- リソース名：/players/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を配列から取得する．
- 処理結果：選手の基本情報，所属チーム，ドラフト情報及び情報の参照元を表示する．

#### 新規登録画面

- HTTPメソッド：GET
- リソース名：/players/create
- パラメータ：なし
- 処理内容：選手情報を入力するためのHTMLファイルに遷移する．
- 処理結果：新規登録画面を表示する．

#### 新規登録処理

- HTTPメソッド：POST
- リソース名：/players
- パラメータ：name，status，team，currentTeam，pastTeam，position，height，weight，throwbat，draftYear，draftRank，source
- 処理内容：入力された選手情報を取得し，管理番号を割り当てて配列に追加する．
- 処理結果：選手一覧に戻る．

#### 編集画面

- HTTPメソッド：GET
- リソース名：/players/edit/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を取得し，登録済みの情報を入力欄に設定する．
- 処理結果：選手情報の編集画面を表示する．

#### 更新処理

- HTTPメソッド：POST
- リソース名：/players/update/:number
- パラメータ：number，name，status，team，currentTeam，pastTeam，position，height，weight，throwbat，draftYear，draftRank，source
- 処理内容：入力された選手情報を取得し，numberに対応する選手情報を更新する．
- 処理結果：選手一覧に戻る．

#### 削除処理

- HTTPメソッド：GET
- リソース名：/players/delete/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を配列から削除する．
- 処理結果：選手一覧に戻る．


## 1990年代スポーツカー一覧システム

### 概要

本システムは，1990年代に販売されていた日本のスポーツカーを紹介するシステムである．車種名やメーカー，エンジン性能，駆動方式などの基本情報に加え，各車両の特徴や歴史を紹介する．

最初にメーカー一覧を表示し，メーカー名を選択することで，該当するメーカーの車両一覧を表示する．さらに，車種名を選択することで，車両の詳細情報を確認できる．車両情報は写真を使用せず，文章及び表を用いて表示する．

本システムでは，メーカー一覧表示，メーカー別車両一覧表示，詳細表示，新規登録，編集，削除を行うことができる．

### データ構造

車両情報は配列を用いて管理する．各車両のデータ構造を以下に示す．

変数名 | 内容 | データ型
-|-|-
id | 管理番号 | Number
name | 車種名 | String
maker | メーカー | String
model | 車両型式 | String
grade | グレード | String
year | 発売年 | Number
displacement | 排気量（cc） | Number
power | 最高出力（PS） | Number
weight | 車両重量（kg） | Number
engine | エンジン型式 | String
drive | 駆動方式 | String
transmission | トランスミッション | String
description | 車両の特徴 | String
history | 車両の歴史 | String
source | 車両情報の参照元URL | String

各データの取り扱いを以下に示す．

項目名 | 取り扱い
-|-
id | 管理番号を重複しないように自動で割り当てる
name | 車種名を入力する
maker | メーカー名を入力し，メーカー別表示に使用する
model | 車両型式を入力する
grade | 車両のグレードを入力する
year | 対象となる型式及びグレードの発売年を入力する
displacement | 排気量をcc単位で入力する
power | 最高出力をPS単位で入力する
weight | 車両重量をkg単位で入力する
engine | 搭載されているエンジンの型式を入力する
drive | FR，4WD，MRなどの駆動方式を入力する
transmission | 5速MT，6速MTなどのトランスミッションを入力する
description | 車両の性能や構造などの特徴を記録する
history | 車両の開発背景や発売当時の出来事，モータースポーツでの活躍などを簡潔に記録する
source | 車両情報を参照したWebサイトのURLを記録する．複数ある場合は改行で区切る

### 掲載対象車両

本システムでは，初期データとして国内自動車メーカー6社の合計12台の車両情報を登録する．

掲載する車両は，原則として各グレードの発売当初のMT車を対象とする．

メーカー | 車種名 | 車両型式 | グレード | 発売年
-|-|-|-|-
日産 | スカイライン | BNR32 | GT-R | 1989
日産 | スカイライン | BNR34 | GT-R | 1999
日産 | シルビア | S13 | K's | 1988
日産 | 180SX | RS13 | TYPE II | 1989
トヨタ | スープラ | JZA80 | RZ | 1993
トヨタ | MR2 | SW20 | G-Limited | 1989
ホンダ | NSX | NA1 | 標準モデル | 1990
ホンダ | S2000 | AP1 | 標準モデル | 1999
マツダ | サバンナRX-7 | FC3S | アンフィニ（∞）Ⅲ | 1989
マツダ | アンフィニRX-7 | FD3S | Type R | 1991
三菱 | ランサーエボリューション | CP9A | GSRエボリューションVI | 1999
スバル | インプレッサ | GC8 | WRX STI Version V | 1998

なお，1980年代に発売された車両についても，1990年代に販売されていた車両は掲載対象とする．

### 車両情報の出典

本システムで使用する車両の基本情報，性能，特徴及び歴史は，自動車メーカーの公式Webサイトや自動車専門の情報サイトを参考にする．

車両の歴史及び開発背景については，自動車メーカーの公式Webサイトを主な情報源とする．

車両の性能及び詳細なスペックについては，メーカーの公式資料やGAZOO，カーセンサーなどの車両カタログを参考にする．

同一車種であっても年式やグレードによって性能が異なるため，掲載対象の車両に対応する情報を使用する．

#### 共通資料

- [GAZOO 1990年代のクルマ](https://gazoo.com/catalog/age/1990/)

#### 日産

スカイライン GT-R（BNR32）

- [日産公式 ヘリテージコレクション](https://www.nissan.co.jp/HERITAGE/DETAIL/210.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/NISSAN/SKYLINE/198905/1501472/)

スカイライン GT-R（BNR34）

- [日産公式 R34 GT-Rの歴史](https://www.nissan.co.jp/HERITAGE/DETAIL/306.html)
- [GAZOO 1999年1月発売 GT-R](https://gazoo.com/catalog/maker/NISSAN/SKYLINE/199805/1501420/)

シルビア K's（S13）

- [日産公式 ヘリテージコレクション](https://www.nissan.co.jp/HERITAGE/DETAIL/275.html)

180SX TYPE II（RS13）

- [日産公式 ヘリテージコレクション](https://www.nissan.co.jp/HERITAGE/DETAIL/323.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/NISSAN/180SX/198903/1500400/)

#### トヨタ

スープラ RZ（JZA80）

- [トヨタ自動車75年史](https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006850/index.html)
- [GAZOO 車両諸元（6速MT）](https://gazoo.com/catalog/maker/TOYOTA/SUPRA/199305/1000910/)

MR2 G-Limited（SW20）

- [トヨタ自動車75年史](https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60000728/index.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/TOYOTA/MR2/198910/1002255/)

#### ホンダ

NSX（NA1）

- [Honda公式 歴代モデル紹介](https://www.honda.co.jp/sportscar/sportscar/nsx/)
- [Honda公式 1990年発売時の資料](https://global.honda/jp/news/1990/4900913.html)

S2000（AP1）

- [Honda公式 歴代モデル紹介](https://www.honda.co.jp/sportscar/sportscar/s2000/)
- [Honda公式 1999年モデル主要諸元](https://www.honda.co.jp/factbook/auto/s2000/199904/050.html)

#### マツダ

サバンナRX-7 アンフィニⅢ（FC3S）

- [マツダ公式 RX-7 FC型の歴史](https://www.mazda.com/ja/about/history/greatcar/rx-7/02/)
- [Webモーターマガジン アンフィニの歴史](https://web.motormagazine.co.jp/_ct/17287229)
- [カーセンサー 車両諸元（参考資料）](https://www.carsensor.net/catalog/mazda/savanna_rx-7/F001/M002G009/)

アンフィニRX-7 Type R（FD3S）

- [マツダ公式 RX-7 FD型の歴史](https://www.mazda.com/ja/about/history/greatcar/rx-7/03/)
- [GAZOO 1991年12月発売 Type R](https://gazoo.com/catalog/maker/MAZDA/EFINI_RX7/199112/2501590/)

#### 三菱

ランサー GSR エボリューションVI（CP9A）

- [三菱自動車公式 WRCの歴史](https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1999/)
- [ネクステージ 車両諸元](https://www.nextage.jp/carcatalog/mitsubishi/lancer/gf-cp9a/4003219/)

#### スバル

インプレッサ WRX STI Version V（GC8）

- [SUBARU公式 車両カタログ](https://ucar.subaru.jp/php/catalog/grade.php?cat_id=4501145)
- [グーネット 車両諸元](https://www.goo-net.com/catalog/SUBARU/IMPREZA/4501145/)

また，車両の詳細画面には情報の参照元をリンクとして表示する．

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> メーカー一覧
    メーカー一覧 --> 車両一覧: メーカー名をクリック
    車両一覧 --> メーカー一覧: 戻る
    車両一覧 --> 詳細表示: 車種名をクリック
    詳細表示 --> 車両一覧: 一覧に戻る
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 登録
    更新処理 --> メーカー一覧
    メーカー一覧 --> 追加画面: 新規登録
    追加画面 --> 登録処理: 登録
    登録処理 --> メーカー一覧
    詳細表示 --> 削除処理: 削除
    削除処理 --> メーカー一覧
```

### HTTPメソッドとリソース名一覧

本システムでは，GETとPOSTを使用したREST APIもどきによって車両情報の操作を行う．

HTTPメソッド | リソース名 | 機能 | 処理後の表示
-|-|-|-
GET | /cars | メーカー一覧表示 | メーカー一覧
GET | /cars/maker/:maker | メーカー別車両一覧表示 | 選択されたメーカーの車両一覧
GET | /cars/create | 新規登録画面 | 車両情報の入力画面
POST | /cars | 新規登録処理 | メーカー一覧
GET | /cars/:number | 詳細表示 | 車両の詳細情報
GET | /cars/edit/:number | 編集画面 | 車両情報の編集画面
POST | /cars/update/:number | 更新処理 | メーカー一覧
GET | /cars/delete/:number | 削除処理 | メーカー一覧

なお，makerは選択されたメーカー名を表し，numberは元の配列内における車両情報の位置を表す．

### リソース名ごとの機能の詳細

#### メーカー一覧表示

- HTTPメソッド：GET
- リソース名：/cars
- パラメータ：なし
- 処理内容：配列に登録されている車両情報からメーカー名を重複しないように取得し，各メーカーの登録車両数を算出する．
- 処理結果：メーカー名及び登録車両数を表示する．

#### メーカー別車両一覧表示

- HTTPメソッド：GET
- リソース名：/cars/maker/:maker
- パラメータ：maker
- 処理内容：選択されたメーカーと一致する車両情報を配列から取得する．詳細表示に使用するため，元の配列内の番号も保持する．
- 処理結果：該当するメーカーの車種名，車両型式及びグレードを一覧表示する．

#### 詳細表示

- HTTPメソッド：GET
- リソース名：/cars/:number
- パラメータ：number
- 処理内容：numberに対応する車両情報を元の配列から取得する．
- 処理結果：車両の基本情報，性能，特徴，歴史及び情報の参照元を表示する．また，該当するメーカーの車両一覧に戻るためのリンクを表示する．

#### 新規登録画面

- HTTPメソッド：GET
- リソース名：/cars/create
- パラメータ：なし
- 処理内容：車両情報を入力するためのHTMLファイルに遷移する．
- 処理結果：新規登録画面を表示する．

#### 新規登録処理

- HTTPメソッド：POST
- リソース名：/cars
- パラメータ：name，maker，model，grade，year，displacement，power，weight，engine，drive，transmission，description，history，source
- 処理内容：入力された車両情報を取得し，管理番号を割り当てて配列に追加する．
- 処理結果：メーカー一覧に戻る．

#### 編集画面

- HTTPメソッド：GET
- リソース名：/cars/edit/:number
- パラメータ：number
- 処理内容：numberに対応する車両情報を取得し，登録済みの情報を入力欄に設定する．
- 処理結果：車両情報の編集画面を表示する．

#### 更新処理

- HTTPメソッド：POST
- リソース名：/cars/update/:number
- パラメータ：number，name，maker，model，grade，year，displacement，power，weight，engine，drive，transmission，description，history，source
- 処理内容：入力された車両情報を取得し，numberに対応する車両情報を更新する．なお，管理番号は変更しない．
- 処理結果：メーカー一覧に戻る．

#### 削除処理

- HTTPメソッド：GET
- リソース名：/cars/delete/:number
- パラメータ：number
- 処理内容：numberに対応する車両情報を配列から削除する．
- 処理結果：メーカー一覧に戻る．

## 千葉工業大学硬式野球部1年生紹介システム

### 概要

本システムは，自分が所属する千葉工業大学硬式野球部の1年生を紹介するシステムである．選手の基本情報，ポジション，出身高校，学科及び大学野球での目標などを紹介する．

選手情報はGoogleフォームを用いて収集し，情報の利用及び公開に同意した選手の回答を使用する．

本システムでは，選手情報の一覧表示，詳細表示，新規登録，編集，削除を行うことができる．

### データ構造

選手情報は配列を用いて管理する．各選手のデータ構造を以下に示す．

変数名 | 内容 | データ型
-|-|-
id | 管理番号 | Number
name | 名前 | String
uniform | 背番号 | String
position | ポジション | String
throwbat | 投打 | String
height | 身長（cm） | Number
weight | 体重（kg） | Number
highschool | 出身高校 | String
department | 学科 | String
goal | 大学野球での目標 | String

各データの取り扱いを以下に示す．

項目名 | 取り扱い
-|-
id | 管理番号を自動で割り当てる
uniform | 背番号を文字列として記録する
position | 投手，捕手，内野手，外野手から選択する．複数選択した場合は区切り文字で連結し，1つの文字列として記録する
throwbat | 右投右打，右投左打，左投右打，左投左打，右投両打，左投両打から選択する
height | 身長をcm単位の数値として記録する
weight | 体重をkg単位の数値として記録する
goal | 任意項目とし，未回答の場合は空欄とする

### 選手情報の出典

本システムで使用する選手情報は，Googleフォーム「千葉工業大学硬式野球部1年生プロフィールアンケート」による質問への回答から取得する．

回答は任意とし，選手情報が授業課題に使用され，インターネット上で公開される可能性があることを説明した上で，回答を送信した選手の情報のみを使用する．

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 選手名をクリック
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 更新
    更新処理 --> 一覧表示
    一覧表示 --> 追加画面: 新規登録
    追加画面 --> 登録処理: 登録
    登録処理 --> 一覧表示
    詳細表示 --> 削除処理: 削除
    削除処理 --> 一覧表示
    詳細表示 --> 一覧表示: 一覧に戻る
```

### HTTPメソッドとリソース名一覧

本システムでは，GETとPOSTを使用したREST APIもどきによって選手情報の操作を行う．

HTTPメソッド | リソース名 | 機能 | 処理後の表示
-|-|-|-
GET | /members | 一覧表示 | 選手一覧
GET | /members/create | 新規登録画面 | 選手情報の入力画面
POST | /members | 新規登録処理 | 選手一覧
GET | /members/:number | 詳細表示 | 選手の詳細情報
GET | /members/edit/:number | 編集画面 | 選手情報の編集画面
POST | /members/update/:number | 更新処理 | 選手一覧
GET | /members/delete/:number | 削除処理 | 選手一覧

なお，numberは配列内における選手情報の位置を表す．

### リソース名ごとの機能の詳細

#### 一覧表示

- HTTPメソッド：GET
- リソース名：/members
- パラメータ：なし
- 処理内容：配列に登録されている選手情報を取得する．
- 処理結果：選手の一覧を表示する．

#### 詳細表示

- HTTPメソッド：GET
- リソース名：/members/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を配列から取得する．
- 処理結果：選手の詳細情報を表示する．

#### 新規登録画面

- HTTPメソッド：GET
- リソース名：/members/create
- パラメータ：なし
- 処理内容：選手情報を入力するためのHTMLファイルに遷移する．
- 処理結果：新規登録画面を表示する．

#### 新規登録処理

- HTTPメソッド：POST
- リソース名：/members
- パラメータ：name，uniform，position，throwbat，height，weight，highschool，department，goal
- 処理内容：入力された選手情報を取得し，管理番号を割り当てて配列に追加する．
- 処理結果：選手一覧に戻る．

#### 編集画面

- HTTPメソッド：GET
- リソース名：/members/edit/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を取得し，登録済みの情報を入力欄に設定する．
- 処理結果：選手情報の編集画面を表示する．

#### 更新処理

- HTTPメソッド：POST
- リソース名：/members/update/:number
- パラメータ：number，name，uniform，position，throwbat，height，weight，highschool，department，goal
- 処理内容：入力された選手情報を取得し，numberに対応する選手情報を更新する．管理番号は変更しない．
- 処理結果：選手一覧に戻る．

#### 削除処理

- HTTPメソッド：GET
- リソース名：/members/delete/:number
- パラメータ：number
- 処理内容：numberに対応する選手情報を配列から削除する．
- 処理結果：選手一覧に戻る．