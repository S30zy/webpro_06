# 開発者向け仕様書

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
id | 重複しない管理番号を自動で割り当て，車両の識別に使用する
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
history | 車両の開発背景や発売当時の出来事などを記録する
source | 車両情報の参照元URLを記録する．複数ある場合は改行で区切る

車両情報は配列で管理しているため，Webページ上で新規登録，更新及び削除を行った情報は，サーバを再起動すると初期状態に戻る．

### 初期データ

本システムでは，国内自動車メーカー6社の合計12台の車両情報を初期データとして登録する．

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

同一車種であっても年式やグレードによって性能が異なるため，原則として掲載対象の車両に対応する情報を使用する．

なお，FC3S型アンフィニⅢの車両重量については，車両カタログの参考値を使用する．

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
- [Honda公式 主要諸元](https://www.honda.co.jp/factbook/auto/NSX/19900913/ns90-036.html)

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

ランサー GSRエボリューションVI（CP9A）

- [三菱自動車公式 WRCの歴史](https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1999/)
- [ネクステージ 車両諸元](https://www.nextage.jp/carcatalog/mitsubishi/lancer/gf-cp9a/4003219/)

#### スバル

インプレッサ WRX STI Version V（GC8）

- [SUBARU公式 発売時のニュースリリース](https://www.subaru.co.jp/news/archives/98_7_9/09_03.html)
- [GAZOO 車両諸元](https://gazoo.com/catalog/maker/SUBARU/IMPREZA/199211/4501145/)

車両の詳細画面には情報の参照元URLをリンクとして表示し，クリックすることで新しいタブに参照元のWebサイトを表示する．

### ページ構造

画面名 | 表示内容 | 操作
-|-|-
メーカー一覧画面 | メーカー名，登録車両数 | メーカーの選択，新規登録
メーカー別車両一覧画面 | 車種名，車両型式，グレード | 詳細表示，メーカー一覧に戻る
詳細画面 | 車両の詳細情報，特徴，歴史，参照元URL | 編集，削除，車両一覧に戻る，参照元Webサイトへの移動
新規登録画面 | 車両情報の入力欄 | 登録
編集画面 | 登録済みの車両情報の入力欄 | 更新

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> メーカー一覧
    メーカー一覧 --> 車両一覧: メーカー名をクリック
    車両一覧 --> メーカー一覧: 戻る
    車両一覧 --> 詳細表示: 車種名をクリック
    詳細表示 --> 車両一覧: 一覧に戻る
    詳細表示 --> 編集画面: 編集
    編集画面 --> 更新処理: 更新
    更新処理 --> メーカー一覧
    メーカー一覧 --> 追加画面: 新規登録
    追加画面 --> 登録処理: 登録
    登録処理 --> メーカー一覧
    詳細表示 --> 削除処理: 削除
    削除処理 --> メーカー一覧
```

なお，詳細画面の参照元URLをクリックすると，詳細画面を残したまま新しいタブに外部Webサイトを表示する．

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

なお，makerは選択されたメーカー名を表し，numberは各車両に割り当てられた固有の管理番号（id）を表す．配列の並び順が変更された場合でも，同一の車両を識別できるようにする．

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
- パラメータ：maker（メーカー名）
- 処理内容：選択されたメーカーと一致する車両情報を配列から取得する．各車両の管理番号を詳細表示に使用する．
- 処理結果：該当するメーカーの車両一覧を表示する．

#### 詳細表示

- HTTPメソッド：GET
- リソース名：/cars/:number
- パラメータ：number（車両の管理番号）
- 処理内容：管理番号に対応する車両情報を配列から検索する．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：車両の基本情報，性能，特徴，歴史及び情報の参照元を表示する．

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
- 処理内容：入力された車両情報を取得し，新しい管理番号を割り当てて配列に追加する．発売年，排気量，最高出力及び車両重量は数値型に変換する．
- 処理結果：メーカー一覧に戻る．

#### 編集画面

- HTTPメソッド：GET
- リソース名：/cars/edit/:number
- パラメータ：number（車両の管理番号）
- 処理内容：管理番号に対応する車両情報を配列から検索し，登録済みの情報を入力欄に設定する．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：車両情報の編集画面を表示する．

#### 更新処理

- HTTPメソッド：POST
- リソース名：/cars/update/:number
- パラメータ：number，name，maker，model，grade，year，displacement，power，weight，engine，drive，transmission，description，history，source
- 処理内容：管理番号に対応する車両情報を配列から検索し，入力された情報に更新する．管理番号は変更しない．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：メーカー一覧に戻る．

#### 削除処理

- HTTPメソッド：GET
- リソース名：/cars/delete/:number
- パラメータ：number（車両の管理番号）
- 処理内容：管理番号に対応する車両情報を配列から検索し，削除する．該当する車両が存在しない場合は404エラーを返す．
- 処理結果：メーカー一覧に戻る．