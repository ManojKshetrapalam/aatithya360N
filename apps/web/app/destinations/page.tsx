"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const destinationsData = [
  {
    name: 'Royal Rajasthan',
    slug: 'rajasthan',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600&auto=format&fit=crop',
    packagesCount: 8,
    hotelsCount: 12,
    description: 'Traverse magnificent sand dunes, lake palaces, and towering fortress walls of Mewar and Marwar. Experience a living legacy of hospitality.',
    highlights: ['Udaipur Lake Palaces', 'Jodhpur Sun Fort', 'Jaipur Pink Terraces']
  },
  {
    name: 'Emerald Kerala',
    slug: 'kerala',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600&auto=format&fit=crop',
    packagesCount: 6,
    hotelsCount: 9,
    description: 'Cruise tranquil brackish lagoons in bespoke kettuvallam houseboats, indulge in certified organic ayurvedic therapies, and trek spice-laden slopes.',
    highlights: ['Alappuzha Houseboats', 'Munnar Tea Ridges', 'Varkala Beach Cliffs']
  },
  {
    name: 'Tropical Maldives',
    slug: 'maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop',
    packagesCount: 4,
    hotelsCount: 6,
    description: 'Immerse in turquoise overwater pool villas, explore pristine coral reefs teaming with marine life, and dine at submerged oceanic tables.',
    highlights: ['Submerged Glass Restaurants', 'Sunset Overwater Suites', 'Private Reef Snorkeling']
  }
];

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = destinationsData.filter((dest) =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12 bg-gold-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">
            World of Aatithya
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-secondary tracking-tight">
            Our Signature Destinations
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed font-light">
            We operate exclusively in regions where we can guarantee peerless premium lodging, verified logistics, and native scholarly guidance.
          </p>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Dynamic Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search majestic regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-gray-800 placeholder:text-gray-400 border border-gold-200 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 shadow-sm"
            />
            <span className="absolute right-5 top-3.5 text-gray-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </div>
        </div>

        {/* Destinations Listings Grid */}
        <div className="space-y-16">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((dest, idx) => (
              <div
                key={dest.slug}
                className={`flex flex-col lg:flex-row gap-8 items-stretch ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image Section */}
                <div className="relative w-full lg:w-1/2 h-96 lg:h-auto min-h-[350px] rounded-2xl overflow-hidden shadow-lg group">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-1/2 flex flex-col justify-between p-4 sm:p-8 bg-white border border-gold-100 rounded-2xl shadow-sm">
                  <div>
                    <div className="flex gap-4 mb-4">
                      <span className="bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1 rounded-full">
                        {dest.packagesCount} Packages
                      </span>
                      <span className="bg-gold-500/10 text-gold-700 text-xs font-semibold px-3 py-1 rounded-full">
                        {dest.hotelsCount} Verified Resorts
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-secondary mb-4">
                      {dest.name}
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light mb-6">
                      {dest.description}
                    </p>

                    <h4 className="text-xs uppercase tracking-wider text-primary font-bold mb-3">
                      Exclusive Curated Highlights:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {dest.highlights.map((hl) => (
                        <li key={hl} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {hl}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-gray-100 mt-auto">
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-6 py-3 rounded-lg font-sans text-xs font-bold transition-all shadow"
                    >
                      Explore Destination
                    </Link>
                    <Link
                      href={`/packages?dest=${dest.slug}`}
                      className="border border-gold-500 text-gold-600 hover:bg-gold-50 px-6 py-3 rounded-lg font-sans text-xs font-bold transition-all"
                    >
                      View Tour Packages
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white border border-dashed border-gray-200 rounded-2xl">
              <p className="text-muted-foreground mb-4">No matching destinations found.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="bg-secondary text-white text-xs font-semibold px-4 py-2 rounded-lg"
              >
                Clear Search Query
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
