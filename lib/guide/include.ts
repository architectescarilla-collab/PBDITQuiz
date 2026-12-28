import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Fills a guide's code references from real project files, so the code shown
 * always matches the project line for line:
 *   {{code path a-b}}         lines a to b, captioned "path, lines a–b"
 *   {{code path a-b | note}}  the same, with " · note" after the caption
 *   {{file path}}             the whole file
 *   {{total-lines}}           total line count of every file referenced
 * HTML comments are removed. A bad path or range throws, failing the build.
 */
export function expandIncludes(markdown: string, baseDir: string): string {
  const cache = new Map<string, string[]>();
  const read = (file: string) => {
    if (!cache.has(file)) {
      const text = readFileSync(path.join(baseDir, file), "utf8").replace(/\r\n/g, "\n").replace(/\n$/, "");
      cache.set(file, text.split("\n"));
    }
    return cache.get(file)!;
  };

  const out = markdown
    .replace(/<!--[\s\S]*?-->\n?/g, "")
    .replace(/^\{\{(code|file) ([^\s}|]+)(?: (\d+)-(\d+))?(?: \| ([^}]+))?\}\}$/gm, (match, kind, file, a, b, note) => {
      const lines = read(file);
      const from = kind === "file" ? 1 : Number(a);
      const to = kind === "file" ? lines.length : Number(b);
      if (!(from >= 1 && to >= from && to <= lines.length)) {
        throw new Error(`Guide reference ${match}: ${file} has ${lines.length} lines`);
      }
      const code = lines.slice(from - 1, to).join("\n").replace(/\n+$/, "");
      const caption = `${file}, lines ${from}–${to}${kind === "file" ? " · the whole file" : ""}${note ? ` · ${note.trim()}` : ""}`;
      return `${caption}\n\n\`\`\`\n${code}\n\`\`\``;
    });

  const total = [...cache.values()].reduce((sum, lines) => sum + lines.length, 0);
  return out.replace(/\{\{total-lines\}\}/g, total.toLocaleString("en-US"));
}
