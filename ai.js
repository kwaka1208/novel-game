// 会話AIとの接続だけを受け持つ。物語や画面のことは知らない。
// 戻り値は {label, notice, reply(prompt, onText, signal)}。使えないときは null。
// API版では、ここに Claude API 用と さくらのAI Engine 用の接続を足す。
export async function connectAI() {
  if (!window.claude?.use) return null;
  let sample = null;
  try { sample = await window.claude.use("sample"); } catch { return null; }
  if (!sample) return null;
  return {
    label: "Claude",
    notice: "あなたが書いたメール、チャット、AIへの質問が、返事を作るためにClaudeへ送られます。あなたのClaudeの利用枠を使います。名前や連絡先は書かないでください。",
    async reply(prompt, onText, signal) {
      const r = await sample(prompt, { modelTier: "default", cache: false, signal, onText: ({ text }) => onText(text) });
      return r.text;
    }
  };
}

// 失敗の種類を、画面で使う3つに丸める
export function failure(e) {
  if (e?.code === "not_granted") return "denied";
  if (e?.code === "rate_limited") return "busy";
  return "error";
}
