"use client";

import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Calendar, ShieldCheck, ArrowUpRight, Share2, Check } from 'lucide-react';

export function CryptoDcaStudio() {
  const [initialInvestment, setInitialInvestment] = useState(100);
  const [monthlyDca, setMonthlyDca] = useState(250);
  const [durationMonths, setDurationMonths] = useState(24);
  const [expectedAnnualReturn, setExpectedAnnualReturn] = useState(35);
  const [taxRate, setTaxRate] = useState(20);
  const [copiedLink, setCopiedLink] = useState(false);

  // Load URL state params on mount if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const init = params.get('init');
        const dca = params.get('dca');
        const mos = params.get('months');
        const apr = params.get('apr');
        const tax = params.get('tax');
        if (init && !isNaN(Number(init))) setInitialInvestment(Math.max(0, Number(init)));
        if (dca && !isNaN(Number(dca))) setMonthlyDca(Math.max(5, Number(dca)));
        if (mos && !isNaN(Number(mos))) setDurationMonths(Math.max(1, Number(mos)));
        if (apr && !isNaN(Number(apr))) setExpectedAnnualReturn(Number(apr));
        if (tax && !isNaN(Number(tax))) setTaxRate(Number(tax));
      } catch {}
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleShareLink = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('init', String(initialInvestment));
      url.searchParams.set('dca', String(monthlyDca));
      url.searchParams.set('months', String(durationMonths));
      url.searchParams.set('apr', String(expectedAnnualReturn));
      url.searchParams.set('tax', String(taxRate));
      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (_) {}
  };

  // DCA Compound calculation
  const monthlyRate = expectedAnnualReturn / 100 / 12;
  const totalInvested = initialInvestment + monthlyDca * durationMonths;

  let futureValue = initialInvestment;
  for (let m = 0; m < durationMonths; m++) {
    futureValue = (futureValue + monthlyDca) * (1 + monthlyRate);
  }

  const totalProfit = Math.max(0, futureValue - totalInvested);
  const estimatedTax = (totalProfit * taxRate) / 100;
  const netAfterTax = futureValue - estimatedTax;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs font-mono text-amber-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>100% Private in your browser. No financial data ever leaves your device.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShareLink}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-amber-900/40 hover:bg-amber-900/70 border border-amber-500/30 text-amber-200 transition-all cursor-pointer"
            title="Share DCA Strategy Link"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Copied Link' : 'Share Strategy'}</span>
          </button>
          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-900/50 text-amber-200">Private</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4 p-5 rounded-2xl bg-black/50 border border-white/10">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
            DCA Strategy Parameters
          </h4>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Monthly DCA Contribution</span>
              <span className="text-white font-bold">${monthlyDca} / mo</span>
            </div>
            <input
              type="range"
              min="10"
              max="2000"
              step="10"
              value={monthlyDca}
              onChange={(e) => setMonthlyDca(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Time Horizon</span>
              <span className="text-white font-bold">{durationMonths} Months ({durationMonths / 12} yrs)</span>
            </div>
            <input
              type="range"
              min="6"
              max="60"
              step="6"
              value={durationMonths}
              onChange={(e) => setDurationMonths(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Expected Annual Return</span>
              <span className="text-emerald-400 font-bold">+{expectedAnnualReturn}% APR</span>
            </div>
            <input
              type="range"
              min="5"
              max="150"
              step="5"
              value={expectedAnnualReturn}
              onChange={(e) => setExpectedAnnualReturn(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Capital Gains Tax Rate</span>
              <span className="text-slate-300 font-bold">{taxRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="1"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="w-full accent-slate-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4 p-5 rounded-2xl bg-black/50 border border-white/10 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-4">
              Estimated Portfolio Growth
            </h4>

            <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 mb-4">
              <span className="text-[11px] font-mono text-amber-300/80 block">Total Portfolio Value</span>
              <div className="text-3xl font-extrabold text-white font-mono mt-1">
                ${Math.round(futureValue).toLocaleString()}
              </div>
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1 mt-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +${Math.round(totalProfit).toLocaleString()} Profit ({Math.round((totalProfit / totalInvested) * 100)}%)
              </span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Total Principal Invested:</span>
                <span className="text-white">${totalInvested.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Est. Capital Gains Tax ({taxRate}%):</span>
                <span className="text-rose-400">-${Math.round(estimatedTax).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-200 font-bold pt-2 border-t border-white/10">
                <span>Net Portfolio (After Tax):</span>
                <span className="text-emerald-300">${Math.round(netAfterTax).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] font-sans text-slate-400">
            DCA (Dollar Cost Averaging) smooths out market volatility by purchasing fixed USD amounts at regular intervals.
          </div>
        </div>
      </div>
    </div>
  );
}
