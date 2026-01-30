# ChatGPT API 体験

fetch API の知識で ChatGPT API を動かす演習用リポジトリです。

## 🚀 セットアップ

### 1. リポジトリをフォーク

GitHubの画面右上の「Fork」ボタンをクリック

### 2. ローカルにクローン

```bash
git clone https://github.com/あなたのユーザー名/chatgpt-api-exercise.git
cd chatgpt-api-exercise
```

### 3. 設定ファイルを作成

```bash
cp config.example.js config.js
```

### 4. config.js を編集

エディタで `config.js` を開き、以下を書き換えてください：

```javascript
const CONFIG = {
  API_URL: "先生から伝えられたURL",
  STUDENT_ID: "自分の学生ID"
};
```

### 5. ブラウザで開く

`index.html` をブラウザで開いて動作確認

## 📁 ファイル構成

```
chatgpt-api-exercise/
├── index.html          # メインのHTMLファイル
├── script.js           # API呼び出しロジック
├── config.example.js   # 設定ファイルのテンプレート
├── config.js           # 実際の設定（自分で作成、Gitには含まれない）
├── .gitignore          # Gitで管理しないファイルの指定
└── README.md           # このファイル
```

## ⚠️ 重要: セキュリティについて

`config.js` は `.gitignore` に登録されているため、GitHubにプッシュされません。

これは **APIのURLや個人情報を公開リポジトリにアップロードしない** ための仕組みです。

実際の開発現場でも、APIキーや認証情報は同様の方法で管理します。

### 確認方法

```bash
git status
```

を実行したとき、`config.js` が表示されなければOKです。

## 🔧 トラブルシューティング

### 「config.js が見つかりません」と表示される

→ config.example.js を config.js にコピーしましたか？

### 「Failed to fetch」エラー

→ config.js の API_URL が正しいか確認してください

### 「429 Too Many Requests」エラー

→ リクエスト制限に達しました。少し待ってから再試行してください

## 📚 参考資料

- [fetch API - MDN](https://developer.mozilla.org/ja/docs/Web/API/Fetch_API)
- [async/await - MDN](https://developer.mozilla.org/ja/docs/Learn/JavaScript/Asynchronous/Promises)
