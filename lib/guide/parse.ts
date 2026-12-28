/**
 * Turns a step-by-step coding guide written in Markdown (content/feedback-guide.md)
 * into phases and exercises for the guide page.
 *
 * The Markdown follows a fixed pattern:
 *   "Phase N Exercises A–B", "## Title", description, "Builds" + value, "Checkpoint" + value
 *   "Exercise N", "### Title", a tag line, then the exercise text,
 *   "Hint" + bullets, "Solution and explanation" + code and "#### Explanation",
 *   "- [ ] Mark exercise N as done".
 */

export type Block =
  | { t: "h"; level: number; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "code"; code: string; caption?: string }
  | { t: "callout"; text: string };

export interface Exercise {
  n: number;
  title: string;
  file: string;
  tags: string[];
  body: Block[];
  hint: Block[];
  solution: Block[];
}

export interface Phase {
  n: number;
  label: string;
  title: string;
  description: string;
  builds: string;
  checkpoint: string;
  exercises: Exercise[];
}

export interface Guide {
  title: string;
  intro: Block[];
  phases: Phase[];
  outro: string;
}

type Raw = Block | { t: "task" };

const TAGS = ["Error handling", "Best practice", "Accessibility", "Responsive", "Validation", "JavaScript", "HTML", "CSS", "API"];

/** Splits Markdown into simple blocks: headings, paragraphs, lists, code fences, task items. */
function tokenize(lines: string[]): Raw[] {
  const out: Raw[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) out.push({ t: "p", text: para.join(" ") });
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) {
      flush();
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      out.push({ t: "code", code: code.join("\n") });
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      flush();
      out.push({ t: "h", level: heading[1].length, text: heading[2].trim() });
      continue;
    }
    if (/^- \[[ x]\]/.test(line)) {
      flush();
      out.push({ t: "task" });
      continue;
    }
    const item = /^(-|\d+\.)\s+(.*)$/.exec(line);
    if (item) {
      flush();
      const kind = item[1] === "-" ? "ul" : "ol";
      // Continuation lines are indented; a two-space line ending is a line break.
      let text = item[2].replace(/\s{2,}$/, "");
      while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1])) text += "\n" + lines[++i].trim();
      const last = out[out.length - 1];
      if (last && last.t === kind) last.items.push(text);
      else out.push({ t: kind, items: [text] });
      continue;
    }
    if (line.trim() === "") flush();
    else para.push(line.trim());
  }
  flush();
  return out;
}

/**
 * Tidies one exercise section: a short line right before a code block becomes its caption,
 * and "Expected result" followed by text becomes a checkpoint callout (the export repeats it twice).
 */
function tidy(blocks: Block[]): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const next = blocks[i + 1];
    const isExpected = (b.t === "p" || b.t === "h") && b.text === "Expected result";
    if (isExpected && next?.t === "p") {
      out.push({ t: "callout", text: next.text });
      i++;
      while (blocks[i + 1]?.t === "p" && (blocks[i + 1] as { text: string }).text === next.text) i++;
      continue;
    }
    if (b.t === "p" && next?.t === "code" && b.text.length < 120 && !b.text.endsWith(".")) {
      out.push({ ...next, caption: b.text });
      i++;
      continue;
    }
    out.push(b);
  }
  return out;
}

function splitTags(line: string): { file: string; tags: string[] } {
  let rest = line.trim();
  const tags: string[] = [];
  for (let found = true; found; ) {
    found = false;
    for (const tag of TAGS) {
      if (rest.endsWith(" " + tag)) {
        tags.unshift(tag);
        rest = rest.slice(0, -tag.length - 1).trim();
        found = true;
      }
    }
  }
  return { file: rest, tags };
}

const text = (b: Raw | undefined) => (b && (b.t === "p" || b.t === "h") ? b.text : "");

export function parseGuide(markdown: string): Guide {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const title = lines[0].trim();
  const start = lines.findIndex((l) => l.startsWith("# "));
  const raw = tokenize(lines.slice(start));

  const intro: Block[] = [];
  const phases: Phase[] = [];
  let outro = "";
  let exercise: Exercise | null = null;
  let section: "body" | "hint" | "solution" = "body";

  for (let i = 0; i < raw.length; i++) {
    const b = raw[i];
    const phaseLabel = b.t === "p" ? /^Phase (\d+) (Exercises? .+)$/.exec(b.text) : null;
    const exerciseLabel = b.t === "p" ? /^Exercise (\d+)$/.exec(b.text) : null;

    if (phaseLabel) {
      // Phase N, "## Title", description, then "Builds"/"Checkpoint" pairs.
      const phase: Phase = { n: Number(phaseLabel[1]), label: phaseLabel[2], title: text(raw[i + 1]), description: text(raw[i + 2]), builds: "", checkpoint: "", exercises: [] };
      i += 2;
      while (text(raw[i + 1]) === "Builds" || text(raw[i + 1]) === "Checkpoint") {
        if (text(raw[i + 1]) === "Builds") phase.builds = text(raw[i + 2]);
        else phase.checkpoint = text(raw[i + 2]);
        i += 2;
      }
      phases.push(phase);
      exercise = null;
    } else if (exerciseLabel && phases.length) {
      const { file, tags } = splitTags(text(raw[i + 2]));
      exercise = { n: Number(exerciseLabel[1]), title: text(raw[i + 1]), file, tags, body: [], hint: [], solution: [] };
      phases[phases.length - 1].exercises.push(exercise);
      section = "body";
      i += 2;
    } else if (b.t === "task") {
      exercise = null;
    } else if (b.t === "h" && b.level === 2 && b.text.startsWith("You")) {
      outro = b.text;
    } else if (exercise) {
      if (b.t === "p" && b.text === "Hint") section = "hint";
      else if (b.t === "p" && b.text === "Solution and explanation") section = "solution";
      else exercise[section].push(b);
    } else if (!phases.length) {
      intro.push(b);
    }
  }

  for (const phase of phases) {
    for (const ex of phase.exercises) {
      ex.body = tidy(ex.body);
      ex.hint = tidy(ex.hint);
      ex.solution = tidy(ex.solution);
    }
  }
  return { title, intro: tidy(intro), phases, outro };
}
