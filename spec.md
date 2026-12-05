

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
