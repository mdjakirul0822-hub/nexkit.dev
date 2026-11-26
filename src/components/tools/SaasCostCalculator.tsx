"use client";

import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Cpu, Server, CreditCard, Users, Copy, Check, Sparkles, PieChart, Share2 } from 'lucide-react';

export function SaasCostCalculator() {
  // Business Model
  const [customerCount, setCustomerCount] = useState(150);
  const [subscriptionPrice, setSubscriptionPrice] = useState(29); // $/month

  // Infrastructure & AI Stack
  const [hostingCost, setHostingCost] = useState(20); // Vercel / Railway
  const [databaseCost, setDatabaseCost] = useState(25); // Supabase / MongoDB
  const [emailAuthCost, setEmailAuthCost] = useState(20); // Resend / Clerk
  const [tokensPerUser, setTokensPerUser] = useState(250); // in thousands of tokens/mo
  const [aiCostPerMillion, setAiCostPerMillion] = useState(0.60); // GPT-4o-mini / Claude 3.5 Haiku rate
  const [otherFixedExpenses, setOtherFixedExpenses] = useState(100); // GitHub, Domain, Tools

  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Load URL state params on mount if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const u = params.get('users');
        const p = params.get('price');
        const t = params.get('tokens');
        const ai = params.get('aiRate');
        if (u && !isNaN(Number(u))) setCustomerCount(Math.max(1, Number(u)));
        if (p && !isNaN(Number(p))) setSubscriptionPrice(Math.max(1, Number(p)));
        if (t && !isNaN(Number(t))) setTokensPerUser(Math.max(1, Number(t)));
        if (ai && !isNaN(Number(ai))) setAiCostPerMillion(Math.max(0.01, Number(ai)));
      } catch {}
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handleShareLink = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('users', String(customerCount));
      url.searchParams.set('price', String(subscriptionPrice));
      url.searchParams.set('tokens', String(tokensPerUser));
      url.searchParams.set('aiRate', String(aiCostPerMillion));
      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (_) {}
  };

  // Financial Calculations
  const mrr = customerCount * subscriptionPrice;
  const arr = mrr * 12;

  // Stripe fees: 2.9% + $0.30 per charge
  const stripeFees = customerCount * (subscriptionPrice * 0.029 + 0.30);

  // AI Costs: customerCount * (tokensPerUser * 1000) / 1,000,000 * aiCostPerMillion
  const totalAiCost = (customerCount * (tokensPerUser * 1000) / 1000000) * aiCostPerMillion;

  // Fixed infra
  const totalInfraFixed = hostingCost + databaseCost + emailAuthCost + otherFixedExpenses;

  // Total Expenses
  const totalMonthlyCost = totalInfraFixed + stripeFees + totalAiCost;

  // Net Profit & Margin
  const netMonthlyProfit = Math.max(0, mrr - totalMonthlyCost);
  const profitMargin = mrr > 0 ? Math.round((netMonthlyProfit / mrr) * 100) : 0;

  // Break-even customers
  const marginPerUser = subscriptionPrice - ((tokensPerUser * 1000 / 1000000) * aiCostPerMillion + (subscriptionPrice * 0.029 + 0.30));
  const breakEvenCustomers = marginPerUser > 0 ? Math.ceil(totalInfraFixed / marginPerUser) : 0;

  // Proportions for visual bar
  const profitPercent = mrr > 0 ? Math.max(0, (netMonthlyProfit / mrr) * 100) : 0;
  const aiPercent = mrr > 0 ? Math.min(100, (totalAiCost / mrr) * 100) : 0;
  const stripePercent = mrr > 0 ? Math.min(100, (stripeFees / mrr) * 100) : 0;
  const infraPercent = mrr > 0 ? Math.min(100, (totalInfraFixed / mrr) * 100) : 0;

  const handleCopySummary = () => {
    const summary = `📊 SaaS Financial Projection (via NexKit.dev)
• Paying Users: ${customerCount} @ $${subscriptionPrice}/mo
• Monthly Recurring Revenue (MRR): $${mrr.toLocaleString()}
• Annual Run Rate (ARR): $${arr.toLocaleString()}
• Total Monthly Expenses: $${Math.round(totalMonthlyCost).toLocaleString()}
  - AI API Consumption: $${Math.round(totalAiCost).toLocaleString()}
  - Stripe Fees: $${Math.round(stripeFees).toLocaleString()}
  - Infrastructure & DB: $${Math.round(totalInfraFixed).toLocaleString()}
• Net Monthly Profit: $${Math.round(netMonthlyProfit).toLocaleString()} (${profitMargin}% margin)
• Break-Even Customer Count: ${breakEvenCustomers} users`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-cyan-400">
          <TrendingUp className="w-4 h-4" />
          <span className="font-semibold">Interactive SaaS Stack & Profitability Modeler</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShareLink}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/10 font-medium transition-all"
            title="Copy shareable link with current inputs"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Scenario'}</span>
          </button>

          <button
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Summary' : 'Copy Financial Report'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase">Monthly Revenue (MRR)</span>
          <div className="text-2xl sm:text-3xl font-black text-white">
            ${mrr.toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-cyan-400">ARR: ${arr.toLocaleString()}</span>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase">Net Monthly Profit</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400">
            ${Math.round(netMonthlyProfit).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-emerald-300">{profitMargin}% Net Margin</span>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase">Total Monthly Expenses</span>
          <div className="text-2xl sm:text-3xl font-black text-rose-400">
            ${Math.round(totalMonthlyCost).toLocaleString()}
          </div>
          <span className="text-[11px] font-mono text-slate-500">COGS + Payment Fees</span>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#090b12] space-y-1">
          <span className="text-[11px] font-mono text-slate-400 uppercase">Break-Even Threshold</span>
          <div className="text-2xl sm:text-3xl font-black text-indigo-400">
            {breakEvenCustomers}
          </div>
          <span className="text-[11px] font-mono text-indigo-300">Customers needed</span>
        </div>
      </div>

      {/* Visual Revenue Distribution Bar */}
      <div className="p-5 rounded-2xl border border-white/10 bg-[#090b12] space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Revenue Allocation Breakdown</span>
          <span>${mrr.toLocaleString()} Total / mo</span>
        </div>

        {/* Multi-segment progress bar */}
        <div className="h-4 w-full rounded-full bg-slate-900 overflow-hidden flex">
          <div
            style={{ width: `${profitPercent}%` }}
            className="bg-emerald-500 h-full transition-all duration-300"
            title={`Net Profit: ${profitPercent.toFixed(1)}%`}
          />
          <div
            style={{ width: `${aiPercent}%` }}
            className="bg-violet-500 h-full transition-all duration-300"
            title={`AI API Costs: ${aiPercent.toFixed(1)}%`}
          />
          <div
            style={{ width: `${stripePercent}%` }}
            className="bg-amber-500 h-full transition-all duration-300"
            title={`Stripe Fees: ${stripePercent.toFixed(1)}%`}
          />
          <div
            style={{ width: `${infraPercent}%` }}
            className="bg-cyan-500 h-full transition-all duration-300"
            title={`Fixed Infrastructure: ${infraPercent.toFixed(1)}%`}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Net Profit (${Math.round(netMonthlyProfit)})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
            <span>AI Inference (${Math.round(totalAiCost)})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Stripe Fees (${Math.round(stripeFees)})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
            <span>Fixed Infra (${Math.round(totalInfraFixed)})</span>
          </div>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Revenue & Customers */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#090b12] space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>Customer & Pricing Variables</span>
          </h4>

          <div className="space-y-3 text-xs font-mono">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Active Paying Customers:</span>
                <span className="text-cyan-400 font-bold">{customerCount} users</span>
              </div>
              <input
                type="range"
                min="5"
                max="1000"
                step="5"
                value={customerCount}
                onChange={(e) => setCustomerCount(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Monthly Plan Price:</span>
                <span className="text-cyan-400 font-bold">${subscriptionPrice} / mo</span>
              </div>
              <input
                type="range"
                min="9"
                max="199"
                step="5"
                value={subscriptionPrice}
                onChange={(e) => setSubscriptionPrice(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded"
              />
            </div>
          </div>
        </div>

        {/* Right: Costs & AI Tokens */}
        <div className="p-6 rounded-2xl border border-white/10 bg-[#090b12] space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-violet-400" />
            <span>AI Tokens & Tech Stack Costs</span>
          </h4>

          <div className="space-y-3 text-xs font-mono">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Tokens per User / Month:</span>
                <span className="text-violet-400 font-bold">{tokensPerUser}k tokens</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="50"
                value={tokensPerUser}
                onChange={(e) => setTokensPerUser(Number(e.target.value))}
                className="w-full accent-violet-400 bg-slate-800 h-1.5 rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-slate-400 text-[11px] block mb-1">AI Cost / 1M Tokens ($)</label>
                <input
                  type="number"
                  step="0.05"
                  value={aiCostPerMillion}
                  onChange={(e) => setAiCostPerMillion(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-400 text-[11px] block mb-1">Hosting + DB + Auth ($/mo)</label>
                <input
                  type="number"
                  value={hostingCost + databaseCost + emailAuthCost}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setHostingCost(Math.round(val * 0.35));
                    setDatabaseCost(Math.round(val * 0.4));
                    setEmailAuthCost(Math.round(val * 0.25));
                  }}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-slate-200"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
