// 一時保存が読めない・壊れている場合も、停止せず開始画面へ戻す
let session = null;
try {
  session = JSON.parse(sessionStorage.getItem("kk-session") || "null");
} catch {
  session = null;
}

// テーマ復元（プライベートブラウズ等の例外時はデフォルトテーマで続行）
const THEMES = ["cyber", "minimal", "luxe", "glass"];
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("kk-theme");
} catch {
  // 読み取れなければデフォルトテーマにフォールバック
}
document.documentElement.dataset.theme = THEMES.includes(savedTheme) ? savedTheme : "cyber";

if (!session || typeof session !== "object") {
  // セッションなしで直接アクセスされたらログイン画面へ
  location.replace("index.html");
} else {
  // 情報表示
  document.getElementById("welcome-name").textContent = "WELCOME, " + session.name;
  document.getElementById("session-id").textContent   = session.sessionId;
  document.getElementById("login-time").textContent   = session.loginTime;

  setTimeout(() => document.getElementById("welcome-name").focus({ preventScroll: true }), 100);
}

// ログアウト
document.getElementById("logout-btn").addEventListener("click", () => {
  try {
    sessionStorage.removeItem("kk-session");
  } catch {
    // 消せなくても開始画面へ戻る
  }
  location.href = "index.html";
});
