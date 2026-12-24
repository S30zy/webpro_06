# webpro_06のページ遷移図

### じゃんけん関係
#### ページ遷移図
```mermaid
stateDiagram-v2
[*] --> /public/janken.html
/public/janken.html --> /janken:手を選択(1)
/janken --> /janken:手を選択(2)
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | 0
total | hidden | 対戦数 | 0

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
hand | text | ユーザの手 | グー/チョキ/パー
win | hidden | 勝利数 | これまでの勝利数
total | hidden | 対戦数 | これまでの対戦数


### 歴代所属チームのプロ・注目選手紹介システム
#### ページ遷移図
```mermaid
stateDiagram-v2
    state "/players" as A
    state "/players/create" as B
    state "/players/:number" as C
    state "/players/edit/:number" as D

    [*] --> A
    A --> B: 新規登録
    B --> A: 登録(1)
    A --> C: 選手を選択(2)
    C --> D: 編集
    D --> A: 更新(3)
    C --> A: 削除(4)
    C --> A: 一覧に戻る
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
name | text | 選手名 | 入力値
uniform | text | 背番号 | 入力値
position | text | ポジション | 入力値
height | text | 身長 | 入力値
weight | text | 体重 | 入力値
throwbat | text | 投打 | 入力値

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 選択した選手の番号

#### (3)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 編集する選手の番号
name | text | 選手名 | 変更後の値
uniform | text | 背番号 | 変更後の値
position | text | ポジション | 変更後の値
height | text | 身長 | 変更後の値
weight | text | 体重 | 変更後の値
throwbat | text | 投打 | 変更後の値

#### (4)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 削除する選手の番号



### 1990年代スポーツカー一覧システム
#### ページ遷移図
```mermaid
stateDiagram-v2
    state "/cars" as A
    state "/cars/create" as B
    state "/cars/:number" as C
    state "/cars/edit/:number" as D

    [*] --> A
    A --> B: 新規登録
    B --> A: 登録(1)
    A --> C: 車種を選択(2)
    C --> D: 編集
    D --> A: 更新(3)
    C --> A: 削除(4)
    C --> A: 一覧に戻る
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
name | text | 車種名 | 入力値
maker | text | メーカー | 入力値
year | text | 発売年 | 入力値
displacement | text | 排気量 | 入力値
power | text | 最高出力 | 入力値
weight | text | 車両重量 | 入力値

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 選択した車種の番号

#### (3)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 編集する車種の番号
name | text | 車種名 | 変更後の値
maker | text | メーカー | 変更後の値
year | text | 発売年 | 変更後の値
displacement | text | 排気量 | 変更後の値
power | text | 最高出力 | 変更後の値
weight | text | 車両重量 | 変更後の値

#### (4)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 削除する車種の番号


### 筋トレ種目紹介システム
#### ページ遷移図
```mermaid
stateDiagram-v2
    state "/training" as A
    state "/training/create" as B
    state "/training/:number" as C
    state "/training/edit/:number" as D

    [*] --> A
    A --> B: 新規登録
    B --> A: 登録(1)
    A --> C: 種目を選択(2)
    C --> D: 編集
    D --> A: 更新(3)
    C --> A: 削除(4)
    C --> A: 一覧に戻る
```

#### (1)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
name | text | 種目名 | 入力値
part | text | 対象部位 | 入力値
equipment | text | 使用器具 | 入力値
reps | text | 推奨回数 | 入力値
method | text | トレーニング方法 | 入力値
caution | text | 注意点 | 入力値

#### (2)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 選択した種目の番号

#### (3)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 編集する種目の番号
name | text | 種目名 | 変更後の値
part | text | 対象部位 | 変更後の値
equipment | text | 使用器具 | 変更後の値
reps | text | 推奨回数 | 変更後の値
method | text | トレーニング方法 | 変更後の値
caution | text | 注意点 | 変更後の値

#### (4)のパラメータ

パラメータ名 | 属性 | 内容 | 値
-|-|-|-
number | path | 配列の番号 | 削除する種目の番号
