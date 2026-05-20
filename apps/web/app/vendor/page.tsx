"use client";

import React, { useState } from 'react';
import { Bed, Calendar, Compass, ShieldAlert, Award, Star, Settings, CheckCircle2, XCircle, TrendingUp, Sliders } from 'lucide-react';

const initialSuites = [
  {
    id: 'SU-RAM-01',
    name: 'Maharani Garden Suite - Heritage Wing',
    inventoryCount: 4,
    allocatedCount: 3,
    baseRate: 28000,
    peakMultiplier: 1.4, // Dynamic multiplier for high-demand tourist weeks
    isAvailable: true,
  },
  {
    id: 'SU-RAM-02',
    name: 'Rajmata Palace Courtyard Chamber',
    inventoryCount: 6,
    allocatedCount: 5,
    baseRate: 18000,
    peakMultiplier: 1.25,
    isAvailable: true,
  },
  {
    id: 'SU-RAM-03',
    name: 'Royal Pavilion Suite - Lake Front View',
    inventoryCount: 2,
    allocatedCount: 0,
    baseRate: 45000,
    peakMultiplier: 1.5,
    isAvailable: false,
  }
];

const initialPendingBookings = [
  {
    id: 'BK-99032',
    client: 'Vikram & Radhika Mehta',
    suite: 'Maharani Garden Suite - Heritage Wing',
    dates: 'Oct 12 - Oct 15, 2026 (3 Nights)',
    tariffCalculated: 117600, // 3 * 28000 * 1.4 multiplier
    gstRate: 18,
    gstAmount: 21168,
    netTotal: 138768,
    status: 'Pending Vendor Lock-in'
  },
  {
    id: 'BK-99045',
    client: 'Lord Mountbatten Party',
    suite: 'Rajmata Palace Courtyard Chamber',
    dates: 'Nov 10 - Nov 12, 2026 (2 Nights)',
    tariffCalculated: 45000, // 2 * 18000 * 1.25 multiplier
    gstRate: 18,
    gstAmount: 8100,
    netTotal: 53100,
    status: 'Pending Vendor Lock-in'
  }
];

export default function VendorPortal() {
  const [suites, setSuites] = useState(initialSuites);
  const [bookings, setBookings] = useState(initialPendingBookings);

  const toggleSuiteAvailability = (id: string) => {
    const updated = suites.map((s) => {
      if (s.id === id) {
        return { ...s, isAvailable: !s.isAvailable };
      }
      return s;
    });
    setSuites(updated);
  };

  const handleUpdateMultiplier = (id: string, value: number) => {
    const updated = suites.map((s) => {
      if (s.id === id) {
        return { ...s, peakMultiplier: value };
      }
      return s;
    });
    setSuites(updated);
  };

  const handleApproveBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    alert(`Booking ${id} has been fully confirmed and chamber block locks are active.`);
  };

  const handleRejectBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    alert(`Booking ${id} chamber block rejected. Lead returned to sales operations pipeline.`);
  };

  return (
    <div className="bg-[#fbf9f1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="glass-panel p-8 rounded-3xl border border-gold-200/50 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white/70">
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 font-mono">
                Bespoke Hotel Operations
              </span>
              <span className="text-xs px-2 py-0.5 bg-secondary text-gold-400 font-bold rounded">
                Taj Rambagh Palace (Partner Vendor)
              </span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-secondary mt-1">Inventory & Booking Lock Manager</h1>
            <p className="text-xs text-gray-500 font-sans mt-0.5">
              Live suite allocation controls. Modify tariff multipliers and lock room inventory for automated checkout interfaces instantly.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1">
              <Bed className="w-4 h-4 text-gold-400" /> Allocate New Suite Type
            </button>
          </div>
        </div>

        {/* Dynamic Multiplier & Availability Control Panel */}
        <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary text-left flex items-center gap-2 pb-3 border-b border-gold-100">
            <Sliders className="w-5.5 h-5.5 text-gold-500" /> Suite Chambers Inventory Control & Rate Multipliers
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {suites.map((suite) => (
              <div key={suite.id} className="p-6 rounded-2xl bg-gold-50/20 border border-gold-200/40 space-y-4 text-left shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] font-mono text-gray-400">{suite.id}</span>
                    <h3 className="font-serif text-base font-bold text-secondary mt-0.5">{suite.name}</h3>
                  </div>
                  <button
                    onClick={() => toggleSuiteAvailability(suite.id)}
                    className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded transition-colors ${
                      suite.isAvailable
                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                    }`}
                  >
                    {suite.isAvailable ? 'Active' : 'Locked'}
                  </button>
                </div>

                {/* Counts */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-gold-100">
                    <span className="text-gray-400">Inventory</span>
                    <p className="font-bold text-secondary font-mono mt-0.5">{suite.inventoryCount} Chambers</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-gold-100">
                    <span className="text-gray-400">Allocated</span>
                    <p className="font-bold text-secondary font-mono mt-0.5">{suite.allocatedCount} Booked</p>
                  </div>
                </div>

                {/* Pricing & dynamic multiplier sliders */}
                <div className="space-y-3 pt-2 border-t border-gold-100">
                  <div className="flex justify-between text-xs text-secondary font-bold">
                    <span>Base Tariff Per Night:</span>
                    <span className="font-mono">₹{suite.baseRate.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-gray-500 font-sans">
                      <span>Peak Multiplier:</span>
                      <strong className="text-gold-600 font-mono">{suite.peakMultiplier}x Rate</strong>
                    </div>
                    <input
                      type="range"
                      min={1.0}
                      max={2.0}
                      step={0.05}
                      value={suite.peakMultiplier}
                      onChange={(e) => handleUpdateMultiplier(suite.id, parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-gold-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
                    />
                  </div>

                  <div className="flex justify-between text-xs font-bold text-secondary bg-white p-2.5 rounded-xl border border-gold-100 font-mono">
                    <span>Active Calculated Tariff:</span>
                    <span className="text-gold-600">₹{(suite.baseRate * suite.peakMultiplier).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Booking Approvals Pane */}
        <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
          <div className="pb-4 border-b border-gold-100 text-left">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary">Awaiting Chamber Booking Approvals</h2>
            <p className="text-xs text-gray-500 mt-1 font-sans">
              Razorpay transaction authorizations are pre-secured. Confirmed rooms instantly update availability in user-facing platforms.
            </p>
          </div>

          {bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="p-5 rounded-2xl bg-gold-50/20 border border-gold-200/40 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 text-left shadow-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded font-bold">{booking.id}</span>
                      <span className="text-xs text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {booking.status}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-secondary">{booking.client}</h3>
                    <p className="text-xs text-gray-500">Suite Requested: <strong>{booking.suite}</strong> &middot; {booking.dates}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="text-left sm:text-right text-xs">
                      <span className="text-gray-400">Total Pre-Authorized Value:</span>
                      <p className="font-mono font-bold text-secondary text-base">₹{booking.netTotal.toLocaleString('en-IN')}</p>
                      <p className="text-[9px] text-gray-400 font-mono mt-0.5">Incl. 18% GST (₹{booking.gstAmount.toLocaleString('en-IN')})</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApproveBooking(booking.id)}
                        className="bg-secondary hover:bg-secondary/95 text-secondary-foreground px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                        Approve Suite Lock
                      </button>
                      <button
                        onClick={() => handleRejectBooking(booking.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Decline Block
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-gray-400 italic">
              All bookings fully cleared and locked!
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
