"use client";

import { Fragment, useEffect, useState } from "react";
import type { Block, Exercise, Guide } from "@/lib/guide/parse";

const STORAGE_KEY = "feedback-guide:v2:done"; // v2: 17 exercises, one per file

/** Inline Markdown: `code`, **bold** and [links](#anchor). */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
          return (
            <strong key={i}>
              <Inline text={part.slice(2, -2)} />
            </strong>
          );
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link)
          return (
            <a key={i} href={link[2]}>
              <Inline text={link[1]} />
            </a>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function CodeBlock({ code, caption }: { code: string; caption?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  return (
    <figure className="fg-code">
      <figcaption>
        <span>{caption ?? "Code"}</span>
        <button type="button" onClick={copy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h":
            return b.level <= 2 ? (
              <h2 key={i} className="fg-sub">
                <Inline text={b.text} />
              </h2>
            ) : (
              <h4 key={i} className="fg-label">
                <Inline text={b.text} />
              </h4>
            );
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "ul":
          case "ol": {
            const List = b.t;
            return (
              <List key={i}>
                {b.items.map((item, j) => (
                  <li key={j}>
                    {item.split("\n").map((line, k) => (
                      <Fragment key={k}>
                        {k > 0 && <br />}
                        <Inline text={line} />
                      </Fragment>
                    ))}
                  </li>
                ))}
              </List>
            );
          }
          case "code":
            return <CodeBlock key={i} code={b.code} caption={b.caption} />;
          case "callout":
            return (
              <div key={i} className="fg-callout">
                <span aria-hidden>🏁</span>
                <p>
                  <Inline text={b.text} />
                </p>
              </div>
            );
        }
      })}
    </>
  );
}

function ExerciseCard({ ex, done, onToggle, next }: { ex: Exercise; done: boolean; onToggle: () => void; next?: number }) {
  return (
    <article id={`ex-${ex.n}`} className={`fg-ex${done ? " is-done" : ""}`}>
      <header>
        <p className="fg-eyebrow">
          Exercise {ex.n}
          {done && <span className="fg-done-badge">✓ Done</span>}
        </p>
        <h3>{ex.title}</h3>
        <p className="fg-tags">
          <span className="fg-file">{ex.file}</span>
          {ex.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
      </header>
      <Blocks blocks={ex.body} />
      {ex.hint.length > 0 && (
        <details className="fg-hint">
          <summary>💡 Stuck? Open the hint</summary>
          <div>
            <Blocks blocks={ex.hint} />
          </div>
        </details>
      )}
      {ex.solution.length > 0 && (
        <details className="fg-solution">
          <summary>🔑 Solution and explanation</summary>
          <div>
            <Blocks blocks={ex.solution} />
          </div>
        </details>
      )}
      <footer>
        <button type="button" className="fg-done-btn" aria-pressed={done} onClick={onToggle}>
          {done ? "✓ Done (tap to undo)" : "Mark exercise as done"}
        </button>
        {next && <a href={`#ex-${next}`}>Next: Exercise {next} →</a>}
      </footer>
    </article>
  );
}

function Toc({ guide, done, active }: { guide: Guide; done: Set<number>; active: number | null }) {
  return (
    <ol className="fg-toc-list">
      {guide.phases.map((p) => (
        <li key={p.n}>
          <a href={`#phase-${p.n}`} className="fg-toc-phase">
            <span>Phase {p.n}</span> {p.title}
          </a>
          <ol>
            {p.exercises.map((ex) => (
              <li key={ex.n}>
                <a href={`#ex-${ex.n}`} className={active === ex.n ? "is-active" : undefined}>
                  <span className={`fg-toc-dot${done.has(ex.n) ? " is-done" : ""}`} aria-hidden>
                    {done.has(ex.n) ? "✓" : ex.n}
                  </span>
                  {ex.title}
                  {done.has(ex.n) && <span className="fg-sr"> (done)</span>}
                </a>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden>
      <rect x="4" y="6" width="48" height="36" rx="6" fill="#1d3557" />
      <path d="M16 42 L16 54 L28 42 Z" fill="#1d3557" />
      <rect x="13" y="16" width="30" height="4" rx="2" fill="#f4d35e" />
      <rect x="13" y="25" width="22" height="4" rx="2" fill="#ffffff" />
      <circle cx="52" cy="44" r="9" fill="#2a9d8f" />
      <path d="M48 44 l3 3 l5 -6" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GuideView({ guide }: { guide: Guide }) {
  const exercises = guide.phases.flatMap((p) => p.exercises);
  const total = exercises.length;
  const [done, setDone] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);

  // Progress is saved in this browser only.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(new Set(saved.filter((n) => typeof n === "number")));
    } catch {
      /* storage unavailable: start fresh */
    }
  }, []);

  const save = (next: Set<number>) => {
    setDone(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* storage unavailable: keep in memory */
    }
  };
  const toggle = (n: number) => {
    const next = new Set(done);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    save(next);
  };

  // Highlight the exercise being read in the contents list.
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".fg-ex");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(Number(visible[0].target.id.replace("ex-", "")));
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const count = done.size;
  const nextUp = exercises.find((ex) => !done.has(ex.n));

  return (
    <div className="fg">
      {/* Fonts used by the Feedback Desk project itself */}
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap"
      />

      <header className="fg-top">
        <div className="fg-top-inner">
          <a href="#top" className="fg-brand">
            <Logo />
            <span>{guide.title}</span>
          </a>
          <div className="fg-progress" aria-live="polite">
            <span>
              <strong>{count}</strong> of {total} done
            </span>
            <div className="fg-bar" aria-hidden>
              <div style={{ width: `${(count / total) * 100}%` }} />
            </div>
          </div>
        </div>
      </header>

      <div className="fg-layout" id="top">
        <aside className="fg-toc" aria-label="Contents">
          <p className="fg-toc-title">Contents</p>
          <Toc guide={guide} done={done} active={active} />
          {count > 0 && (
            <button type="button" className="fg-reset" onClick={() => confirm("Clear your progress?") && save(new Set())}>
              Reset progress
            </button>
          )}
        </aside>

        <main className="fg-main">
          <section className="fg-intro">
            <Blocks blocks={guide.intro} />
            {nextUp && (
              <a className="fg-cta" href={`#ex-${nextUp.n}`}>
                {count === 0 ? "Start with Exercise 1 →" : `Continue: Exercise ${nextUp.n} →`}
              </a>
            )}
          </section>

          <details className="fg-toc-mobile">
            <summary>
              Contents · {count} of {total} done
            </summary>
            <Toc guide={guide} done={done} active={active} />
          </details>

          {guide.phases.map((p) => (
            <section key={p.n} id={`phase-${p.n}`} className="fg-phase">
              <header className="fg-phase-head">
                <p className="fg-eyebrow">
                  Phase {p.n} · {p.label}
                </p>
                <h2>{p.title}</h2>
                <p>
                  <Inline text={p.description} />
                </p>
                <dl>
                  {p.builds && (
                    <div>
                      <dt>Builds</dt>
                      <dd>
                        <Inline text={p.builds} />
                      </dd>
                    </div>
                  )}
                  {p.checkpoint && (
                    <div>
                      <dt>Checkpoint</dt>
                      <dd>
                        <Inline text={p.checkpoint} />
                      </dd>
                    </div>
                  )}
                </dl>
              </header>
              {p.exercises.map((ex) => {
                const idx = exercises.indexOf(ex);
                return <ExerciseCard key={ex.n} ex={ex} done={done.has(ex.n)} onToggle={() => toggle(ex.n)} next={exercises[idx + 1]?.n} />;
              })}
            </section>
          ))}

          {guide.outro && (
            <section className="fg-outro">
              <p aria-hidden className="fg-outro-icon">
                🎉
              </p>
              <h2>{guide.outro}</h2>
              <p>
                {count === total
                  ? "Every exercise is marked done. Your three files now match the finished project."
                  : `${count} of ${total} exercises marked done so far.`}
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
