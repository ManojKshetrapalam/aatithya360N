"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const hotelsData = [
  {
    name: 'The Umaid Palace Landmark Resort',
    slug: 'umaid-palace-resort',
    destination: 'rajasthan',
    stars: 5,
    basePrice: 14500,
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop',
    amenities: ['Private Plunge Pool', 'Ayurveda Holistic Spa', 'Fine Dining Pavilions', 'Royal Garden Suites'],
    address: 'Umaid Bhawan Marg, Jodhpur, Rajasthan - 342006'
  },
  {
    name: 'The Kumarakom Backwater Sanctuary',
    slug: 'kumarakom-backwater-sanctuary',
    destination: 'kerala',
    stars: 5,
    basePrice: 9800,
    coverImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600&auto=format&fit=crop',
    amenities: ['Houseboat Mooring', 'Yoga Mandapam', 'Lagoon Infinity Pool', 'Bespoke Ayurveda Center'],
    address: 'Vembanad Lake Lagoon Coast, Kumarakom, Kerala - 686563'
  },
  {
    name: 'The Kudadoo Coral Sand Lagoon Hotel',
    slug: 'kudadoo-coral-hotel',
    destination: 'maldives',
    stars: 5,
    basePrice: 42000,
    coverImage: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600&auto=format&fit=crop',
    amenities: ['Oceanfront Pool Villa', 'Submerged Wine Cellar', '24/7 Island Bulter', 'PADI Dive Center'],
    address: 'Lhaviyani Atoll, Kudadoo Private Island, Maldives - 07020'
  }
];

export default function HotelsPage() {
  const [selectedDest, setSelectedDest] = useState('');
  const [minStars, setMinStars] = useState(0);

  const filteredHotels = hotelsData.filter((hotel) => {
    const matchDest = selectedDest ? hotel.destination === selectedDest : true;
    const matchStars = hotel.stars >= minStars;
    return matchDest && matchStars;
  });

  return (
    <div className="py-12 bg-gold-50/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">
            Palace Lodges
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-secondary tracking-tight">
            Verified Premium Resorts & Sanctuaries
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed font-light">
            Indulge in 100% verified palatial suites. Enjoy live availability tracking, secure room reserves, and dynamic 12%/18% Indian HSN/SAC GST splits.
          </p>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="bg-white p-6 rounded-2xl border border-gold-100/50 shadow-sm space-y-6 h-fit">
            <h3 className="font-serif text-lg font-bold text-secondary border-b border-gray-100 pb-3">
              Refine Lodgings
            </h3>

            {/* Region Selection */}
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

            {/* Star Rating Selection */}
            <div className="flex flex-col">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Resort Rating</label>
              <select
                value={minStars}
                onChange={(e) => setMinStars(Number(e.target.value))}
                className="bg-transparent border border-gray-200 rounded-lg p-2.5 text-xs text-secondary focus:outline-none focus:border-gold-500"
              >
                <option value="0">All Ratings</option>
                <option value="5">5 Star Palatial</option>
                <option value="4">4 Star & Above</option>
              </select>
            </div>

            <button
              onClick={() => {
                setSelectedDest('');
                setMinStars(0);
              }}
              className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs py-2 rounded-lg transition-all"
            >
              Reset Filters
            </button>
          </div>

          {/* Hotels Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredHotels.length > 0 ? (
                filteredHotels.map((ht) => (
                  <div key={ht.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gold-100 hover:shadow-md transition-all flex flex-col justify-between">
                    <div className="relative h-60 w-full">
                      <Image
                        src={ht.coverImage}
                        alt={ht.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 bg-white/95 text-secondary text-[10px] font-bold px-3 py-1 rounded-full shadow">
                        {'★'.repeat(ht.stars)} Luxury Suite
                      </span>
                    </div>

                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">
                          {ht.destination}
                        </div>
                        <h3 className="font-serif text-lg font-bold text-secondary mb-2 leading-snug">
                          {ht.name}
                        </h3>
                        <p className="text-[11px] text-muted-foreground mb-4 font-light leading-relaxed">
                          📍 {ht.address}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {ht.amenities.map((am) => (
                            <span key={am} className="bg-gold-500/10 text-gold-700 text-[10px] font-medium px-2 py-0.5 rounded">
                              {am}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                        <div>
                          <span className="text-[10px] text-muted-foreground block">Suites Starting At</span>
                          <span className="text-base font-bold text-secondary">₹{ht.basePrice.toLocaleString()}</span>
                          <span className="text-[9px] text-muted-foreground block font-light">Excluding 12%/18% GST</span>
                        </div>
                        <Link
                          href={`/hotels/${ht.slug}`}
                          className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2.5 rounded-lg font-sans text-xs font-bold transition-all shadow"
                        >
                          Book Rooms
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                  <p className="text-muted-foreground mb-4">No verified resorts match your selection.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
