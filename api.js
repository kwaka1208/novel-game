// 遊ぶ人が自分のAPIキーで使う接続。ブラウザから各社のAPIへ直接送り、間に中継サーバーは置かない。
// キーは、このブラウザの中だけに置く。覚える設定なら localStorage、そうでなければタブを閉じると消える sessionStorage。
// 物語の記録（novel:<id>:v1）には入れない。
const SLOT = "novel:ai";
// claude.ai の中で遊ぶ版。キーはいらず、遊ぶ人のClaudeアカウントで話せる
export const CLAUDE_VERSION = "https://claude.ai/artifact/7obR7JFvvbJ81RLgMToPVY";
const fail = (kind, status) => Object.assign(Error(kind), { kind, status });

export const SERVICES = {
  claude: {
    name: "Claude", keyName: "APIキー", hint: "sk-ant- で始まる文字列", get: "https://platform.claude.com/settings/keys", base: "https://api.anthropic.com/v1",
    models: [["claude-opus-5-6", "Opus 5.6（標準）"], ["claude-sonnet-5-6", "Sonnet 5.6（Opusの半額）"], ["claude-haiku-5-5", "Haiku 5.5（いちばん安い）"]],
    headers: key => ({ "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-dangerous-direct-browser-access": "true" }),
    path: "/messages",
    // 考える量は控えめにする。上限には、返事の前に考える分も含まれる
    body: (model, prompt) => ({ model, max_tokens: 4000, output_config: { effort: "low" }, messages: [{ role: "user", content: prompt }] }),
    text: r => r.stop_reason === "refusal" ? "" : (r.content ?? []).filter(b => b.type === "text").map(b => b.text).join("")
  },
  sakura: {
    name: "さくらのAI Engine", keyName: "アカウントトークン", hint: "「UUID:シークレット」の形の文字列", get: "https://secure.sakura.ad.jp/ai/", base: "https://api.ai.sakura.ad.jp/v1",
    models: [["gpt-oss-120b", "gpt-oss-120b（標準）"]],
    headers: key => ({ authorization: "Bearer " + key }),
    path: "/chat/completions",
    body: (model, prompt) => ({ model, max_tokens: 3000, messages: [{ role: "user", content: prompt }], ...(model.startsWith("gpt-oss") ? { reasoning_effort: "low" } : {}) }),
    text: r => (r.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "")
  }
};

async function call(s, key, path, body) {
  let r;
  try {
    r = await fetch(s.base + path, { method: body ? "POST" : "GET", headers: { ...s.headers(key), ...(body ? { "content-type": "application/json" } : {}) }, body: body && JSON.stringify(body), credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal: AbortSignal.timeout(60000) });
  } catch { throw fail("error"); }
  if (r.ok) return r.json().catch(() => { throw fail("error"); });
  const type = (await r.json().catch(() => null))?.error?.type;
  throw fail(r.status === 401 || r.status === 403 ? "key" : r.status === 402 || type === "billing_error" ? "credit" : r.status === 429 || r.status === 529 ? "busy" : r.status === 404 ? "model" : "error", r.status);
}

const read = () => { for (const s of [sessionStorage, localStorage]) try { const v = JSON.parse(s.getItem(SLOT)); if (v) return { ...v, keep: s === localStorage }; } catch { /* 読めないときは、設定なしとみなす */ } return null; };
function wipe() { for (const s of [sessionStorage, localStorage]) try { s.removeItem(SLOT); } catch { /* 保存できない環境では、消すものもない */ } }

export function connectAPI() {
  let conf = null; try { conf = read(); } catch { /* 保存できない環境 */ }
  const now = () => SERVICES[conf?.service];
  return {
    get label() { return now()?.name ?? "AI"; },
    notice: "自由な言葉で話すには、ClaudeかさくらのAI EngineのAPIキーが要ります。なくても、用意された返事で最後まで遊べます。",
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
        const ids = ((await call(s, key, "/models")).data ?? []).map(m => m.id);
        if (ids.length && service === "sakura" && !ids.includes(model)) throw Object.assign(fail("model"), { ids: ids.filter(i => !/whisper|embed|e5|tts|rerank/i.test(i)) });
        conf = { service, key, model, keep }; wipe();
        try { (keep ? localStorage : sessionStorage).setItem(SLOT, JSON.stringify({ service, key, model })); } catch { /* 覚えられなくても、開いているあいだは使える */ }
      },
      forget() { conf = null; wipe(); }
    }
  };
}
