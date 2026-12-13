export interface Parsed {
  data: Record<string, string>;
  body: string;
}

/** Minimal `key: value` front matter reader. Empty values stay empty strings. */
export function parseFrontmatter(src: string): Parsed {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) return { data: {}, body: src };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (/^(".*"|'.*')$/.test(val)) val = val.slice(1, -1);
    data[key] = val;
  }
  return { data, body: m[2] };
}
