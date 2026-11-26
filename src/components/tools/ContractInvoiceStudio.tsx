"use client";

import React, { useState } from 'react';
import { Download, FileText, Plus, Trash2, Printer, ShieldCheck } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export function ContractInvoiceStudio() {
  const [activeTab, setActiveTab] = useState<'invoice' | 'contract'>('invoice');
  const [clientName, setClientName] = useState('Acme Corp');
  const [clientEmail, setClientEmail] = useState('billing@acme.com');
  const [freelancerName, setFreelancerName] = useState('Alex Rivera');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2026-001');
  const [currency, setCurrency] = useState('$');
  const [taxRate, setTaxRate] = useState(0);
  const [items, setItems] = useState<LineItem[]>([
    { id: '1', description: 'Next.js 16 Web Application Frontend', quantity: 1, rate: 2500 },
    { id: '2', description: 'API Integration & Auth System', quantity: 1, rate: 1200 },
  ]);

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now().toString(), description: 'Additional Deliverable', quantity: 1, rate: 500 },
    ]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = <K extends keyof LineItem>(id: string, field: K, value: LineItem[K]) => {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const subtotal = items.reduce((acc, item) => acc + item.quantity * item.rate, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Privacy Notice */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs font-mono text-cyan-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>100% Client-Side. Never stored on any database or external server.</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-900/50 text-cyan-200">Local Only</span>
      </div>

      {/* Tabs & Print */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 p-1 rounded-xl bg-black/40 border border-white/10">
          <button
            onClick={() => setActiveTab('invoice')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'invoice' ? 'bg-cyan-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Invoice Generator
          </button>
          <button
            onClick={() => setActiveTab('contract')}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'contract' ? 'bg-cyan-500 text-black shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Freelance Contract
          </button>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-200 transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print / PDF</span>
        </button>
      </div>

      {activeTab === 'invoice' ? (
        <div className="space-y-6 p-6 rounded-2xl bg-black/50 border border-white/10">
          {/* Header Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-white/10">
            <div className="space-y-2">
              <label className="text-[11px] font-mono text-slate-400">Freelancer / Agency Name</label>
              <input
                type="text"
                value={freelancerName}
                onChange={(e) => setFreelancerName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-mono text-slate-400">Client / Company Name</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black/60 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Line Items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-300 font-semibold">Deliverables & Line Items</span>
              <button
                onClick={addItem}
                className="flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-cyan-300"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            </div>

            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-2 rounded-xl bg-black/40 border border-white/5">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    className="flex-1 bg-transparent text-xs text-slate-200 focus:outline-none"
                    placeholder="Description"
                  />
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                    className="w-16 bg-black/60 p-1.5 rounded-lg border border-white/10 text-xs text-center text-slate-200"
                    placeholder="Qty"
                  />
                  <input
                    type="number"
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                    className="w-24 bg-black/60 p-1.5 rounded-lg border border-white/10 text-xs text-right text-slate-200"
                    placeholder="Rate"
                  />
                  <span className="w-24 text-right text-xs font-mono text-cyan-300 font-semibold">
                    {currency}{(item.quantity * item.rate).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Total summary */}
          <div className="flex justify-end pt-4 border-t border-white/10">
            <div className="w-64 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>{currency}{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax:</span>
                <span>{currency}{taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                <span>Total Due:</span>
                <span className="text-cyan-400">{currency}{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Contract Preview */
        <div className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-4 text-xs font-sans text-slate-300 leading-relaxed">
          <h3 className="text-base font-bold text-white font-mono">Independent Contractor Agreement</h3>
          <p>
            This agreement is entered into between <strong>{freelancerName}</strong> (&quot;Contractor&quot;) and{' '}
            <strong>{clientName}</strong> (&quot;Client&quot;).
          </p>
          <div className="space-y-2">
            <h4 className="font-bold text-white font-mono">1. Scope of Work & Deliverables</h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-400">
              {items.map((i) => (
                <li key={i.id}>{i.description} ({currency}{i.rate.toLocaleString()})</li>
              ))}
            </ul>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-white font-mono">2. Payment & Terms</h4>
            <p className="text-slate-400">
              Total project compensation shall be <strong>{currency}{total.toLocaleString()}</strong>. Invoices are payable within 14 calendar days of issuance.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-white font-mono">3. Intellectual Property</h4>
            <p className="text-slate-400">
              Upon final settlement of all dues, full copyright and title of all customized code deliverables shall transfer to the Client.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
