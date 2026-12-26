// What a community module may say, checked the same way in four places: here when the site is built, on the
// page where one is sent, in api/contact.mjs when it arrives, and by its author (github.com/etere-ai/modules has a copy).
// The app has the same rules in Etere/Market/MarketModule.swift.

/// Comments and trailing commas out, text inside quotes left alone.
export function plain(text) {
  let out = "";
  for (let i = 0; i < text.length;) {
    const two = text.slice(i, i + 2);
    if (text[i] === '"') {
      let end = i + 1;
      while (end < text.length && text[end] !== '"') end += text[end] === "\\" ? 2 : 1;
      out += text.slice(i, end + 1);
      i = end + 1;
    } else if (two === "//") {
      while (i < text.length && text[i] !== "\n") i++;
    } else if (two === "/*") {
      const end = text.indexOf("*/", i + 2);
      i = end < 0 ? text.length : end + 2;
    } else if (text[i] === "," && /^,(\s|\/\/[^\n]*(\n|$)|\/\*[\s\S]*?\*\/)*[\]}]/.test(text.slice(i))) {
      i++;
    } else out += text[i++];
  }
  return out;
}

const MODES = ["usb", "lsb", "am", "sam", "fm", "cw"];
const LOOKS = ["list", "map", "clock", "bands", "dial"];
const whole = (x, low, high) => Number.isInteger(x) && x >= low && x <= high;
const size = (x) => [...x].length;
const words = (x, most) => {
  const said = typeof x === "string" ? [x] : x && typeof x === "object" && !Array.isArray(x) ? Object.values(x) : [];
  return said.length > 0 && said.every((s) => typeof s === "string" && s && size(s) <= most);
};
export function span(text) {
  const m = /^(\d\d):(\d\d)-(\d\d):(\d\d)$/.exec(text);
  if (!m) return null;
  const [a, b, c, d] = m.slice(1).map(Number);
  const begins = a * 60 + b, ends = c * 60 + d;
  return b < 60 && d < 60 && begins <= 1440 && ends <= 1440 && begins !== ends ? { begins, ends } : null;
}

/// The first thing wrong with a module, or null.
export function fault(m) {
  if (!m || typeof m !== "object" || Array.isArray(m)) return "the file must be one object";
  if (m.format !== 1) return "format must be 1";
  if (typeof m.id !== "string" || !/^[a-z0-9][a-z0-9-]{1,39}$/.test(m.id)) return "id: small letters, digits and hyphens, 2 to 40";
  if (!words(m.name, 20)) return "name: 1 to 20 characters";
  if (typeof m.author !== "string" || !m.author || size(m.author) > 40) return "author: 1 to 40 characters";
  if (typeof m.version !== "string" || !/^\d{1,4}(\.\d{1,4}){0,2}$/.test(m.version)) return 'version: like "1.0"';
  if (!words(m.summary, 160)) return "summary: 1 to 160 characters";
  if (m.price !== undefined && m.price !== 0) return "price: only 0 for now";
  if (m.look !== undefined && !LOOKS.includes(m.look)) return "look: list, map, clock, bands or dial";
  if (!Array.isArray(m.pages) || !whole(m.pages.length, 1, 8)) return "pages: 1 to 8";
  for (const [p, page] of m.pages.entries()) {
    if (!words(page?.title, 14)) return `pages[${p}].title: 1 to 14 characters`;
    if (!Array.isArray(page.rows) || !whole(page.rows.length, 1, 60)) return `pages[${p}].rows: 1 to 60`;
    if (page.cycle !== undefined && !(typeof page.cycle === "number" && page.cycle >= 2 && page.cycle <= 3600 && Number.isInteger(86_400 / page.cycle))) return `pages[${p}].cycle: seconds that divide a day`;
    if (m.look === "bands" && page.rows.length > 12) return `pages[${p}].rows: 12 at most with look bands`;
    for (const [r, row] of page.rows.entries()) {
      const here = `pages[${p}].rows[${r}]`;
      if (!words(row?.name, 40)) return `${here}.name: 1 to 40 characters`;
      if (row.note !== undefined && !words(row.note, 60)) return `${here}.note: 1 to 60 characters`;
      if (typeof row.khz !== "number" || !(row.khz >= 10 && row.khz <= 2_000_000)) return `${here}.khz: 10 to 2000000`;
      if (row.mode !== undefined && !MODES.includes(String(row.mode).toLowerCase())) return `${here}.mode: usb, lsb, am, sam, fm or cw`;
      if (row.utc !== undefined && !(Array.isArray(row.utc) && row.utc.length && row.utc.every((x) => typeof x === "string" && span(x)))) return `${here}.utc: like ["07:30-22:00"]`;
      if (row.at !== undefined && !(Array.isArray(row.at) && row.at.length === 2 && row.at.every(Number.isFinite) && Math.abs(row.at[0]) <= 90 && Math.abs(row.at[1]) <= 180)) return `${here}.at: [latitude, longitude]`;
      if (m.look === "map" && !row.at) return `${here}.at: look map needs [latitude, longitude]`;
      if (row.every !== undefined) {
        if (!whole(row.every, 2, 86_400) || 86_400 % row.every) return `${here}.every: seconds that divide a day`;
        if (row.from !== undefined && !whole(row.from, 0, row.every - 1)) return `${here}.from: 0 to every`;
        if (row.for !== undefined && !whole(row.for, 1, row.every)) return `${here}.for: 1 to every`;
      } else if (row.from !== undefined || row.for !== undefined) return `${here}: from and for need every`;
    }
  }
  return null;
}

/// { module } or { fault } of a file's text.
export function read(text) {
  if (new TextEncoder().encode(text).length > 100_000) return { fault: "the file is larger than 100 kB" };
  let module;
  try { module = JSON.parse(plain(text)); } catch { return { fault: "this is not valid JSON" }; }
  const what = fault(module);
  return what ? { fault: what } : { module };
}

// node check.mjs module.json
if (typeof process !== "undefined" && process.argv?.[1]?.endsWith("check.mjs")) {
  const { readFileSync } = await import("node:fs");
  const { module, fault: what } = read(readFileSync(process.argv[2] ?? "module.json", "utf8"));
  console.log(what ? `not yet: ${what}` : `ok: ${module.id} ${module.version}, ready to be sent`);
  process.exitCode = what ? 1 : 0;
}
