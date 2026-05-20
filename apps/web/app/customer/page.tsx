"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Compass, FileText, Heart, MapPin, Sparkles, User, ShieldCheck, Receipt, Download, Clock } from 'lucide-react';

const mockCustomer = {
  name: 'Manoj Kumar',
  badge: 'Royal Voyager Tier',
  id: 'AAT-90382-2026',
  email: 'manoj.kumar@aatithya360.com',
  phone: '+91 98765 43210',
  wellnessStatus: 'High Vitality - Pitta Balancing Diet recommended for summer heritage tours.',
};

const mockBookings = [
  {
    type: 'Heritage Tour Package',
    name: 'Royal Rajasthan Chronicle: Palaces & Dunes',
    dates: 'Oct 12 - Oct 19, 2026 (7 Nights)',
    status: 'Confirmed & Lock-in Active',
    price: 185000,
    taxType: 'Tour Package (SAC 9985)',
    taxRate: 5,
    taxAmount: 9250,
    total: 194250,
    itinerary: [
      { day: 1, title: 'Arrival at Jaipur & Welcome Ceremony', desc: 'Traditional tikka welcome at the grand Rambagh Palace with evening light displays.' },
      { day: 2, title: 'Amber Fort & Royal Observatory Astrological Reading', desc: 'Jeep ride up to Amber Fort, followed by private tour of Jantar Mantar.' },
      { day: 3, title: 'Blue City Transit & Mehrangarh Fort sundowner', desc: 'Luxury private chauffeur to Jodhpur with rooftop high tea.' },
      { day: 4, title: 'Desert Glamping & Folk Rhythms', desc: 'Overnight in a bespoke tent in Jaisalmer dunes, traditional fire dances.' },
    ]
  },
  {
    type: 'Bespoke Wellness Hotel Chamber',
    name: 'Ananda In The Himalayas - Palace Garden Suite',
    dates: 'Nov 02 - Nov 05, 2026 (3 Nights)',
    status: 'Awaiting Check-in Checkpoints',
    price: 84000, // per night = 28000 >= 7500 => 18% GST (SAC 9963)
    perNightRate: 28000,
    taxType: 'Hotel Chamber Tariff >= ₹7,500 (SAC 9963)',
    taxRate: 18,
    taxAmount: 15120,
    total: 99120,
    features: ['Bespoke Ayurveda Consultation', 'Ganges Clay Detox Treatment', 'Personalized Yoga Guide']
  },
  {
    type: 'Bespoke Wellness Hotel Chamber',
    name: 'Marari Sands Resort - Beach Cottage suite',
    dates: 'Dec 15 - Dec 17, 2026 (2 Nights)',
    status: 'Fully Confirmed',
    price: 13000, // per night = 6500 < 7500 => 12% GST (SAC 9963)
    perNightRate: 6500,
    taxType: 'Hotel Chamber Tariff < ₹7,500 (SAC 9963)',
    taxRate: 12,
    taxAmount: 1560,
    total: 14560,
    features: ['Backwater Kayak Tour Included', 'Fresh Catch Seafood Dinner']
  }
];

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState<'trips' | 'wellness' | 'invoices'>('trips');
  const [expandedItinerary, setExpandedItinerary] = useState<number | null>(null);

  return (
    <div className="bg-[#fbf9f1] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header Card */}
        <div className="glass-panel p-8 rounded-3xl border border-gold-200/50 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white/70">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-gold-400 border border-gold-400/30">
              <User className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-secondary">{mockCustomer.name}</h1>
                <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                  {mockCustomer.badge}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-mono mt-0.5">ID: {mockCustomer.id} &middot; {mockCustomer.email}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link
              href="/itinerary"
              className="inline-flex items-center gap-2 bg-accent text-white hover:bg-accent/90 px-5 py-2.5 rounded-full font-sans text-xs font-bold tracking-wider uppercase transition-all shadow-md"
            >
              <Compass className="w-4 h-4" />
              Build a New Trip
            </Link>
            <button className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/95 px-5 py-2.5 rounded-full font-sans text-xs font-bold tracking-wider uppercase transition-all shadow-md">
              <Receipt className="w-4 h-4 text-gold-400" />
              Direct Support Line
            </button>
          </div>
        </div>

        {/* Inner Navigation Tabs */}
        <div className="flex border-b border-gold-200/50 pb-2 gap-4">
          <button
            onClick={() => setActiveTab('trips')}
            className={`font-sans text-sm font-bold pb-2 transition-all border-b-2 px-4 uppercase tracking-wider ${
              activeTab === 'trips'
                ? 'border-gold-500 text-secondary'
                : 'border-transparent text-gray-400 hover:text-secondary'
            }`}
          >
            My Bespoke Journeys
          </button>
          <button
            onClick={() => setActiveTab('wellness')}
            className={`font-sans text-sm font-bold pb-2 transition-all border-b-2 px-4 uppercase tracking-wider ${
              activeTab === 'wellness'
                ? 'border-gold-500 text-secondary'
                : 'border-transparent text-gray-400 hover:text-secondary'
            }`}
          >
            Wellness Vitality Check
          </button>
          <button
            onClick={() => setActiveTab('invoices')}
            className={`font-sans text-sm font-bold pb-2 transition-all border-b-2 px-4 uppercase tracking-wider ${
              activeTab === 'invoices'
                ? 'border-gold-500 text-secondary'
                : 'border-transparent text-gray-400 hover:text-secondary'
            }`}
          >
            Tax Invoices & SAC
          </button>
        </div>

        {/* Tab 1: Booked Journeys & Day-by-Day Accordion */}
        {activeTab === 'trips' && (
          <div className="space-y-6">
            {mockBookings.map((booking, idx) => (
              <div key={idx} className="bg-white rounded-3xl border border-gold-200/40 p-6 sm:p-8 shadow-md hover:shadow-lg transition-all space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gold-100">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gold-100 text-gold-800 font-mono">
                      {booking.type}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary mt-1.5">{booking.name}</h2>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-500" />
                      {booking.dates}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-xs font-bold font-sans">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {booking.status}
                    </span>
                    <p className="text-sm font-bold text-secondary mt-1.5 font-mono">
                      ₹{booking.total.toLocaleString('en-IN')} (incl. GST)
                    </p>
                  </div>
                </div>

                {/* Itinerary Accordion Display for tours */}
                {booking.itinerary && (
                  <div className="space-y-3">
                    <h3 className="font-sans text-xs uppercase font-bold tracking-widest text-gold-600">Day-by-Day Private Itinerary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {booking.itinerary.map((day, dIdx) => (
                        <div
                          key={dIdx}
                          onClick={() => setExpandedItinerary(expandedItinerary === dIdx ? null : dIdx)}
                          className="p-4 rounded-2xl bg-gold-50/30 border border-gold-200/30 hover:border-gold-300 transition-all cursor-pointer text-left"
                        >
                          <div className="flex justify-between items-center">
                            <h4 className="font-sans text-sm font-bold text-secondary flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-secondary text-gold-400 text-xs flex items-center justify-center font-mono">
                                {day.day}
                              </span>
                              {day.title}
                            </h4>
                            <Clock className="w-3.5 h-3.5 text-gold-500" />
                          </div>
                          <p className="text-xs text-gray-600 mt-2 pl-8 leading-relaxed">
                            {day.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features listing for hotel chambers */}
                {booking.features && (
                  <div className="space-y-2">
                    <h3 className="font-sans text-xs uppercase font-bold tracking-widest text-gold-600">Palatial Inclusion Inclusions</h3>
                    <div className="flex flex-wrap gap-2">
                      {booking.features.map((feat, fIdx) => (
                        <span key={fIdx} className="text-xs font-medium text-secondary bg-[#fbf9f1] px-3 py-1 rounded-full border border-gold-200/50">
                          &bull; {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Wellness Vitality Check */}
        {activeTab === 'wellness' && (
          <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gold-100">
              <Heart className="w-6 h-6 text-accent" />
              <h2 className="font-serif text-2xl font-bold text-secondary">Ayurvedic Wellness & Vitality Profile</h2>
            </div>
            
            <div className="p-6 rounded-2xl bg-green-50/50 border border-green-200/40 space-y-3">
              <h3 className="font-sans text-sm font-bold text-green-800 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-gold-500" />
                Active Resident Doctor Wellness Assessment
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed font-sans">
                {mockCustomer.wellnessStatus} Our dedicated BAMS and MD Ayurveda physicians cross-check your active itineraries against regional climates. For your upcoming tour in Rajasthan, specialized herbal coolers (Khus and Chandan mocktails) are pre-arranged at check-in points to balance thermal indices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="border border-gold-200/60 p-5 rounded-2xl space-y-2 bg-[#fbf9f1]/30">
                <h4 className="font-sans text-sm font-bold text-secondary">Dietary & Herbal Protocol</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Avoid extreme hot spices during daytime palace walking trails. Savor light basmati infusions, mint coolers, and mild coconut cream curries pre-notified to resort chefs.
                </p>
              </div>
              <div className="border border-gold-200/60 p-5 rounded-2xl space-y-2 bg-[#fbf9f1]/30">
                <h4 className="font-sans text-sm font-bold text-secondary">Suggested Activity Pacing</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Plan palace visits before 11:30 AM. Engage in early evening sound healing or relaxing Abhyanga treatments arranged at our certified partner luxury spas.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Tax Invoices & Indian SAC Codes */}
        {activeTab === 'invoices' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gold-200/40 p-8 shadow-md space-y-6">
              <div className="pb-4 border-b border-gold-100">
                <h2 className="font-serif text-2xl font-bold text-secondary">GST Invoice Summary & Tax Splits</h2>
                <p className="text-xs text-gray-500 mt-1 font-sans">
                  In compliance with Ministry of Finance and GST Council guidelines on Indian tourism services.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-gold-200 uppercase tracking-widest text-gold-600 font-bold">
                      <th className="py-3 px-4">Item & Code</th>
                      <th className="py-3 px-4">Dates</th>
                      <th className="py-3 px-4 text-right">Taxable Value</th>
                      <th className="py-3 px-4 text-right">GST Rate</th>
                      <th className="py-3 px-4 text-right">GST Amount</th>
                      <th className="py-3 px-4 text-right">Gross Total</th>
                      <th className="py-3 px-4 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-100 text-gray-700">
                    {mockBookings.map((booking, idx) => (
                      <tr key={idx} className="hover:bg-gold-50/20 transition-colors">
                        <td className="py-4 px-4 font-medium text-secondary">
                          <div>{booking.name}</div>
                          <span className="text-[9px] uppercase font-mono text-gray-400 bg-gray-50 px-1 rounded block mt-1 w-max">
                            {booking.taxType}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-gray-500">{booking.dates.split('(')[0]}</td>
                        <td className="py-4 px-4 text-right font-mono">₹{booking.price.toLocaleString('en-IN')}</td>
                        <td className="py-4 px-4 text-right font-mono">{booking.taxRate}%</td>
                        <td className="py-4 px-4 text-right font-mono text-gold-600">₹{booking.taxAmount.toLocaleString('en-IN')}</td>
                        <td className="py-4 px-4 text-right font-mono font-bold text-secondary">₹{booking.total.toLocaleString('en-IN')}</td>
                        <td className="py-4 px-4 text-center">
                          <button className="inline-flex items-center gap-1 text-gold-600 hover:text-gold-800 font-bold hover:underline">
                            <Download className="w-3.5 h-3.5" />
                            PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-[#fbf9f1] p-5 rounded-2xl border border-gold-200/50 space-y-3">
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-gold-600">GST Valuation Guidelines Implemented</h4>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-gray-600 leading-relaxed font-sans">
                  <li><strong>Tour Operator Services (SAC 9985):</strong> Assessed at a flat 5% GST without input tax credit (ITC) options.</li>
                  <li><strong>Hotel Accommodations (SAC 9963):</strong> Per-night room tariff threshold calculations:
                    <ul className="list-circle pl-5 space-y-1 mt-1">
                      <li>Declared Tariff below ₹7,500 per night → Attracts 12% GST (implemented for <em>Marari Sands Resort</em> at ₹6,500/night).</li>
                      <li>Declared Tariff of ₹7,500 or more per night → Attracts 18% GST (implemented for <em>Ananda Palace Garden Suite</em> at ₹28,000/night).</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
