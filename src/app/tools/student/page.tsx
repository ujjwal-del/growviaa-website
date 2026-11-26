"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const GPA_POINTS: Record<string, number> = { A: 4, B: 3, C: 2, D: 1, F: 0 };

export default function StudentToolPage() {
  const [grades, setGrades] = useState([{ grade: "A", credit: "3" }]);
  const [studied, setStudied] = useState("2");
  const gpa = useMemo(() => {
    let creditTotal = 0;
    let pointTotal = 0;
    grades.forEach((row) => {
      const credits = Number(row.credit);
      if (Number.isFinite(credits) && credits > 0) {
        creditTotal += credits;
        pointTotal += credits * (GPA_POINTS[row.grade] ?? 0);
      }
    });
    return creditTotal ? (pointTotal / creditTotal).toFixed(2) : "0.00";
  }, [grades]);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Student<br />Productivity.</h1>
      <div className="mt-10 grid gap-6 border-y-2 border-ink py-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest">GPA planner</p>
          <div className="mt-4 space-y-3">
            {grades.map((row, index) => (
              <div key={index} className="grid grid-cols-2 gap-3">
                <select value={row.grade} onChange={(event) => setGrades(grades.map((item, i) => i === index ? { ...item, grade: event.target.value } : item))} className="h-12 border-2 border-ink bg-paper px-3 font-mono text-sm"><option>A</option><option>B</option><option>C</option><option>D</option><option>F</option></select>
                <input type="number" min="1" value={row.credit} onChange={(event) => setGrades(grades.map((item, i) => i === index ? { ...item, credit: event.target.value } : item))} className="h-12 border-2 border-ink bg-paper px-3 font-mono text-sm" />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setGrades([...grades, { grade: "A", credit: "3" }])} className="mt-4 min-h-11 border-2 border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase">Add course</button>
        </div>
        <div className="grid content-start gap-3 border-t-2 border-ink pt-5 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
          <div className="border-2 border-ink p-5"><p className="font-mono text-[10px] font-bold uppercase text-muted-foreground">Estimated GPA</p><p className="mt-2 display text-5xl text-flare">{gpa}</p></div>
          <label className="grid gap-2 font-mono text-[10px] font-bold uppercase">Hours studied today<input type="number" min="0" step="0.5" value={studied} onChange={(event) => setStudied(event.target.value)} className="h-12 border-2 border-ink bg-paper px-3 text-sm" /></label>
          <p className="border-2 border-ink p-4 font-mono text-xs uppercase">{studied || "0"} study hours recorded.</p>
        </div>
      </div>
    </main>
  );
}
