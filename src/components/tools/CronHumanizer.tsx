"use client";

import React, { useState } from 'react';
import { Clock, Copy, Check, Calendar, ArrowRight } from 'lucide-react';

const PRESETS = [
  { label: 'Every 15 minutes', expr: '*/15 * * * *' },
  { label: 'Every day at midnight', expr: '0 0 * * *' },
  { label: 'Every weekday at 9:00 AM', expr: '0 9 * * 1-5' },
  { label: 'Every 2 hours', expr: '0 */2 * * *' },
  { label: '1st of every month at noon', expr: '0 12 1 * *' },
];

export function CronHumanizer() {
  const [cron, setCron] = useState('0 9 * * 1-5');
  const [copied, setCopied] = useState(false);

  const translateCron = (expr: string) => {
    const parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) {
      return 'Please provide a valid 5-part cron expression (e.g. 0 9 * * 1-5)';
    }

    const [min, hour, dom, mon, dow] = parts;
    let desc = '';

    // Minute & Hour
    if (min === '*' && hour === '*') {
      desc = 'At every minute';
    } else if (min.startsWith('*/') && hour === '*') {
      desc = `Every ${min.replace('*/', '')} minutes`;
    } else if (hour.startsWith('*/')) {
      desc = `At minute ${min}, every ${hour.replace('*/', '')} hours`;
    } else if (min !== '*' && hour !== '*') {
      const h = parseInt(hour, 10);
      const m = min.padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      desc = `At ${h12}:${m} ${ampm}`;
    }

    // Days of Week
    if (dow === '1-5') {
      desc += ', Monday through Friday';
    } else if (dow === '0,6' || dow === '6,0') {
      desc += ', on weekends (Saturday and Sunday)';
    } else if (dow !== '*') {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      desc += `, on ${dow.split(',').map(d => days[parseInt(d, 10)] || d).join(', ')}`;
    }

    // Day of Month
    if (dom !== '*') {
      desc += `, on day ${dom} of the month`;
    }

    // Month
    if (mon !== '*') {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      desc += `, in ${mon.split(',').map(m => months[parseInt(m, 10) - 1] || m).join(', ')}`;
    }

    return desc || 'Executes on matching schedule';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cron);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Presets */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 font-mono">Popular Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setCron(p.expr)}
            className="px-2.5 py-1 text-xs rounded bg-slate-800 text-slate-300 hover:text-cyan-300 hover:bg-slate-700 transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input */}
        <div className="p-6 rounded-xl border border-white/10 bg-[#090b12] space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400">Cron Expression (5 Fields)</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={cron}
                onChange={(e) => setCron(e.target.value)}
                className="w-full px-4 py-2.5 text-base font-mono bg-slate-950 border border-white/10 rounded-lg text-cyan-300 tracking-wider focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={handleCopy}
                className="p-2.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors"
              >
                {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Breakdown guides */}
          <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-mono pt-3 border-t border-white/5">
            <div className="p-2 bg-slate-950/60 rounded border border-white/5">
              <span className="text-slate-500 block">MIN</span>
              <span className="text-cyan-400 font-bold">{cron.split(/\s+/)[0] || '*'}</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded border border-white/5">
              <span className="text-slate-500 block">HOUR</span>
              <span className="text-cyan-400 font-bold">{cron.split(/\s+/)[1] || '*'}</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded border border-white/5">
              <span className="text-slate-500 block">DOM</span>
              <span className="text-cyan-400 font-bold">{cron.split(/\s+/)[2] || '*'}</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded border border-white/5">
              <span className="text-slate-500 block">MON</span>
              <span className="text-cyan-400 font-bold">{cron.split(/\s+/)[3] || '*'}</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded border border-white/5">
              <span className="text-slate-500 block">DOW</span>
              <span className="text-cyan-400 font-bold">{cron.split(/\s+/)[4] || '*'}</span>
            </div>
          </div>
        </div>

        {/* Translation Output */}
        <div className="p-6 rounded-xl border border-white/10 bg-[#090b12] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Human Readable Schedule</span>
            </div>
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-800/40">
              <p className="text-base font-semibold text-cyan-200">
                &ldquo;{translateCron(cron)}&rdquo;
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 text-xs text-slate-400 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Standard POSIX / GitHub Actions / Linux Crontab Compatible</span>
          </div>
        </div>
      </div>
    </div>
  );
}
