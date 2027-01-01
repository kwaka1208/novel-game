// 4作品で共通のバージョン。手では書きかえず、python3 tools/version.py で上げる
export const VERSION = "2027.01.02-2";
// 中身の印: e0bd7c0a2f61
// claude.ai の中で開かれているか
export const onClaude = !!window.claude || /(^|\.)(claude\.ai|claudeusercontent\.com)$/.test(location.hostname);
