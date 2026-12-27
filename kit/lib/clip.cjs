// Text cuts at a length limit, never through an emoji: half a surrogate pair is broken text (a mail, Slack and the
// apps show a broken character; strict JSON readers refuse it). The kit's and the desktop app's copy of
// shared/text/clip.ts (the app ships only electron/, the kit runs without the repository; the phone apps' Create my
// server bundle carries it too, scripts/phonesetup-bundle.mjs): kit/lib/clip.cjs and electron/clip.cjs are the same,
// byte for byte (kit/test/clip.test.mjs). No dependencies, CommonJS so .mjs and .cjs files both load it. A text cut by
// UTF-16 units in kit/ or electron/ uses it instead of slice; a cut by characters ([...s].slice) needs none.

/** The first `n` UTF-16 units of `s`, one fewer when `n` would split a surrogate pair. */
const clip = (s, n) => {
  if (s.length <= n) return s
  const c = s.charCodeAt(n - 1)
  return s.slice(0, n > 0 && c >= 0xd800 && c <= 0xdbff ? n - 1 : n)
}

/** The last `n` UTF-16 units of `s`: a low surrogate left at the start by the cut goes. */
const clipEnd = (s, n) => s.slice(-n).replace(/^[\uDC00-\uDFFF]/, '')

/** `s` cut to at most `n` units with "…" as the last one when it was longer. */
const clipDots = (s, n) => (s.length <= n ? s : `${clip(s, n - 1)}…`)

module.exports = { clip, clipEnd, clipDots }
