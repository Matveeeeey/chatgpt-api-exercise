# ChatGPT API 体験ハンドアウト
## ～ fetch API の知識で AI を動かす ～

**対象**: fetch API の授業を終えた人  
**所要時間**: 30〜60分（進度により調整）  
**目標**: ChatGPT API で「何ができるか」を体験する

---

## はじめに

fetch API の授業で、こんなコードを書きましたね：

```javascript
fetch("https://example.com/api")
  .then((res) => res.json())
  .then((data) => console.log(data));
```

**実は、この知識だけで AI が動かせます。**

今日は ChatGPT API を使って、AI にいろいろなタスクをやらせてみましょう。

---

## 準備（GitHub からフォーク）

### Step 1: リポジトリをフォーク

1. 以下のURLにアクセス（先生から指示されたURL）：
   ```
   https://github.com/________/chatgpt-api-exercise
   ```

2. 画面右上の **「Fork」** ボタンをクリック

3. 「Create fork」をクリック

4. 自分のアカウントにコピーされたことを確認

### Step 2: ローカルにクローン

ターミナル（またはGit Bash）で：

```bash
git clone https://github.com/あなたのユーザー名/chatgpt-api-exercise.git
cd chatgpt-api-exercise
```

### Step 3: 設定ファイルを作成

```bash
cp config.example.js config.js
```

> **💡 なぜコピーするの？**  
> `config.example.js` はテンプレート（見本）です。  
> 実際の設定は `config.js` に書きます。

### Step 4: config.js を編集

VS Code などのエディタで `config.js` を開き、値を書き換えます：

```javascript
const CONFIG = {
  // ★ 先生から伝えられたAPIのURL
  API_URL: "https://llm-education-proxy-xxxxx.vercel.app",

  // ★ 自分の学生ID
  STUDENT_ID: "student_tanaka"
};
```

### Step 5: 動作確認

`index.html` をブラウザで開いて、AIと会話できることを確認してください。

---

## ⚠️ 重要: なぜ config.js を分けるのか？

### 問題

もし `script.js` に直接URLや学生IDを書いて GitHub にプッシュすると...

```javascript
// ❌ こうすると公開されてしまう！
const API_URL = "https://llm-education-proxy-xxxxx.vercel.app";
```

→ 世界中の誰でもあなたの設定が見えてしまいます

### 解決策: .gitignore

`.gitignore` ファイルに `config.js` と書いておくと、Git は `config.js` を無視します。

```
# .gitignore の中身
config.js
```

### 確認してみよう

ターミナルで以下を実行：

```bash
git status
```

`config.js` が表示されなければ OK です。  
（表示されたら `.gitignore` が正しく設定されていません）

### 実務でも使う技術

この方法は実際の開発現場で API キー管理に使われています：

- `.env` ファイル + `.gitignore`
- 環境変数
- シークレット管理サービス

**今日学んだことは、そのまま実務で役立ちます！**

---

## Level 1: AI とチャットする（10分）

### 目標
基本的な仕組みを理解する

### コードを読む

`script.js` を開いて、`askAI` 関数を確認してください：

```javascript
async function askAI(message, temperature = 0.7) {
  const response = await fetch(CONFIG.API_URL + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id: CONFIG.STUDENT_ID,
      message: message,
      temperature: temperature
    })
  });

  const data = await response.json();
  return data;
}
```

### 💡 ポイント

- `fetch` の使い方は授業でやったのと同じ
- `method: "POST"` でデータを送信
- `body` に JSON 形式でメッセージを送る
- `CONFIG.API_URL` と `CONFIG.STUDENT_ID` は `config.js` から読み込み

### やってみよう

ブラウザで `index.html` を開いて、いろいろ質問してみましょう：

- `1+1は？`
- `日本で一番高い山は？`
- `しりとりしよう。りんご`
- `JavaScriptで配列をソートする方法は？`

---

## Level 2: 指示の仕方で結果が変わる（15分）

### 目標
同じ質問でも、指示（プロンプト）の書き方で回答が変わることを体験する

### 実験1: 説明の詳しさを変える

以下の3パターンを試して、回答の違いを観察してください：

**パターンA: シンプルな質問**
```
再帰関数とは？
```

**パターンB: 対象を指定**
```
再帰関数とは何ですか？プログラミング初心者にもわかるように説明してください。
```

**パターンC: 形式を指定**
```
再帰関数とは何ですか？3行以内で説明してください。
```

### 📝 記録

| パターン | 回答の特徴 |
|---------|----------|
| A |  |
| B |  |
| C |  |

### 実験2: 役割を与える

AIに「役割」を与えると、回答のスタイルが変わります。

```
あなたは関西弁を話すプログラミング講師です。for文について教えてください。
```

他にも試してみよう：
- `あなたは厳しい先生です。...` 
- `あなたは小学生です。...`
- `あなたは詩人です。...`

---

## Level 3: 実用タスクを体験する（15分）

ChatGPT API は「チャット」だけでなく、様々なタスクに使えます。

### タスク1: 翻訳

```
以下の文章を英語に翻訳してください：

今日はとても良い天気です。散歩に行きたいです。
```

やってみよう：
- 日本語 → 英語
- 英語 → 日本語  
- 日本語 → 韓国語、中国語、フランス語...

### タスク2: 要約

```
以下の文章を1文で要約してください：

人工知能（AI）は、コンピュータシステムが人間の知能を模倣する技術です。
機械学習、自然言語処理、コンピュータビジョンなどの分野があります。
近年、深層学習の発展により、画像認識や音声認識の精度が飛躍的に向上しました。
ChatGPTのような大規模言語モデルは、人間のような文章を生成できます。
AIは医療、金融、製造業など、様々な産業で活用されています。
```

### タスク3: 分類

```
以下のレビューを「ポジティブ」「ネガティブ」「中立」に分類してください：

1. この商品最高！買ってよかった
2. 届くのが遅すぎる。二度と買わない
3. 普通。可もなく不可もなく

JSON形式で回答してください。
```

### タスク4: コード生成

```
JavaScriptで、配列の中から最大値を見つける関数を書いてください。
```

### タスク5: コードの説明

```
以下のコードが何をしているか説明してください：

function fib(n) {
  if (n <= 1) return n;
  return fib(n-1) + fib(n-2);
}
```

### 📝 気づいたことをメモ

```
タスク:
気づき:
```

---

## Level 4: 創造性を調整する（10分）

### temperature パラメータ

AIの回答の「ランダム性」を調整できます。

| 値 | 特徴 |
|----|------|
| 0.0 | 毎回ほぼ同じ回答。正確性重視 |
| 0.7 | バランス型（デフォルト） |
| 1.0 | 創造的・多様な回答 |

### コードを修正して実験

`script.js` の `sendMessage` 関数内を一時的に変更して実験できます：

```javascript
// 元のコード
const data = await askAI(message);

// temperature を指定する場合
const data = await askAI(message, 0);    // 固定的
const data = await askAI(message, 1.0);  // 創造的
```

### 実験

同じ質問を異なる temperature で試してみましょう：

```
面白い会社名を3つ考えてください
```

- temperature = 0 で数回実行 → ほぼ同じ結果
- temperature = 1 で数回実行 → 毎回違う結果

---

## Challenge: 自由課題

残り時間で、自分のアイデアを実装してみましょう。

### アイデア例

#### A. 特定用途のアシスタント
`index.html` や `script.js` を改造して：
- 英語学習アシスタント（文法チェック＆解説）
- プログラミング質問BOT
- 雑学クイズ出題者

#### B. fetch API の授業で作ったスコアシステムと連携
- スコアランキングにAIのコメントを付ける
- 順位変動をAIに実況させる

#### C. UIの改善
- 会話履歴を表示する
- ダークモードを追加
- ローディングアニメーション

### 変更を GitHub にプッシュ

```bash
git add .
git commit -m "自分の変更内容を書く"
git push
```

> **確認**: `git status` で `config.js` が含まれていないことを確認してからプッシュしましょう！

---

## まとめ

### 今日体験したこと

| やったこと | 学んだこと |
|-----------|----------|
| GitHub Fork | リポジトリのコピーと管理 |
| .gitignore | 機密情報をGitから除外する方法 |
| Level 1 | fetch API で AI を呼び出せる |
| Level 2 | プロンプトの書き方で結果が変わる |
| Level 3 | 翻訳・要約・分類・コード生成ができる |
| Level 4 | temperature で創造性を調整できる |

### fetch API との比較

| | スコアサーバー | ChatGPT API |
|--|---------------|-------------|
| 送るもの | name, score | message |
| 返ってくるもの | ランキングデータ | AIの回答 |
| 処理時間 | 一瞬 | 数秒かかる |

**どちらも「fetchでJSONを送って、JSONが返ってくる」という点は同じ！**

---

## トラブルシューティング

### 「config.js が見つかりません」と表示される

1. `config.example.js` を `config.js` にコピーしましたか？
2. `config.js` の内容を書き換えましたか？

### エラー: `Failed to fetch`

- `config.js` の `API_URL` が正しいか確認
- インターネット接続を確認

### エラー: `429 Too Many Requests`

- リクエスト制限に達しました
- 少し待ってから再試行してください

### git push したら config.js も上がってしまった

1. まず GitHub 上で config.js を削除
2. ローカルで `.gitignore` を確認
3. `git rm --cached config.js` を実行
4. 再度コミット＆プッシュ

---

## 参考: async/await と .then の関係

授業で習った `.then` と、今回使った `async/await` は同じことを別の書き方で書いています。

```javascript
// .then 版（授業で習った書き方）
fetch(url)
  .then((res) => res.json())
  .then((data) => console.log(data));

// async/await 版（今回の書き方）
async function getData() {
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
}
```

`await` は「この処理が終わるまで待つ」という意味です。  
`.then` のネストが深くなるときは `async/await` の方が読みやすくなります。

---

## 提出（任意）

変更を加えたら GitHub にプッシュして、リポジトリのURLを先生に伝えてください。

```bash
git add .
git commit -m "ChatGPT API 体験完了"
git push
```

---

**お疲れ様でした！**  
質問があれば先生に聞いてください。
