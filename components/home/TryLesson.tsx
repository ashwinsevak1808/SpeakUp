"use client";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  { q: "I waited for ___ hour.", options: ["a", "an", "the"], right: 1, why: "‘Hour’ starts with a vowel sound (the h is silent), so we say an hour." },
  { q: "She ___ to office every day.", options: ["go", "goes", "going"], right: 1, why: "With he, she or it in the present tense, add -s or -es: she goes." },
  { q: "I am good ___ English.", options: ["in", "at", "on"], right: 1, why: "We are good at a skill: good at English, good at cooking." },
];

/** A real, clickable mini-lesson on the home page: three questions with instant feedback. */
export function TryLesson() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUESTIONS.length;
  const cur = QUESTIONS[Math.min(i, QUESTIONS.length - 1)];

  const choose = (n: number) => {
    if (pick !== null) return;
    setPick(n);
    if (n === cur.right) setScore((s) => s + 1);
  };
  const next = () => { setPick(null); setI((v) => v + 1); };

  return (
    <div className="rounded-[1.75rem] bg-white p-5 shadow-2xl shadow-black/20 sm:p-7">
      <div className="mb-4 flex items-center justify-between text-xs text-muted">
        <span className="font-semibold text-brand-800">Try it · Question {Math.min(i + 1, 3)} of 3</span>
        <span className="rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-700">No sign-up needed</span>
      </div>
      <div className="mb-5 flex gap-1.5">
        {QUESTIONS.map((_, n) => <span key={n} className={cn("h-1.5 flex-1 rounded-full transition-colors", n < i || done ? "bg-brand-600" : n === i ? "bg-brand-300" : "bg-brand-100")} />)}
      </div>

      {done ? (
        <div className="py-4 text-center">
          <p className="font-display text-3xl font-bold text-brand-900">{score} / 3</p>
          <p className="mt-2 text-muted">{score === 3 ? "Great start! A full lesson is just like this, every day." : "Nice try. This is exactly what you will fix with one short lesson a day."}</p>
          <Link href="/signup" className="mt-5 inline-block rounded-full bg-brand-700 px-7 py-3.5 font-bold text-white transition-colors hover:bg-brand-800">Start lesson 1 free</Link>
          <button onClick={() => { setI(0); setScore(0); setPick(null); }} className="mt-3 block w-full text-sm font-medium text-brand-700 underline underline-offset-4">Try again</button>
        </div>
      ) : (
        <>
          <p className="font-display text-xl font-bold text-brand-900">{cur.q}</p>
          <div className="mt-3 grid gap-2 text-[15px]">
            {cur.options.map((o, n) => {
              const right = pick !== null && n === cur.right;
              const wrong = pick === n && n !== cur.right;
              return (
                <button key={o} onClick={() => choose(n)} disabled={pick !== null}
                  className={cn("flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-colors",
                    right ? "border-brand-600 bg-brand-50 font-semibold text-brand-900" : wrong ? "border-slate-400 bg-slate-50 text-muted line-through" : "border-line text-ink hover:border-brand-400 hover:bg-brand-50")}>
                  <span className={cn("grid h-5 w-5 place-items-center rounded-full text-[10px]", right ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-800")}>{right ? "✓" : wrong ? "✕" : ""}</span>{o}
                </button>
              );
            })}
          </div>
          {pick !== null && (
            <div className="mt-3">
              <p className="rounded-md border-l-4 border-brand-600 bg-brand-50 p-3 text-sm text-ink">{cur.why}</p>
              <button onClick={next} className="mt-3 w-full rounded-full bg-brand-700 py-3.5 font-bold text-white transition-colors hover:bg-brand-800">{i === 2 ? "See my score" : "Next question"}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
