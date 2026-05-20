"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function CustomItineraryBuilderPage() {
  const [step, setStep] = useState(1);
  const [region, setRegion] = useState('');
  const [pacing, setPacing] = useState('');
  const [style, setStyle] = useState('');
  const [adults, setAdults] = useState(2);
  const [durationDays, setDurationDays] = useState(6);
  const [travelMonth, setTravelMonth] = useState('June 2026');
  const [notes, setNotes] = useState('');

  // Contact Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNextStep = () => setStep((s) => Math.min(4, s + 1));
  const handlePrevStep = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate CRM Lead ingestion with balanced round-robin routing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="py-16 bg-gold-50/15 min-h-[80vh] flex items-center justify-center font-sans">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {isSuccess ? (
          /* SUCCESS STATE PANEL */
          <div className="bg-white border border-gold-200 rounded-3xl p-8 text-center shadow-xl">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl font-bold text-secondary mb-3">Custom Proposal Queued</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-lg mx-auto">
              Welcome to the bespoke journey circle, <strong>{name}</strong>. Your custom planning lead has been assigned via our round-robin balancing matrix to our elite sales expert.
            </p>
            <div className="bg-gold-50/50 p-6 rounded-xl border border-gold-200/60 text-left space-y-2 mb-8 text-xs">
              <div>
                <span className="text-muted-foreground font-semibold uppercase">Curated Region:</span>
                <span className="font-bold text-secondary ml-2">{region === 'rajasthan' ? 'Royal Rajasthan' : region === 'kerala' ? 'Emerald Kerala' : 'Tropical Maldives'}</span>
              </div>
              <div className="border-t border-gold-200/50 pt-2">
                <span className="text-muted-foreground font-semibold uppercase">Pacing:</span>
                <span className="font-semibold text-secondary ml-2">{pacing.toUpperCase()} Trip Style</span>
              </div>
              <div className="border-t border-gold-200/50 pt-2">
                <span className="text-muted-foreground font-semibold uppercase">Total Travellers:</span>
                <span className="font-semibold text-secondary ml-2">{adults} Adult(s) ({durationDays} Days duration)</span>
              </div>
              <div className="border-t border-gold-200/50 pt-2 text-emerald-700 font-semibold">
                <span>✦ Active Routing: Concierge Operations Suite (Proposal Delivery within 6 Hrs)</span>
              </div>
            </div>
            <Link href="/" className="bg-secondary text-white px-8 py-3.5 rounded-full font-bold text-xs shadow-md">
              Return to Home Portal
            </Link>
          </div>
        ) : (
          /* MULTI STEP PLANNER INTERFACE */
          <div className="bg-white rounded-3xl border border-gold-100 shadow-xl p-8 sm:p-12">
            {/* Step Indicators */}
            <div className="flex justify-between items-center mb-12 max-w-md mx-auto">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step >= s
                        ? 'bg-secondary text-secondary-foreground shadow-md'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 transition-all ${
                        step > s ? 'bg-secondary' : 'bg-gray-100'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* STEP 1: DESTINATION SELECTION */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs uppercase font-bold text-primary tracking-widest block mb-1">Stage 01 / 04</span>
                    <h3 className="font-serif text-2xl font-bold text-secondary">Choose Your Curated Expedition Domain</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'rajasthan', title: 'Royal Rajasthan', desc: 'Citadels & Deserts', icon: '🏰' },
                      { id: 'kerala', title: 'Emerald Kerala', desc: 'Lagoons & Ayurveda', icon: '🌴' },
                      { id: 'maldives', title: 'Tropical Maldives', desc: 'Overwater Luxury', icon: '🐠' },
                    ].map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setRegion(item.id)}
                        className={`p-6 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                          region === item.id
                            ? 'border-gold-500 bg-gold-50/20 shadow-md scale-102'
                            : 'border-gray-100 bg-white hover:border-gold-300'
                        }`}
                      >
                        <span className="text-3xl block mb-2">{item.icon}</span>
                        <h4 className="font-serif text-sm font-bold text-secondary mb-1">{item.title}</h4>
                        <p className="text-[10px] text-muted-foreground font-light">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      disabled={!region}
                      onClick={handleNextStep}
                      className="bg-secondary text-secondary-foreground disabled:bg-gray-100 disabled:text-gray-400 px-6 py-2.5 rounded-lg font-bold text-xs shadow hover:shadow-md transition-all"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: TRAVEL PARTICULARS */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs uppercase font-bold text-primary tracking-widest block mb-1">Stage 02 / 04</span>
                    <h3 className="font-serif text-2xl font-bold text-secondary">Enter Travel Dimensions</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Guests</label>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        required
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Trip Duration (Days)</label>
                      <input
                        type="number"
                        min="3"
                        max="30"
                        required
                        value={durationDays}
                        onChange={(e) => setDurationDays(Number(e.target.value))}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Departure Target Month</label>
                      <select
                        value={travelMonth}
                        onChange={(e) => setTravelMonth(e.target.value)}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      >
                        <option value="June 2026">June 2026</option>
                        <option value="July 2026">July 2026</option>
                        <option value="August 2026">August 2026</option>
                        <option value="September 2026">September 2026</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="border border-gray-200 text-gray-500 px-6 py-2.5 rounded-lg font-bold text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="bg-secondary text-secondary-foreground px-6 py-2.5 rounded-lg font-bold text-xs shadow transition-all"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: TRIP STYLE AND PACING */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs uppercase font-bold text-primary tracking-widest block mb-1">Stage 03 / 04</span>
                    <h3 className="font-serif text-2xl font-bold text-secondary">Choose Trip Pacing & Core Focus</h3>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">Pacing Style</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { id: 'relaxed', title: 'Slow & Rejuvenating', desc: 'Late mornings, deep spa sessions, 2-night min stays.' },
                        { id: 'immersive', title: 'Balanced Culture', desc: 'Moderate highlights tours, local dining, expert guiding.' },
                        { id: 'exploratory', title: 'High Adventure', desc: 'Fast hikes, multi-city road transfers, sunset safaris.' },
                      ].map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setPacing(item.id)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all ${
                            pacing === item.id
                              ? 'border-gold-500 bg-gold-50/10'
                              : 'border-gray-100 bg-white hover:border-gold-200'
                          }`}
                        >
                          <h4 className="font-serif text-xs font-bold text-secondary mb-1">{item.title}</h4>
                          <p className="text-[9px] text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col pt-4">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                        Specific Palace requests (Dietary, room styles, private guides)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="E.g., Require fully vegetarian Jain gourmet meals, sunset view room upgrades, or wheel-chair accessible transport options..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="bg-transparent border border-gray-200 rounded-lg p-3 text-xs text-secondary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="border border-gray-200 text-gray-500 px-6 py-2.5 rounded-lg font-bold text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={!pacing}
                      onClick={handleNextStep}
                      className="bg-secondary text-secondary-foreground disabled:bg-gray-100 disabled:text-gray-400 px-6 py-2.5 rounded-lg font-bold text-xs shadow transition-all"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CONTACT & CRM INGEST */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs uppercase font-bold text-primary tracking-widest block mb-1">Stage 04 / 04</span>
                    <h3 className="font-serif text-2xl font-bold text-secondary">Finalise Your Digital Identity</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">FullName</label>
                      <input
                        type="text"
                        required
                        placeholder="Honourable Guest FullName"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Registered Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="E.g., info@aatithya360.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Active Contact Mobile Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="E.g., +91 99999 99999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-transparent border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-secondary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-6 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="border border-gray-200 text-gray-500 px-6 py-2.5 rounded-lg font-bold text-xs"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-accent hover:bg-accent/90 text-white font-sans font-bold text-xs px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all flex justify-center items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Securing Custom Lead...
                        </>
                      ) : (
                        'Generate Custom Digital Proposal'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
