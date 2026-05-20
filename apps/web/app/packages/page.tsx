"use client";

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

const toursData = [
  {
    title: 'Grand Palace Heritage Expedition',
    slug: 'grand-palace-heritage-expedition',
    destination: 'rajasthan',
    duration: '7 Days / 6 Nights',
    price: 85000,
    originalPrice: '₹95,000',
    image: 'https://images.unsplash.com/photo-1477584305590-3a577fe2bc28?q=80&w=600&auto=format&fit=crop',
    highlights: ['Udaipur Lake Palace stay', 'Jaipur Fort Private Tour', 'Desert Dune Dinner'],
    rating: '4.9',
    style: 'heritage',
    month: 'june'
  },
  {
    title: 'Kerala Backwater Wellness & Ayurveda Spa',
    slug: 'kerala-backwater-wellness-ayurveda-spa',
    destination: 'kerala',
    duration: '5 Days / 4 Nights',
    price: 55000,
    originalPrice: '₹62,000',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop',
    highlights: ['Luxury Houseboat Cruise', 'Organic Ayurveda Therapies', 'Athirappilly Fall Trek'],
    rating: '4.8',
    style: 'wellness',
    month: 'july'
  },
  {
    title: 'Bespoke Palatial Retreat & Island Romance',
    slug: 'bespoke-palatial-retreat-island-romance',
    destination: 'maldives',
    duration: '6 Days / 5 Nights',
    price: 145000,
    originalPrice: '₹1,65,000',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop',
    highlights: ['Sunset Pool Overwater Villa', 'Private Reef Snorkeling', 'Michelin Star Dining'],
    rating: '5.0',
    style: 'romance',
    month: 'june'
  }
];

function PackagesList() {
  const searchParams = useSearchParams();
  const [selectedDest, setSelectedDest] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [priceRange, setPriceRange] = useState(200000);

  useEffect(() => {
    const dest = searchParams.get('dest');
    const style = searchParams.get('style');
    const month = searchParams.get('month');
    if (dest) setSelectedDest(dest);
    if (style) setSelectedStyle(style);
    if (month) setSelectedMonth(month);
  }, [searchParams]);

  const filteredTours = toursData.filter((tour) => {
    const matchDest = selectedDest ? tour.destination === selectedDest : true;
    const matchStyle = selectedStyle ? tour.style === selectedStyle : true;
    const matchMonth = selectedMonth ? tour.month === selectedMonth : true;
    const matchPrice = tour.price <= priceRange;
    return matchDest && matchStyle && matchMonth && matchPrice;
  });

  return (
    <div className="py-12 bg-gold-50/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">
            Palace Journeys
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-secondary tracking-tight">
            Curated Signature Expeditions
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed font-light">
            Each tour is fully loaded with verified palatial stays, seamless logistical routing, 5% Indian HSN/SAC GST splits, and dedicated guides.
          </p>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="bg-white p-6 rounded-2xl border border-gold-100/50 shadow-sm space-y-6 h-fit">
            <h3 className="font-serif text-lg font-bold text-secondary border-b border-gray-100 pb-3">
              Refine Expeditions
            </h3>

            {/* Destination filter */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Region</label>
              <select
                value={selectedDest}
                onChange={(e) => setSelectedDest(e.target.value)}
                className="bg-transparent border border-gray-200 rounded-lg p-2.5 text-xs text-secondary focus:outline-none focus:border-gold-500"
              >
                <option value="">Any Region</option>
                <option value="rajasthan">Royal Rajasthan</option>
                <option value="kerala">Emerald Kerala</option>
                <option value="maldives">Tropical Maldives</option>
              </select>
            </div>

            {/* Style filter */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Travel Style</label>
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="bg-transparent border border-gray-200 rounded-lg p-2.5 text-xs text-secondary focus:outline-none focus:border-gold-500"
              >
                <option value="">Any Style</option>
                <option value="heritage">Heritage & Palace</option>
                <option value="wellness">Ayurveda & Spa</option>
                <option value="romance">Bespoke Romance</option>
              </select>
            </div>

            {/* Month filter */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Departure Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-transparent border border-gray-200 rounded-lg p-2.5 text-xs text-secondary focus:outline-none focus:border-gold-500"
              >
                <option value="">Any Month</option>
                <option value="june">June 2026</option>
                <option value="july">July 2026</option>
              </select>
            </div>

            {/* Price Slider */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                Max Price: ₹{priceRange.toLocaleString()}
              </label>
              <input
                type="range"
                min="40000"
                max="200000"
                step="5000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-gold-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>₹40,000</span>
                <span>₹2,00,000</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedDest('');
                setSelectedStyle('');
                setSelectedMonth('');
                setPriceRange(200000);
              }}
              className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs py-2 rounded-lg transition-all"
            >
              Reset All Filters
            </button>
          </div>

          {/* Tour Listings Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTours.length > 0 ? (
                filteredTours.map((pkg) => (
                  <div key={pkg.title} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gold-100 hover:shadow-md transition-all flex flex-col justify-between">
                    <div className="relative h-60 w-full">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 bg-white/95 text-secondary text-[10px] font-bold px-3 py-1 rounded-full shadow">
                        {pkg.duration}
                      </span>
                    </div>

                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-2">
                          <span className="bg-gold-500/10 text-gold-700 px-2 py-0.5 rounded-md font-semibold">
                            {pkg.style}
                          </span>
                          <span className="text-gold-600">★ {pkg.rating}</span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-secondary mb-3 leading-snug">
                          {pkg.title}
                        </h3>
                        <ul className="space-y-1.5 mb-6 text-xs text-muted-foreground font-light">
                          {pkg.highlights.map((hl) => (
                            <li key={hl} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                              {hl}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                        <div>
                          <span className="text-[10px] text-muted-foreground line-through block">{pkg.originalPrice}</span>
                          <span className="text-lg font-bold text-secondary">₹{pkg.price.toLocaleString()}</span>
                          <span className="text-[9px] text-muted-foreground block font-light">5% GST Splitting Compliant</span>
                        </div>
                        <Link
                          href={`/packages/${pkg.slug}`}
                          className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2.5 rounded-lg font-sans text-xs font-bold transition-all shadow"
                        >
                          Book Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                  <p className="text-muted-foreground mb-4">No signature expeditions match your specific search criteria.</p>
                  <p className="text-xs text-muted-foreground/75 mb-6 max-w-sm mx-auto">
                    Try relaxing your budget filter or check our custom planner to design a completely bespoke itinerary.
                  </p>
                  <Link href="/itinerary" className="bg-secondary text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow">
                    Create Custom Itinerary
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense fallback={
      <div className="py-20 text-center text-secondary font-serif bg-[#fbf9f1] min-h-screen flex items-center justify-center flex-col gap-4">
        <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-sans tracking-wide text-gray-500">Loading Signature Expeditions...</p>
      </div>
    }>
      <PackagesList />
    </Suspense>
  );
}
