/**
 * Sandigan ng Kabataan — Starter React/Next.js components
 * --------------------------------------------------------
 * Drop-in TSX-ready components for the production migration.
 * Tailwind classes follow the same design tokens as the MVP HTML.
 *
 * Suggested file split (when you Next.js-ify):
 *   components/ui/{Card,Modal,Accordion,Tabs,Pill,Toast}.tsx
 *   components/domain/{StakeholderMap,Pathfinder,Timeline,GroundCard,QuizModule,MythFact}.tsx
 *   app/page.tsx                       (homepage starter at the bottom of this file)
 *   app/file-a-complaint/page.tsx      (interactive complaint guide starter)
 *
 * Conventions:
 *   - Plain JSX in this file for portability. Add TS types when you migrate.
 *   - Data fetched from /content/primer/*.json via React Server Components.
 *   - Progress persistence handled by useProgress() hook (localStorage now,
 *     Supabase later).
 */

import React, { useEffect, useMemo, useState, useCallback } from "react";

/* ============================================================
   PRIMITIVES — Card, Modal, Accordion, Tabs, Pill, Toast
============================================================ */

export function Pill({ children, tone = "white", className = "" }) {
  const tones = {
    white: "bg-white",
    sun: "bg-[#FFD23F]",
    ink: "bg-[#0B1020] text-[#FFD23F]",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border-2 border-[#0B1020] font-bold text-xs uppercase tracking-wider ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function Card({ chip, title, children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`text-left bg-white border-4 border-[#0B1020] rounded-3xl p-6 shadow-[8px_8px_0_0_#0B1020] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_#0B1020] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[4px_4px_0_0_#0B1020] transition-all ${className}`}
    >
      {chip ? <Pill tone="sun" className="mb-3">{chip}</Pill> : null}
      <h3 className="font-extrabold text-2xl mb-2 tracking-tight">{title}</h3>
      <div className="text-[#0B1020]/75">{children}</div>
    </button>
  );
}

export function Modal({ open, onClose, chip, title, cite, children, actions = [] }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 grid place-items-center p-4 bg-[#0B1020]/60 backdrop-blur-sm"
    >
      <div className="bg-white border-4 border-[#0B1020] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-[8px_8px_0_0_#0B1020]">
        <div className="sticky top-0 bg-white border-b-4 border-[#0B1020] p-4 flex items-center justify-between">
          <Pill tone="sun">{chip}</Pill>
          <button onClick={onClose} className="px-3 py-1.5 rounded-lg border-2 border-[#0B1020] bg-[#0B1020] text-[#FFD23F] font-bold">
            Close ✕
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">{title}</h3>
          <div className="text-[#0B1020]/85 prose max-w-none">{children}</div>
          {cite ? <p className="text-xs text-[#3A4570] mt-5"><strong>Source:</strong> {cite}</p> : null}
          {actions.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {actions.map((a, i) => (
                <button
                  key={i}
                  onClick={a.onClick}
                  className={`px-4 py-2 rounded-xl font-bold border-2 border-[#0B1020] shadow-[4px_4px_0_0_#0B1020] ${a.className || "bg-white"}`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={i} className="bg-[#FFF8E7] border-4 border-[#0B1020] rounded-2xl shadow-[4px_4px_0_0_#0B1020]">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="w-full text-left p-5 flex items-center justify-between gap-3"
          >
            <span className="font-bold text-lg">{it.title}</span>
            <span className="text-2xl font-bold">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <div className="px-5 pb-5">{it.body}</div>}
        </div>
      ))}
    </div>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`px-4 py-2 rounded-full border-2 border-[#0B1020] font-bold text-sm shadow-[4px_4px_0_0_#0B1020] ${
            value === t.key ? "bg-[#0B1020] text-[#FFD23F]" : "bg-white"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ============================================================
   DOMAIN — StakeholderMap, Pathfinder, Timeline, GroundCard,
            QuizModule, MythFact
============================================================ */

export function StakeholderMap({ data }) {
  const tabs = [
    { key: "liable", label: "Who may be liable" },
    { key: "file", label: "Who may file" },
    { key: "auth", label: "Disciplinary authority" },
  ];
  const [tab, setTab] = useState("liable");
  const pane = data[tab];
  return (
    <div>
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      <div className="mt-4">
        <h3 className="text-2xl font-extrabold">{pane.chip}</h3>
        <p className="text-[#0B1020]/75 mb-5">{pane.desc}</p>
        <div className="grid md:grid-cols-3 gap-5">
          {pane.items.map((it, i) => (
            <div key={i} className="bg-white border-4 border-[#0B1020] rounded-3xl p-5 shadow-[8px_8px_0_0_#0B1020]">
              <div className="font-extrabold text-lg mb-2">{it.name}</div>
              <p className="text-sm text-[#0B1020]/80">{it.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Pathfinder({ questions, results }) {
  const [history, setHistory] = useState([]);
  const [current, setCurrent] = useState(questions[0].id);

  const isResult = current.startsWith("r_");
  const q = questions.find((x) => x.id === current);
  const r = results[current];

  const choose = (next) => { setHistory((h) => [...h, current]); setCurrent(next); };
  const back = () => { setHistory((h) => { const c = [...h]; const last = c.pop(); if (last) setCurrent(last); return c; }); };
  const reset = () => { setHistory([]); setCurrent(questions[0].id); };

  return (
    <div className="bg-white border-4 border-[#FFD23F] rounded-3xl p-6 shadow-[8px_8px_0_0_#0B1020]">
      <div className="flex items-center gap-2 mb-5">
        {Array.from({ length: history.length + 1 }).map((_, i) => (
          <span key={i} className="w-3.5 h-3.5 rounded-full bg-[#FFD23F] border-2 border-[#0B1020]" />
        ))}
        <span className="ml-2 text-xs font-bold text-[#3A4570] uppercase tracking-widest">
          {isResult ? "Result" : `Step ${history.length + 1}`}
        </span>
      </div>

      {!isResult && q && (
        <>
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-5 leading-tight">{q.q}</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {q.answers.map((a, i) => (
              <button
                key={i}
                onClick={() => choose(a.next)}
                className="text-left bg-white border-4 border-[#0B1020] rounded-2xl p-4 font-bold shadow-[4px_4px_0_0_#0B1020] hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                {a.label}
              </button>
            ))}
          </div>
        </>
      )}

      {isResult && r && (
        <div className="bg-[#FFD23F] border-4 border-[#0B1020] rounded-3xl p-6 shadow-[8px_8px_0_0_#0B1020]">
          <Pill tone="white">Recommended authority</Pill>
          <h4 className="text-2xl font-extrabold mt-2">{r.title}</h4>
          <p className="mt-2 text-[#0B1020]/85">{r.body}</p>
          <p className="mt-3 text-xs"><strong>Basis:</strong> {r.cite}</p>
          <div className="mt-3 p-3 bg-white border-2 border-[#0B1020] rounded-xl text-sm">
            <strong>Tip:</strong> {r.tip}
          </div>
        </div>
      )}

      <div className="mt-6 flex justify-between">
        <button onClick={back} disabled={history.length === 0} className="px-4 py-2 rounded-xl border-2 border-[#0B1020] bg-white font-bold shadow-[4px_4px_0_0_#0B1020] disabled:opacity-50">← Back</button>
        <button onClick={reset} className="px-4 py-2 rounded-xl border-2 border-[#0B1020] bg-[#FFD23F] font-bold shadow-[4px_4px_0_0_#0B1020]">Restart</button>
      </div>
    </div>
  );
}

export function Timeline({ items }) {
  return (
    <div className="relative overflow-x-auto pb-4">
      <div className="absolute left-0 right-0 top-1/2 h-1 bg-[#0B1020]" />
      <div className="relative flex gap-6 min-w-max px-2 py-12">
        {items.map((t, i) => (
          <div key={i} className="relative w-72 sm:w-80 shrink-0">
            <div className="absolute left-1/2 -translate-x-1/2 -top-3 w-6 h-6 rounded-full bg-[#FFD23F] border-4 border-[#0B1020]" />
            <div className="bg-white border-4 border-[#0B1020] rounded-2xl p-4 shadow-[8px_8px_0_0_#0B1020] mt-8">
              <Pill tone="sun" className="mb-2">{t.tag}</Pill>
              <div className="font-extrabold text-lg leading-tight">{t.title}</div>
              <p className="text-sm text-[#0B1020]/80 mt-2">{t.body}</p>
              <p className="text-[11px] text-[#3A4570] mt-2"><strong>Basis:</strong> {t.cite}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GroundCard({ ground, onOpen }) {
  return (
    <Card chip={ground.tag.includes("any") ? "Any SK Official" : "Pederasyon"} title={ground.title} onClick={() => onOpen(ground)}>
      <p className="text-sm">{ground.brief}</p>
    </Card>
  );
}

export function QuizModule({ questions }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(new Set());
  const [picked, setPicked] = useState(null);

  if (idx >= questions.length) {
    const pct = Math.round((score / questions.length) * 100);
    const badge = pct >= 90 ? "Pananagutan champion" : pct >= 70 ? "Pananagutan pro" : pct >= 50 ? "On your way" : "Pananagutan apprentice";
    return (
      <div className="bg-white border-4 border-[#0B1020] rounded-3xl p-8 shadow-[8px_8px_0_0_#0B1020] text-center">
        <Pill tone="sun">Result</Pill>
        <div className="text-6xl font-extrabold mt-3">{score} / {questions.length}</div>
        <div className="text-2xl font-bold mt-2">{badge}</div>
        <button
          onClick={() => { setIdx(0); setScore(0); setAnswered(new Set()); setPicked(null); }}
          className="mt-5 px-5 py-3 rounded-2xl border-2 border-[#0B1020] bg-[#0B1020] text-[#FFD23F] font-bold shadow-[8px_8px_0_0_#0B1020]"
        >
          Retake
        </button>
      </div>
    );
  }

  const q = questions[idx];
  const onPick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a && !answered.has(idx)) setScore((s) => s + 1);
    setAnswered((a) => new Set(a).add(idx));
  };
  const next = () => { setIdx((i) => i + 1); setPicked(null); };

  return (
    <div className="bg-white border-4 border-[#0B1020] rounded-3xl p-8 shadow-[8px_8px_0_0_#0B1020]">
      <div className="flex items-center justify-between mb-4">
        <Pill tone="sun">Q{idx + 1} / {questions.length}</Pill>
        <span className="text-xs font-bold text-[#3A4570]">Score: {score}</span>
      </div>
      <h3 className="text-2xl sm:text-3xl font-extrabold mb-5">{q.q}</h3>
      <div className="grid gap-3">
        {q.opts.map((o, i) => {
          let state = "bg-white";
          if (picked !== null) {
            if (i === q.a) state = "bg-[#10B981] text-white";
            else if (i === picked) state = "bg-[#FF5A5F] text-white";
            else state = "bg-white opacity-55";
          }
          return (
            <button
              key={i}
              onClick={() => onPick(i)}
              className={`text-left p-4 rounded-2xl border-4 border-[#0B1020] font-bold shadow-[4px_4px_0_0_#0B1020] ${state}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-5 p-4 bg-[#FFF8E7] border-2 border-[#0B1020] rounded-xl text-sm">
          <strong>{picked === q.a ? "Correct." : "Not quite."}</strong> {q.why}
        </div>
      )}
      <div className="mt-5 flex justify-end">
        <button
          disabled={picked === null}
          onClick={next}
          className="px-4 py-2 rounded-xl border-2 border-[#0B1020] bg-[#0B1020] text-[#FFD23F] font-bold shadow-[4px_4px_0_0_#0B1020] disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export function MythFact({ items }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {items.map((m, i) => (
        <div key={i} className="border-4 border-[#0B1020] rounded-3xl overflow-hidden shadow-[8px_8px_0_0_#0B1020]">
          <div className="bg-gradient-to-b from-red-50 to-red-100 p-5 border-b-4 border-[#0B1020]">
            <Pill tone="ink" className="bg-[#FF5A5F] !text-white">Myth</Pill>
            <p className="font-bold text-lg mt-2">{m.myth}</p>
          </div>
          <div className="bg-gradient-to-b from-emerald-50 to-emerald-100 p-5">
            <Pill tone="ink" className="bg-[#10B981] !text-white">Fact</Pill>
            <p className="mt-2">{m.truth}</p>
            <p className="text-xs text-[#3A4570] mt-2"><strong>Basis:</strong> {m.cite}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   HOOKS — useProgress (localStorage; later: Supabase sync)
============================================================ */

export function useProgress(namespace = "sandigan-progress-v1") {
  const [state, setState] = useState({});
  useEffect(() => {
    try { setState(JSON.parse(localStorage.getItem(namespace) || "{}")); } catch {}
  }, [namespace]);

  const update = useCallback((patch) => {
    setState((s) => {
      const next = { ...s, ...patch };
      localStorage.setItem(namespace, JSON.stringify(next));
      return next;
    });
  }, [namespace]);

  const reset = useCallback(() => {
    localStorage.removeItem(namespace);
    setState({});
  }, [namespace]);

  return { state, update, reset };
}

/* ============================================================
   STARTER PAGE — Homepage (app/page.tsx)
============================================================ */

import foundationsData from "@/content/primer/foundations.json";
import lawsData from "@/content/primer/laws.json";
import stakeholdersData from "@/content/primer/stakeholders.json";

export default function HomePage() {
  const [open, setOpen] = useState(null);
  return (
    <main className="bg-[#FFF8E7] text-[#0B1020]">
      {/* Hero */}
      <section className="px-4 py-16 max-w-7xl mx-auto">
        <Pill tone="sun" className="mb-4">Civic-tech for the youth</Pill>
        <h1 className="text-5xl sm:text-7xl font-extrabold leading-[0.95] tracking-tight">
          Public office is a public trust.<br />
          And the youth?{" "}
          <span className="bg-[#0B1020] text-[#FFD23F] px-3 py-1 inline-block -rotate-1">We hold the line.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[#0B1020]/80">
          An interactive guide to <strong>pananagutan</strong> in youth governance — built on the GoodGovPH primer.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/learn/foundations" className="px-6 py-4 rounded-2xl border-2 border-[#0B1020] bg-[#0B1020] text-[#FFD23F] font-bold text-lg shadow-[8px_8px_0_0_#0B1020]">Start the journey →</a>
          <a href="/file-a-complaint" className="px-5 py-4 rounded-2xl border-2 border-[#0B1020] bg-white font-bold shadow-[4px_4px_0_0_#0B1020]">File a complaint</a>
        </div>
      </section>

      {/* Foundations preview */}
      <section className="px-4 py-16 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8">Foundations</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {foundationsData.map((f) => (
            <Card key={f.id} chip={f.chip} title={f.title} onClick={() => setOpen(f)}>
              <p>{f.teaser}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Stakeholders */}
      <section className="px-4 py-16 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8">Who's who</h2>
        <StakeholderMap data={stakeholdersData} />
      </section>

      <Modal
        open={!!open}
        onClose={() => setOpen(null)}
        chip={open?.chip}
        title={open?.title}
        cite={open?.cite}
        actions={[{ label: "Got it", onClick: () => setOpen(null), className: "bg-[#0B1020] text-[#FFD23F]" }]}
      >
        {open ? (
          <ul className="list-disc pl-5 space-y-2">
            {open.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        ) : null}
      </Modal>
    </main>
  );
}

/* ============================================================
   STARTER PAGE — Interactive complaint guide
   (app/file-a-complaint/page.tsx)
============================================================ */

import pathfinderData from "@/content/primer/pathfinder.json";
import stepsData from "@/content/primer/steps.json";

export function FileAComplaintPage() {
  const { state, update } = useProgress();
  const stepsDone = state.steps || {};
  return (
    <main className="bg-[#FFF8E7] text-[#0B1020]">
      <section className="bg-[#0B1020] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <Pill tone="sun" className="mb-4">Decision tree</Pill>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-[#FFD23F]">Where do I file?</h1>
          <p className="mt-3 max-w-2xl text-white/80">
            Answer one question at a time. We'll route you to the correct disciplinary authority based on the SK Reform Act and DILG–COMELEC–NYC JMC No. 01-17.
          </p>
        </div>
        <div className="max-w-3xl mx-auto mt-8 px-4">
          <Pathfinder questions={pathfinderData.questions} results={pathfinderData.results} />
        </div>
      </section>

      <section className="px-4 py-16 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8">How to file an administrative complaint</h2>
        <ol className="space-y-4">
          {stepsData.map((s) => {
            const done = !!stepsDone[s.n];
            return (
              <li key={s.n} className="bg-white border-4 border-[#0B1020] rounded-3xl p-5 shadow-[8px_8px_0_0_#0B1020]">
                <details open={!done}>
                  <summary className="flex items-start gap-4 cursor-pointer">
                    <div className="text-3xl font-extrabold w-12 h-12 grid place-items-center bg-[#FFD23F] border-4 border-[#0B1020] rounded-xl shrink-0">{s.n}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-xl font-extrabold">{s.title}</h4>
                        <span className={`text-xs font-bold ${done ? "text-emerald-700" : "text-[#3A4570]"}`}>
                          {done ? "✓ Done" : "Tap to expand"}
                        </span>
                      </div>
                    </div>
                  </summary>
                  <div className="mt-3 ml-16">
                    <p className="text-[#0B1020]/85">{s.body}</p>
                    <p className="text-xs text-[#3A4570] mt-2"><strong>Basis:</strong> {s.cite}</p>
                    <button
                      onClick={() => update({ steps: { ...stepsDone, [s.n]: !done } })}
                      className="mt-3 px-3 py-1.5 rounded-lg border-2 border-[#0B1020] bg-[#0B1020] text-[#FFD23F] font-bold text-sm shadow-[4px_4px_0_0_#0B1020]"
                    >
                      {done ? "Mark as not done" : "Mark as done"}
                    </button>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
