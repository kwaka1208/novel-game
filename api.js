// 遊ぶ人が自分のAPIキーで使う接続。ブラウザから各社のAPIへ直接送り、間に中継サーバーは置かない。
// キーは、このブラウザの中だけに置く。覚える設定なら localStorage、そうでなければタブを閉じると消える sessionStorage。
// 物語の記録（novel:<id>:v1）には入れない。
const SLOT = "novel:ai";
// claude.ai の中で遊ぶ版。キーはいらず、遊ぶ人のClaudeアカウントで話せる
export const CLAUDE_VERSION = "https://claude.ai/artifact/7obR7JFvvbJ81RLgMToPVY";
// ChatGPT、Gemini、さくらが受け付ける、同じ形の会話の送り方
const chat = { path: "/chat/completions", text: r => (r.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "") };
const bearer = key => ({ authorization: "Bearer " + key });
const fail = (kind, status) => Object.assign(Error(kind), { kind, status });

// models の先頭が、おすすめで最初に選ばれるモデル。advice は、設定画面に出すおすすめの理由（2026年12月の各社の資料による）
export const SERVICES = {
  claude: {
    name: "Claude", keyName: "APIキー", hint: "sk-ant- で始まる文字列", get: "https://platform.claude.com/settings/keys", base: "https://api.anthropic.com/v1",
    models: [["claude-opus-5-6", "Opus 5.6（おすすめ）"], ["claude-sonnet-5-6", "Sonnet 5.6（Opusの半額）"], ["claude-haiku-5-5", "Haiku 5.5（いちばん安い）"]],
    advice: "おすすめはOpus 5.6。会話の質を優先した選択です。料金を抑えるなら、半額のSonnet 5.6か、約40分の1のHaiku 5.5を。Claudeの有料プランとは別に、APIの料金がかかります。",
    headers: key => ({ "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-dangerous-direct-browser-access": "true" }),
    path: "/messages",
    // 考える量は控えめにする。上限には、返事の前に考える分も含まれる
    body: (model, prompt) => ({ model, max_tokens: 4000, output_config: { effort: "low" }, messages: [{ role: "user", content: prompt }] }),
    text: r => r.stop_reason === "refusal" ? "" : (r.content ?? []).filter(b => b.type === "text").map(b => b.text).join("")
  },
  openai: {
    name: "ChatGPT", keyName: "APIキー", hint: "sk- で始まる文字列", get: "https://platform.openai.com/api-keys", base: "https://api.openai.com/v1",
    models: [["gpt-6.2-sol", "GPT-6.2 Sol（おすすめ）"], ["gpt-6-luna", "GPT-6 Luna（いちばん安い）"], ["gpt-6.3-astra", "GPT-6.3 Astra（高性能、Solの4倍の料金）"]],
    advice: "おすすめはGPT-6.2 Sol。OpenAIが、ふだん使いの標準としてすすめているモデルです。料金を抑えるなら、約20分の1のGPT-6 Lunaを。ChatGPTの有料プランとは別に、APIの料金がかかります。",
    headers: bearer, path: "/responses",
    // store: false は、やり取りをOpenAI側の履歴に残さない指定
    body: (model, prompt) => ({ model, input: prompt, max_output_tokens: 4000, reasoning: { effort: "low" }, store: false }),
    text: r => (r.output ?? []).filter(o => o.type === "message").flatMap(o => o.content ?? []).filter(c => c.type === "output_text").map(c => c.text).join("")
  },
  gemini: {
    name: "Gemini", keyName: "APIキー", hint: "Google AI Studioで作ったキー", get: "https://aistudio.google.com/apikey", base: "https://generativelanguage.googleapis.com/v1beta/openai",
    models: [["gemini-helium", "Gemini Helium（おすすめ）"], ["gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite（いちばん安い）"]],
    advice: "おすすめはGemini Helium。Googleが、ふだん使いの標準としてすすめているモデルで、無料枠もあります。無料枠で送った内容は、Googleの製品の改善に使われます。",
    ...chat, headers: bearer,
    body: (model, prompt) => ({ model, max_tokens: 4000, reasoning_effort: "low", messages: [{ role: "user", content: prompt }] })
  },
  sakura: {
    name: "さくらのAI Engine", keyName: "APIキー（アカウントトークン）", hint: "「UUID:シークレット」の形の文字列", get: "https://secure.sakura.ad.jp/ai/", base: "https://api.ai.sakura.ad.jp/v1",
    models: [["gpt-oss-120b", "gpt-oss-120b（おすすめ）"], ["preview/gemma-4-31B-it", "gemma-4-31B-it（試験提供）"]],
    advice: "おすすめはgpt-oss-120b。試験提供ではない正式なモデルで、月3,000回までの無料枠があります。試験提供のモデルは、予告なく使えなくなることがあります。",
    ...chat, headers: bearer,
    body: (model, prompt) => ({ model, max_tokens: 3000, messages: [{ role: "user", content: prompt }], ...(model.startsWith("gpt-oss") ? { reasoning_effort: "low" } : {}) })
  }
};

async function call(s, key, path, body) {
  let r;
  try {
    r = await fetch(s.base + path, { method: body ? "POST" : "GET", headers: { ...s.headers(key), ...(body ? { "content-type": "application/json" } : {}) }, body: body && JSON.stringify(body), credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: AbortSignal.timeout(60000) });
  } catch { throw fail("error"); }
  if (r.ok) return r.json().catch(() => { throw fail("error"); });
  // Geminiは、エラーを配列で返し、違うキーを400で断る
  const j = await r.json().catch(() => null), e = (Array.isArray(j) ? j[0] : j)?.error ?? {};
  throw fail(r.status === 401 || r.status === 403 || (r.status === 400 && /(api|auth) key/i.test(e.message)) ? "key" : r.status === 402 || e.type === "billing_error" || [e.type, e.code].includes("insufficient_quota") ? "credit" : r.status === 429 || r.status === 529 ? "busy" : r.status === 404 ? "model" : "error", r.status);
}

const read = () => { for (const s of [sessionStorage, localStorage]) try { const v = JSON.parse(s.getItem(SLOT)); if (v) return { ...v, keep: s === localStorage }; } catch { /* 読めないときは、設定なしとみなす */ } return null; };
function wipe() { for (const s of [sessionStorage, localStorage]) try { s.removeItem(SLOT); } catch { /* 保存できない環境では、消すものもない */ } }

export function connectAPI() {
  let conf = null; try { conf = read(); } catch { /* 保存できない環境 */ }
  const now = () => SERVICES[conf?.service];
  return {
    get label() { return now()?.name ?? "AI"; },
    notice: "自由な言葉で話すには、Claude、ChatGPT、Gemini、さくらのAI EngineのどれかのAPIキーが要ります。なくても、用意された返事で最後まで遊べます。",
    async reply(prompt) {
      const s = now(); if (!s || !conf.key) throw fail("key");
      const t = s.text(await call(s, conf.key, s.path, s.body(conf.model, prompt))).trim(); if (!t) throw fail("empty"); return t;
    },
    setup: {
      hosted: CLAUDE_VERSION,
      services: SERVICES,
      ready: () => !!(now() && conf.key),
      get current() { return conf && { service: conf.service, model: conf.model, keep: conf.keep, hasKey: !!conf.key }; },
      // キーが使えるかを、料金のかからないモデル一覧の取得で確かめてから覚える
      async use({ service, key, model, keep }) {
        const s = SERVICES[service]; key = (key || (conf?.service === service ? conf.key : "")).trim();
        if (!key || /[^\x21-\x7e]/.test(key)) throw fail("key");
        // 権限を絞ったキーなどで一覧が取れないChatGPTだけは、短い文を1回送って確かめる
        const list = await call(s, key, "/models").catch(async x => { if (service !== "openai" || (x.status && x.status !== 403)) throw x; await call(s, key, s.path, s.body(model, "「はい」とだけ答えて")); return {}; });
        const ids = (list.data ?? []).map(m => m.id);
        if (ids.length && service === "sakura" && !ids.includes(model)) throw Object.assign(fail("model"), { ids: ids.filter(i => !/whisper|embed|e5|tts|rerank/i.test(i)) });
        conf = { service, key, model, keep }; wipe();
        try { (keep ? localStorage : sessionStorage).setItem(SLOT, JSON.stringify({ service, key, model })); } catch { /* 覚えられなくても、開いているあいだは使える */ }
      },
      forget() { conf = null; wipe(); }
    }
  };
}
