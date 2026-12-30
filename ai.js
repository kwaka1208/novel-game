// 会話AIとの接続だけを受け持つ。物語や画面のことは知らない。
// claude.ai の中では、遊ぶ人のClaudeアカウントを使う。それ以外では、遊ぶ人が自分のAPIキーを入れて使う（api.js）。
// 戻り値は { label, notice, reply(prompt) }。APIキーで使うときは、設定のための setup も付く。使えないときは null。
import { connectAPI } from "./api.js";

// claude.ai の中で開かれているか
export const onClaude = !!window.claude || /(^|\.)(claude\.ai|claudeusercontent\.com)$/.test(location.hostname);
export async function connectAI() {
  if (!onClaude) return connectAPI();
  if (!window.claude?.use) return null;
  let sample = null;
  try { sample = await window.claude.use("sample"); } catch { return null; }
  if (!sample) return null;
  return {
    label: "Claude",
    notice: "あなたが書いたメール、チャット、AIへの質問が、返事を作るためにClaudeへ送られます。あなたのClaudeの利用枠を使います。名前や連絡先は書かないでください。",
    async reply(prompt) { return (await sample(prompt, { modelTier: "default", cache: false, onText() {} })).text; }
  };
}

// 失敗の種類を、画面で使う形に丸める
export function failure(e) {
  if (["denied", "key", "credit", "busy", "model"].includes(e?.kind)) return e.kind;
  if (e?.code === "not_granted") return "denied";
  if (e?.code === "rate_limited") return "busy";
  return "error";
}
