// ============================================================
// ChatGPT API 体験 - メインスクリプト
// ============================================================
// 注意: このファイルを編集する前に config.js を作成してください
// ============================================================

// ----- 設定チェック -----
if (typeof CONFIG === "undefined") {
  document.getElementById("output").textContent = 
    "⚠️ エラー: config.js が見つかりません\n\n" +
    "セットアップ手順:\n" +
    "1. config.example.js を config.js にコピー\n" +
    "2. config.js の中の値を書き換える\n" +
    "3. ページをリロード";
  document.getElementById("output").classList.add("error");
  throw new Error("config.js が読み込まれていません");
}

// ----- AIにメッセージを送る関数 -----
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

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP Error: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

// ----- 送信ボタンの処理 -----
async function sendMessage() {
  const input = document.getElementById("userInput");
  const output = document.getElementById("output");
  const status = document.getElementById("status");
  const btn = document.getElementById("sendBtn");
  
  const message = input.value.trim();
  if (!message) {
    output.textContent = "メッセージを入力してください";
    return;
  }

  // UI更新: ローディング状態
  btn.disabled = true;
  output.textContent = "🤔 考え中...";
  output.classList.add("loading");
  output.classList.remove("error");
  status.textContent = "";

  const startTime = Date.now();

  try {
    const data = await askAI(message);
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    
    // 成功
    output.textContent = data.response;
    output.classList.remove("loading");
    
    // 使用量を表示
    if (data.usage) {
      status.textContent = 
        `⏱️ ${elapsed}秒 | ` +
        `📊 トークン: ${data.usage.total_tokens} ` +
        `(入力: ${data.usage.prompt_tokens}, 出力: ${data.usage.completion_tokens})`;
    }
  } catch (error) {
    // エラー
    output.textContent = "❌ エラーが発生しました:\n" + error.message;
    output.classList.remove("loading");
    output.classList.add("error");
    console.error("API Error:", error);
  } finally {
    btn.disabled = false;
  }
}

// ----- Enterキーで送信（Shift+Enterは改行） -----
document.getElementById("userInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// ----- 起動時のチェック -----
console.log("✅ ChatGPT API 体験 - 準備完了");
console.log("📋 設定:", {
  API_URL: CONFIG.API_URL,
  STUDENT_ID: CONFIG.STUDENT_ID
});
