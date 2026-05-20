"use client";

import React, { useState } from 'react';
import { ShieldCheck, Share2, Copy, Percent, DollarSign, Users, Award, FileText, ChevronRight, CheckCircle2, TrendingUp } from 'lucide-react';

const mockAffiliate = {
  name: 'Manoj Kumar (Rajasthan Travel Associates)',
  id: 'AFF-RJ-98210',
  kycStatus: 'Fully Approved & KYC Verified',
  kycDocType: 'GSTIN / PAN Verified',
  commissionRate: '12% Base Tier',
  refCode: 'AAT360_MANOJ90',
  currentBalance: 98400,
  totalEarned: 345000,
  clicks: 1240,
  leadsGenerated: 38,
};

const mockReferrals = [
  {
    client: 'Sanjay & Sunita Singhal',
    package: 'Royal Rajasthan Chronicle: Palaces & Dunes',
    revenue: 185000,
    commissionRate: 12,
    payout: 22200,
    status: 'Commission Disbursed',
    date: 'May 12, 2026',
    invoiceRef: 'INV-360-9902'
  },
  {
    client: 'Hassanal Bolkiah Party',
    package: 'Private Luxury Wellness Retreat - 7 Chamber Lockout',
    revenue: 490000,
    commissionRate: 15, // Bonus tier for high volume
    payout: 73500,
    status: 'Approved, Pending Clearance',
    date: 'May 18, 2026',
    invoiceRef: 'INV-360-9915'
  },
  {
    client: 'Nisha & David Patel',
    package: 'Kerala Backwaters & Beach Escape',
    revenue: 22000,
    commissionRate: 12,
    payout: 2640,
    status: 'Client Lead Active',
    date: 'May 20, 2026',
    invoiceRef: 'Pending Deposit'
  }
];

export default function AffiliatePortal() {
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState('');
  
  const referralLink = `https://aatithya360.com/?aff=${mockAffiliate.refCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#fbf9f1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Partner Banner */}
        <div className="glass-panel p-8 rounded-3xl border border-gold-200/50 shadow-lg flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/70">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-green-100 text-green-800 border border-green-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {mockAffiliate.kycStatus}
              </span>
              <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
                Dossier ID: {mockAffiliate.id}
              </span>
            </div>
            
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-secondary">
              {mockAffiliate.name}
            </h1>
            
            <p className="text-xs text-gray-500 font-sans">
              Dynamic commissions tracking panel. Base commission of 12% applies to tours with performance multipliers.
            </p>
          </div>

          <div className="bg-white/90 p-4 rounded-2xl border border-gold-200/40 w-full lg:w-auto min-w-[280px]">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600">Dynamic Commission Tier</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-serif font-bold text-secondary">{mockAffiliate.commissionRate}</span>
              <span className="text-xs text-gray-500 font-sans">with high-volume bonus rates</span>
            </div>
          </div>
        </div>

        {/* Affiliate Link Generator */}
        <div className="bg-white rounded-3xl border border-gold-200/40 p-6 sm:p-8 shadow-md text-left space-y-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-secondary flex items-center gap-2">
              <Share2 className="w-5 h-5 text-gold-500" />
              Unique Partner Link Generator
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Distribute this unique tracking URL to high-net-worth clients, wellness clinics, or share on your social chronicles. All inquiries ingest instantly with cookie attribution.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-grow p-3 rounded-xl border border-gold-200 bg-[#fbf9f1]/50 text-xs font-mono text-secondary focus:outline-none"
            />
            <button
              onClick={copyToClipboard}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-6 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Referral Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Financial KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-gold-200/30 rounded-3xl p-5 shadow-sm space-y-2 text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-600 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5" /> Balance Payable
            </span>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-3xl font-serif font-bold text-secondary">₹{mockAffiliate.currentBalance.toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">Payout Ingesting</span>
            </div>
          </div>

          <div className="bg-white border border-gold-200/30 rounded-3xl p-5 shadow-sm space-y-2 text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-600 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Total Commission Paid
            </span>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-3xl font-serif font-bold text-secondary">₹{mockAffiliate.totalEarned.toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-gray-400">All-time ledger</span>
            </div>
          </div>

          <div className="bg-white border border-gold-200/30 rounded-3xl p-5 shadow-sm space-y-2 text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-600 flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Attributed Clicks
            </span>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-3xl font-serif font-bold text-secondary">{mockAffiliate.clicks}</span>
              <span className="text-[10px] text-gold-600 font-bold">3.1% Conversion</span>
            </div>
          </div>

          <div className="bg-white border border-gold-200/30 rounded-3xl p-5 shadow-sm space-y-2 text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-600 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Client Inquiries
            </span>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-3xl font-serif font-bold text-secondary">{mockAffiliate.leadsGenerated} Leads</span>
              <span className="text-[10px] text-green-600 font-bold">12 Active Trips</span>
            </div>
          </div>
        </div>

        {/* Ledger & Referral status board */}
        <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
          <div className="pb-4 border-b border-gold-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary">Partner Referral & Earnings Ledger</h2>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                Detailed listing of client bookings linked directly to your referral parameters.
              </p>
            </div>
            
            <button className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/20 px-4 py-2 rounded-xl text-xs font-bold transition-all">
              Request Ledger Audit PDF
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-gold-200 uppercase tracking-widest text-gold-600 font-bold">
                  <th className="py-3 px-4">Client Name</th>
                  <th className="py-3 px-4">Trip Package</th>
                  <th className="py-3 px-4 text-right">Trip Cost</th>
                  <th className="py-3 px-4 text-right">Commission Rate</th>
                  <th className="py-3 px-4 text-right">Commission Earned</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Invoice Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-100 text-gray-700">
                {mockReferrals.map((ref, idx) => (
                  <tr key={idx} className="hover:bg-gold-50/20 transition-colors">
                    <td className="py-4 px-4 font-medium text-secondary">
                      {ref.client}
                      <span className="block text-[9px] text-gray-400 mt-0.5">{ref.date}</span>
                    </td>
                    <td className="py-4 px-4 text-gray-600 font-medium max-w-[200px] truncate">{ref.package}</td>
                    <td className="py-4 px-4 text-right font-mono">₹{ref.revenue.toLocaleString('en-IN')}</td>
                    <td className="py-4 px-4 text-right font-mono">{ref.commissionRate}%</td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-gold-600">₹{ref.payout.toLocaleString('en-IN')}</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        ref.status === 'Commission Disbursed'
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : ref.status === 'Approved, Pending Clearance'
                          ? 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {ref.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-gray-500 font-bold">{ref.invoiceRef}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
