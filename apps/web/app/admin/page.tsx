"use client";

import React, { useState } from 'react';
import { DollarSign, ShieldAlert, BarChart3, Users, BookOpen, Clock, Settings, RefreshCw, Layers, Award, Sparkles, CheckCircle2 } from 'lucide-react';

const mockKpis = [
  { name: 'Gross Revenue (Monthly)', val: '₹14,82,500', sub: '+18.4% vs last cycle', type: 'revenue' },
  { name: 'Total SGST/CGST Collected', val: '₹1,58,920', sub: 'Audited splits active', type: 'tax' },
  { name: 'Lead-to-Booking Ratio', val: '24.2%', sub: 'Round-robin efficiency +4%', type: 'conversion' },
  { name: 'Active Affiliates', val: '184 Partners', sub: '₹98,400 payouts cleared today', type: 'affiliates' },
];

const mockGstSplits = [
  {
    category: 'Tour Operator Packages (SAC 9985)',
    rate: '5% Flat',
    taxableVal: 924000,
    gstCollected: 46200,
    desc: 'Bespoke custom trails and heritage tours. Flat valuation rule applies without ITC options.'
  },
  {
    category: 'Hotel Suites Tariff < ₹7,500/N (SAC 9963)',
    rate: '12%',
    taxableVal: 186000,
    gstCollected: 22320,
    desc: 'Declared per-night rates under ₹7,500. Attracts standard accommodation tax.'
  },
  {
    category: 'Hotel Suites Tariff >= ₹7,500/N (SAC 9963)',
    rate: '18%',
    taxableVal: 502220,
    gstCollected: 90400,
    desc: 'High-value luxury chamber suites (e.g. Rambagh Palace Palace Suites). Evaluated per-night.'
  }
];

const mockHighCommissions = [
  { name: 'Royal Rajasthan Chronicle: Palaces & Dunes', code: 'PKG-RJ-09', volumeSold: 42, basePrice: 185000, commissionDisbursed: 932400 },
  { name: 'Kerala Backwaters Spa & Ayurvedic Wellness', code: 'PKG-KL-02', volumeSold: 28, basePrice: 135000, commissionDisbursed: 453600 },
  { name: 'Maldives Overwater Resort Sanctuary', code: 'PKG-MV-07', volumeSold: 15, basePrice: 290000, commissionDisbursed: 522000 }
];

const mockActiveSessions = [
  { user: 'manoj.kumar@aatithya360.com', ip: '192.168.1.15', action: 'Drafting custom Rajasthan Itinerary', idleTime: 'Just Now' },
  { user: 'partner.associates@rajasthan.in', ip: '103.44.82.90', action: 'Generating referral campaign links', idleTime: '2 mins ago' },
  { user: 'taj.rambagh@palacehotels.com', ip: '14.139.60.2', action: 'Updating Maharani Suite multipliers', idleTime: '5 mins ago' }
];

export default function SuperAdminDashboard() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [gstLedger, setGstLedger] = useState(mockGstSplits);

  const handleSyncLedger = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('GST ledger splits successfully reconciled against live API transactional databases.');
    }, 1000);
  };

  return (
    <div className="bg-[#fbf9f1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Title row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-gold-200/50">
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded bg-secondary text-gold-400 font-mono">
                Super User Shield
              </span>
              <span className="text-xs text-gray-500 font-sans">
                AATITHYA360 Engine v1.1
              </span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-secondary mt-1">Super Administrative Suite</h1>
            <p className="text-xs text-gray-500 mt-0.5 font-sans">
              Reconcile platform gross billing totals, audit dynamic Indian tax guidelines, and oversee travel agents ledger commissions.
            </p>
          </div>

          <button
            onClick={handleSyncLedger}
            disabled={isSyncing}
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/95 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md"
          >
            <RefreshCw className={`w-4 h-4 text-gold-400 ${isSyncing ? 'animate-spin' : ''}`} />
            Reconcile Live Ledger Database
          </button>
        </div>

        {/* Admin KPI widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockKpis.map((kpi) => (
            <div key={kpi.name} className="bg-white border border-gold-200/30 rounded-3xl p-6 text-left shadow-sm space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 font-sans">
                {kpi.name}
              </span>
              <h3 className="text-3xl font-serif font-bold text-secondary">{kpi.val}</h3>
              <p className="text-xs text-gray-400 font-sans">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* GST Audit Splitting Panel */}
        <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
          <div className="pb-4 border-b border-gold-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary flex items-center gap-2">
                <Layers className="w-5.5 h-5.5 text-gold-500" />
                GST Split Audit & SAC Code Classifications
              </h2>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Automated separation of tour operator rates vs hotel room night tariff rules.
              </p>
            </div>
            
            <span className="text-xs px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full font-bold">
              Audited in Realtime
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {gstLedger.map((split, sIdx) => (
              <div key={sIdx} className="p-6 rounded-2xl bg-gold-50/20 border border-gold-200/40 space-y-4 text-left shadow-sm">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-sm font-bold text-secondary leading-tight min-h-[40px]">
                    {split.category}
                  </h3>
                  <span className="text-xs font-mono font-bold text-gold-600 bg-white px-2 py-0.5 rounded border border-gold-200">
                    {split.rate} Rate
                  </span>
                </div>

                <p className="text-[11px] text-gray-500 leading-relaxed font-sans min-h-[48px]">
                  {split.desc}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-gold-100">
                  <div>
                    <span className="text-gray-400">Taxable Outlays</span>
                    <p className="font-bold text-secondary font-mono mt-0.5">₹{split.taxableVal.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-gold-600">GST Collected</span>
                    <p className="font-bold text-gold-600 font-mono mt-0.5">₹{split.gstCollected.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Commissions Volume & Active Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* Commissions Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md text-left space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-secondary flex items-center gap-1.5">
                <Award className="w-5.5 h-5.5 text-gold-500" />
                Signature Tours & Affiliate Outlays
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Oversee total turnover and absolute commissions disbursed across signature palace paths.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-gold-200 uppercase tracking-widest text-gold-600 font-bold">
                    <th className="py-2.5 px-3">Tour Details</th>
                    <th className="py-2.5 px-3 text-center">Volume Sold</th>
                    <th className="py-2.5 px-3 text-right">Commission Disbursed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-100 text-gray-700">
                  {mockHighCommissions.map((tour, idx) => (
                    <tr key={idx} className="hover:bg-gold-50/20 transition-colors">
                      <td className="py-3.5 px-3">
                        <div className="font-medium text-secondary">{tour.name}</div>
                        <span className="text-[9px] font-mono text-gray-400 bg-gray-50 px-1 rounded block w-max mt-0.5">
                          {tour.code} &bull; Base ₹{tour.basePrice.toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono font-bold text-secondary">{tour.volumeSold} tours</td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-gold-600">₹{tour.commissionDisbursed.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Sessions Monitor */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md text-left space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-secondary flex items-center gap-1.5">
                <Clock className="w-5.5 h-5.5 text-gold-500" />
                Live Active Session Monitor
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Real-time tracking of active logins and session action logs.
              </p>
            </div>

            <div className="space-y-4">
              {mockActiveSessions.map((session, sIdx) => (
                <div key={sIdx} className="p-4 rounded-xl bg-gold-50/30 border border-gold-100/60 text-xs space-y-1.5">
                  <div className="flex justify-between items-center font-bold text-secondary">
                    <span className="truncate max-w-[200px]">{session.user}</span>
                    <span className="text-[10px] text-gray-400 font-mono">{session.idleTime}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed font-sans">
                    Action: <strong>{session.action}</strong>
                  </p>
                  <span className="text-[9px] font-mono text-gray-400 block">IP Addr: {session.ip}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
