"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function CalculatorPage() {
  const [cost, setCost] = useState("100");
  const [price, setPrice] = useState("125");
  const [fixedCosts, setFixedCosts] = useState("10000");

  const result = useMemo(() => {
    const c = Number(cost);
    const p = Number(price);
    const fixed = Number(fixedCosts);
    if (![c, p, fixed].every(Number.isFinite) || c < 0 || p < 0 || fixed < 0) {
      return null;
    }
    const grossProfit = p - c;
    const margin = p > 0 ? (grossProfit / p) * 100 : 0;
    const markup = c > 0 ? (grossProfit / c) * 100 : 0;
    const contribution = p - c;
    const breakEvenUnits = contribution > 0 ? Math.ceil(fixed / contribution) : null;
    return { grossProfit, margin, markup, breakEvenUnits };
  }, [cost, price, fixedCosts]);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
      <Link href="/tools" className="font-mono text-[10px] font-bold uppercase tracking-widest underline decoration-flare decoration-2 underline-offset-4">← BONDTECH Tools</Link>
      <h1 className="mt-5 display text-[clamp(2.8rem,8vw,6rem)] leading-[0.88]">Business<br />Calculator<span className="text-flare">.</span></h1>
      <div className="mt-10 grid gap-6 border-y-2 border-ink py-6 md:grid-cols-2 md:gap-10">
        <div className="grid gap-5">
          {[
            ["Cost per unit", cost, setCost],
            ["Selling price", price, setPrice],
            ["Fixed operating costs", fixedCosts, setFixedCosts],
          ].map(([label, value, setValue]) => (
            <label key={String(label)} className="grid gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
              {String(label)}
              <input type="number" min="0" step="0.01" value={String(value)} onChange={(event) => (setValue as (value: string) => void)(event.target.value)} className="h-12 border-2 border-ink bg-paper px-3 text-sm outline-none focus:bg-flare" />
            </label>
          ))}
        </div>
        <div className="grid content-start gap-3 border-t-2 border-ink pt-5 md:border-l-2 md:border-t-0 md:pl-8 md:pt-0">
          {result ? (
            <>
              <Result label="Gross profit" value={result.grossProfit.toFixed(2)} />
              <Result label="Gross margin" value={`${result.margin.toFixed(2)}%`} />
              <Result label="Markup" value={`${result.markup.toFixed(2)}%`} />
              <Result label="Break-even units" value={result.breakEvenUnits === null ? "No positive contribution" : result.breakEvenUnits.toLocaleString()} />
            </>
          ) : (
            <p role="alert" className="border-2 border-ink bg-flare p-4 font-mono text-xs font-bold uppercase">Enter valid non-negative values.</p>
          )}
        </div>
      </div>
    </main>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-2 border-ink p-4">
      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 display text-3xl leading-none">{value}</p>
    </div>
  );
}
