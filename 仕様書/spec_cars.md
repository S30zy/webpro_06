# 開発者向け仕様書

## 1990年代スポーツカー一覧システム

### 概要

本システムは，1990年代に販売されていた日本のスポーツカーを紹介するシステムである．車種名やメーカー，エンジン性能，駆動方式などの基本情報に加え，各車両の特徴や歴史を紹介する．

最初にメーカー一覧を表示し，メーカー名を選択することで，該当するメーカーの車両一覧を表示する．さらに，車種名を選択することで，車両の詳細情報を確認できる．

車両情報は写真を使用せず，文章及び表を用いて表示する．

本システムでは，メーカー一覧表示，メーカー別車両一覧表示，詳細表示，新規登録，編集及び削除を行うことができる．

### 使用技術

- Node.js
- Express
- EJS
- HTML

各ページはサーバ側で生成し，ページ遷移を行う方式とする．SPAは使用しない．

### ファイル構成

ファイル名 | 役割
-|-
app5.js | 初期データ及び各種処理
views/cars.ejs | メーカー一覧画面
views/cars_list.ejs | メーカー別車両一覧画面
views/cars_detail.ejs | 車両詳細画面
views/cars_edit.ejs | 車両情報の編集画面
public/cars_new.html | 車両情報の新規登録画面

### データ構造

車両情報はcarsという配列を用いて管理する．各車両のデータ構造を以下に示す．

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

### データの取り扱い

項目名 | 取り扱い
-|-
id | 管理番号を自動で割り当て，車両の識別に使用する
name | 車種名を記録する
maker | 指定されたメーカーから選択し，メーカー別表示に使用する
model | 車両型式を記録する
grade | 車両のグレードを記録する
year | 対象となる型式及びグレードの発売年を記録する
displacement | 排気量をcc単位で記録する
power | 最高出力をPS単位で記録する
weight | 車両重量をkg単位で記録する
engine | 搭載されているエンジンの型式を記録する
drive | 指定された駆動方式から選択する
transmission | 5速MT，6速MTなどのトランスミッションを記録する
description | 車両の性能や構造などの特徴を記録する
history | 車両の開発背景や発売当時の出来事，モータースポーツでの活躍などを記録する
source | 車両情報を参照したWebサイトのURLを記録する．複数の場合は改行で区切る

車両情報は配列で管理しているため，サーバを再起動すると変更内容は初期状態に戻る．

### 入力条件

変数名 | 入力形式 | 必須・任意 | 入力条件
-|-|-|-
name | text | 必須 | 空欄及び空白のみの入力を認めない
maker | select | 必須 | 指定された6社から選択する
model | text | 任意 | 車両型式を入力する
grade | text | 任意 | グレードを入力する
year | number | 必須 | 1980～1999年の整数
displacement | number | 必須 | 正の整数
power | number | 必須 | 正の整数
weight | number | 必須 | 正の整数
engine | text | 任意 | エンジン型式を入力する
drive | select | 必須 | 指定された5種類から選択する
transmission | text | 任意 | トランスミッションを入力する
description | textarea | 任意 | 車両の特徴を入力する
history | textarea | 任意 | 車両の歴史を入力する
source | textarea | 任意 | 参照元URLを入力する．複数の場合は改行する

メーカーは以下の6社から選択する．

- 日産
- トヨタ
- ホンダ
- マツダ
- 三菱
- スバル

駆動方式は以下の5種類から選択する．

駆動方式 | 内容
-|-
FR | フロントエンジン・後輪駆動
4WD | 四輪駆動
MR | ミッドシップエンジン・後輪駆動
FF | フロントエンジン・前輪駆動
RR | リアエンジン・後輪駆動

新規登録及び更新時には，validCarInput関数を用いて入力内容を確認する．

メーカー及び駆動方式については，isAllowed関数内のfor文とif文を用いて，指定された選択肢に含まれているか確認する．

発売年，排気量，最高出力及び車両重量については，数値型に変換し，入力条件に適合する整数であるか確認する．

不適切な入力内容の場合は400エラーを返し，データの追加及び更新を行わない．

### 初期データ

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

なお，1980年代に発売された車両についても，1990年代に販売されていた車両は掲載対象とする．そのため，発売年の入力範囲を1980～1999年とする．

初期状態でのメーカー別登録車両数は以下のとおりである．

メーカー | 登録車両数
-|-
日産 | 4台
トヨタ | 2台
ホンダ | 2台
マツダ | 2台
三菱 | 1台
スバル | 1台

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
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/NISSAN/SKYLINE/199805/1501420/)

シルビア K's（S13）

- [日産公式 ヘリテージコレクション](https://www.nissan.co.jp/HERITAGE/DETAIL/275.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/NISSAN/SILVIA/198805/1502085/)

180SX TYPE II（RS13）

- [日産公式 ヘリテージコレクション](https://www.nissan.co.jp/HERITAGE/DETAIL/323.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/NISSAN/180SX/198903/1500400/)

#### トヨタ

スープラ RZ（JZA80）

- [トヨタ自動車75年史](https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006850/index.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/TOYOTA/SUPRA/199305/1000910/)

MR2 G-Limited（SW20）

- [トヨタ自動車75年史](https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60000728/index.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/TOYOTA/MR2/198910/1002255/)

#### ホンダ

NSX（NA1）

- [Honda公式 歴代モデル紹介](https://www.honda.co.jp/sportscar/sportscar/nsx/)
- [Honda公式 車両諸元](https://www.honda.co.jp/factbook/auto/NSX/19900913/ns90-036.html)

S2000（AP1）

- [Honda公式 歴代モデル紹介](https://www.honda.co.jp/sportscar/sportscar/s2000/)
- [Honda公式 主要諸元](https://www.honda.co.jp/factbook/auto/s2000/199904/050.html)

#### マツダ

サバンナRX-7 アンフィニⅢ（FC3S）

- [マツダ公式 RX-7 FC型の歴史](https://www.mazda.com/ja/about/history/greatcar/rx-7/02/)
- [Webモーターマガジン アンフィニの歴史](https://web.motormagazine.co.jp/_ct/17287229)
- [カーセンサー 車両諸元（参考資料）](https://www.carsensor.net/catalog/mazda/savanna_rx-7/F001/M002G009/)

アンフィニRX-7 Type R（FD3S）

- [マツダ公式 RX-7 FD型の歴史](https://www.mazda.com/ja/about/history/greatcar/rx-7/03/)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/MAZDA/EFINI_RX7/199112/2501590/)

#### 三菱

ランサー GSR エボリューションVI（CP9A）

- [三菱自動車公式 WRCの歴史](https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1999/)
- [ネクステージ 車両諸元](https://www.nextage.jp/carcatalog/mitsubishi/lancer/gf-cp9a/4003219/)

#### スバル

インプレッサ WRX STI Version V（GC8）

- [SUBARU公式 発表資料](https://www.subaru.co.jp/news/archives/98_7_9/09_03.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/SUBARU/IMPREZA/199211/4501145/)

車両の詳細画面では，複数の参照元URLを改行ごとに分割し，前後の空白を除去する．

http又はhttpsから始まるURLをリンクとして表示し，クリックすることで新しいタブに参照元のWebサイトを表示する．

参照元URLが登録されていない場合や，表示できるURLがない場合は「未登録」と表示する．

### ページ構造

画面名 | 表示内容 | 操作
-|-|-
メーカー一覧画面 | メーカー名，登録車両数 | メーカー選択，新規登録
車両一覧画面 | 車種名，車両型式，グレード，発売年 | 詳細表示，メーカー一覧に戻る
詳細画面 | 車両情報，特徴，歴史，参照元URL | 編集，削除，車両一覧に戻る，メーカー一覧に戻る，参照元Webサイトへの移動
新規登録画面 | 車両情報の入力欄 | 登録，メーカー一覧に戻る
編集画面 | 登録済みの車両情報の入力欄 | 更新，詳細画面に戻る，メーカー一覧に戻る

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> メーカー一覧
    メーカー一覧 --> 車両一覧: メーカー名をクリック
    車両一覧 --> メーカー一覧: メーカー一覧に戻る
    車両一覧 --> 詳細表示: 車種名をクリック
    詳細表示 --> 車両一覧: 車両一覧に戻る
    詳細表示 --> メーカー一覧: メーカー一覧に戻る
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 更新
    更新処理 --> メーカー一覧
    メーカー一覧 --> 追加画面: 新規登録
    追加画面 --> 登録処理: 登録
    登録処理 --> メーカー一覧
    詳細表示 --> 削除処理: 削除
    削除処理 --> メーカー一覧
    編集画面 --> 詳細表示: 詳細画面に戻る
    編集画面 --> メーカー一覧: メーカー一覧に戻る
    追加画面 --> メーカー一覧: メーカー一覧に戻る
```

### 他のシステムとの相違点

本システムでは，メーカーごとに車両を分類し，目的の車両を探しやすくするため，メーカー一覧画面とメーカー別車両一覧画面を設けている．

そのため，他の2つのシステムとは異なり，メーカー別車両一覧表示に/cars/maker/:makerを使用する．

詳細表示，新規登録，編集，更新及び削除については，他のシステムと共通のリソース名の形式及び基本的なページ遷移を採用する．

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

makerは選択されたメーカー名を表す．

numberは各車両に割り当てられた固有の管理番号（id）を表す．配列内の並び順やメーカー別の絞り込みによって表示順が変化した場合でも，同一の車両を識別できる．

### リソース名ごとの機能の詳細

#### メーカー一覧表示

- HTTPメソッド：GET
- リソース名：/cars
- パラメータ：なし
- 処理内容：cars配列に登録されている車両情報をfor文で順番に確認し，メーカー名と登録車両数を管理するmakers配列を作成する．for文とif文を用いてmakers配列内に同じメーカーが存在するか確認する．既に存在する場合は登録車両数を1増加させ，存在しない場合はpushを用いてメーカー名と登録車両数1を追加する．
- 処理結果：メーカー名及び登録車両数を一覧表示する．

#### メーカー別車両一覧表示

- HTTPメソッド：GET
- リソース名：/cars/maker/:maker
- パラメータ：maker（メーカー名）
- 処理内容：for文とif文を用いてcars配列内の車両を順番に確認し，選択されたメーカーと一致する車両情報をpushを用いてlist配列に追加する．
- 処理結果：該当するメーカーの車種名，車両型式，グレード及び発売年を一覧表示する．

#### 詳細表示

- HTTPメソッド：GET
- リソース名：/cars/:number
- パラメータ：number（車両の管理番号）
- 処理内容：findDataIndex関数内のfor文とif文を用いて，管理番号に対応する車両情報の配列内の位置を検索する．取得した位置を用いて車両情報を取得する．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：車両の基本情報，性能，特徴，歴史及び参照元URLを表示する．

#### 新規登録画面

- HTTPメソッド：GET
- リソース名：/cars/create
- パラメータ：なし
- 処理内容：/public/cars_new.htmlにリダイレクトする．
- 処理結果：車両情報の新規登録画面を表示する．

#### 新規登録処理

- HTTPメソッド：POST
- リソース名：/cars
- パラメータ：name，maker，model，grade，year，displacement，power，weight，engine，drive，transmission，description，history，source
- 処理内容：validCarInput関数を用いて入力内容を確認し，不適切な入力の場合は400エラーを返す．入力内容が適切な場合はnextCarIdを管理番号として割り当て，pushを用いて配列に追加する．発売年，排気量，最高出力及び車両重量は数値型に変換する．登録後はnextCarIdを1増加させる．
- 処理結果：/carsにリダイレクトする．

#### 編集画面

- HTTPメソッド：GET
- リソース名：/cars/edit/:number
- パラメータ：number（車両の管理番号）
- 処理内容：findDataIndex関数内のfor文とif文を用いて，管理番号に対応する車両情報の位置を検索する．取得した車両情報を入力欄に設定する．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：車両情報の編集画面を表示する．

#### 更新処理

- HTTPメソッド：POST
- リソース名：/cars/update/:number
- パラメータ：number，name，maker，model，grade，year，displacement，power，weight，engine，drive，transmission，description，history，source
- 処理内容：findDataIndex関数内のfor文とif文を用いて，管理番号に対応する車両情報の位置を検索する．該当する車両が存在しない場合は404エラーを返す．validCarInput関数を用いて入力内容を確認し，不適切な場合は400エラーを返す．入力内容が適切な場合は車両情報を更新する．管理番号は変更しない．
- 処理結果：/carsにリダイレクトする．

#### 削除処理

- HTTPメソッド：GET
- リソース名：/cars/delete/:number
- パラメータ：number（車両の管理番号）
- 処理内容：findDataIndex関数内のfor文とif文を用いて，管理番号に対応する車両情報の位置を検索する．該当する車両が存在しない場合は404エラーを返す．取得した位置を指定し，spliceを用いて削除する．
- 処理結果：/carsにリダイレクトする．

### 不具合及び制限事項

不具合・制限事項 | 状況 | 対処方法
-|-|-
データの初期化 | サーバを再起動すると変更内容が失われる． | app5.js内の初期データを変更する．
入力エラー | 必須項目が未入力又は不適切な入力内容の場合は登録及び更新ができない． | 入力条件を確認して再入力する．
車両情報の取得エラー | 指定された管理番号の車両が存在しない場合は404エラーを返す． | メーカー一覧に戻り，車両を選択し直す．
メーカー一覧の表示 | 登録車両数が0台になったメーカーは一覧に表示されない． | 新規登録画面から該当するメーカーの車両を登録する．
メーカー別車両一覧の表示 | 登録されていないメーカー名で直接アクセスすると空の車両一覧が表示される． | メーカー一覧から登録済みのメーカーを選択する．
車両情報の重複 | 同一の車両情報を複数回登録できる． | 新規登録前に登録済みの車両情報を確認する．
車両情報の妥当性 | 入力された性能や発売年が実際の車両情報と一致するかは自動的に判定できない． | メーカーの公式資料や車両カタログを確認する．
参照元へのアクセスエラー | 外部Webサイトの移動又は削除によって参照元が表示されない場合がある． | 正しいURLを確認して更新する．
誤操作による削除 | 削除時に確認画面が表示されない． | 削除する車両を十分に確認する．

### 関連文書

- [仕様書一覧](../spec.md)
- [利用者向け仕様書](spec_user.md)
- [管理者向け仕様書](spec_admin.md)