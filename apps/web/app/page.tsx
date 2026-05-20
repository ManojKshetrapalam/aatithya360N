"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const featuredDestinations = [
  {
    name: 'Royal Rajasthan',
    slug: 'rajasthan',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=600&auto=format&fit=crop',
    tagline: 'Palaces, Forts & Desert Romance',
    count: '8 Tour Packages'
  },
  {
    name: 'Kerala Backwaters',
    slug: 'kerala',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600&auto=format&fit=crop',
    tagline: 'Emerald Lakes & Ayurvedic Retreats',
    count: '6 Tour Packages'
  },
  {
    name: 'Tropical Maldives',
    slug: 'maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop',
    tagline: 'Luxury Overwater Villas & Turquoise Reefs',
    count: '4 Tour Packages'
  }
];

const standardPackages = [
  {
    title: 'Grand Palace Heritage Expedition',
    slug: 'grand-palace-heritage-expedition',
    destination: 'Rajasthan',
    duration: '7 Days / 6 Nights',
    price: '₹85,000',
    originalPrice: '₹95,000',
    image: 'https://images.unsplash.com/photo-1477584305590-3a577fe2bc28?q=80&w=600&auto=format&fit=crop',
    highlights: ['Udaipur Lake Palace stay', 'Jaipur Fort Private Tour', 'Desert Dune Dinner'],
    rating: '4.9 (124 reviews)'
  },
  {
    title: 'Kerala Backwater Wellness & Ayurveda Spa',
    slug: 'kerala-backwater-wellness-ayurveda-spa',
    destination: 'Kerala',
    duration: '5 Days / 4 Nights',
    price: '₹55,000',
    originalPrice: '₹62,000',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop',
    highlights: ['Luxury Houseboat Cruise', 'Organic Ayurveda Therapies', 'Athirappilly Fall Trek'],
    rating: '4.8 (98 reviews)'
  },
  {
    title: 'Bespoke Palatial Retreat & Island Romance',
    slug: 'bespoke-palatial-retreat-island-romance',
    destination: 'Maldives',
    duration: '6 Days / 5 Nights',
    price: '₹1,45,000',
    originalPrice: '₹1,65,000',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop',
    highlights: ['Sunset Pool Overwater Villa', 'Private Reef Snorkeling', 'Michelin Star Dining'],
    rating: '5.0 (86 reviews)'
  }
];

const featuredBlogs = [
  {
    title: 'The Art of Royal Hospitality: Inside Udaipur\'s Palatial Paradises',
    slug: 'art-of-royal-hospitality-udaipur',
    author: 'Maharaja Digvijay Singh',
    date: 'May 18, 2026',
    category: 'Heritage Travel',
    image: 'https://images.unsplash.com/photo-1598890790684-14ac229e7314?q=80&w=400&auto=format&fit=crop',
    summary: 'Explore the profound philosophy of "Atithi Devo Bhava" as practiced in the floating palaces and mountain fortresses of Mewar...'
  },
  {
    title: 'A Sensory Guide to Spice Plantations and Healing Therapies of Kerala',
    slug: 'sensory-guide-spice-plantations-kerala',
    author: 'Dr. Ananya Nair',
    date: 'May 12, 2026',
    category: 'Wellness & Healing',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop',
    summary: 'Unlock ancient holistic healing paths through a comprehensive exploration of traditional Indian Ayurveda, spice extraction, and sound therapy...'
  }
];

export default function HomePage() {
  const [searchDest, setSearchDest] = useState('');
  const [searchMonth, setSearchMonth] = useState('');
  const [searchStyle, setSearchStyle] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/packages?dest=${searchDest}&month=${searchMonth}&style=${searchStyle}`;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION (Parallax Backdrop + Elegant Glass Overlay) */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop"
            alt="Bespoke Luxury Travel Backdrop"
            fill
            className="object-cover scale-105 filter brightness-[0.75]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/35" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <span className="font-serif text-lg md:text-xl text-gold-300 font-medium tracking-widest block mb-4 uppercase animate-fade-in">
            Refined Journeys • Impeccable Hospitality
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-md">
            Atithi Devo Bhava, <br />
            <span className="luxury-text-gradient bg-gradient-to-r from-gold-300 to-gold-100">Elevated to Artistry</span>
          </h1>
          <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed font-light drop-shadow">
            Experience hand-selected heritage palaces, bespoke island retreats, organic ayurvedic wellness escapes, and dynamic group tours engineered for the discerning explorer.
          </p>

          {/* Search Panel (AdSense Conversion Hook) */}
          <form
            onSubmit={handleSearch}
            className="glass-panel text-gray-800 rounded-2xl md:rounded-full p-4 md:py-3 md:px-6 shadow-2xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 items-center"
          >
            <div className="flex flex-col text-left px-3">
              <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Destination</label>
              <select
                value={searchDest}
                onChange={(e) => setSearchDest(e.target.value)}
                className="bg-transparent border-0 border-b border-gray-200 md:border-b-0 focus:ring-0 text-sm font-semibold p-0 text-secondary focus:outline-none"
              >
                <option value="">Any Destination</option>
                <option value="rajasthan">Rajasthan</option>
                <option value="kerala">Kerala</option>
                <option value="maldives">Maldives</option>
              </select>
            </div>

            <div className="flex flex-col text-left px-3 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0">
              <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Trip Style</label>
              <select
                value={searchStyle}
                onChange={(e) => setSearchStyle(e.target.value)}
                className="bg-transparent border-0 border-b border-gray-200 md:border-b-0 focus:ring-0 text-sm font-semibold p-0 text-secondary focus:outline-none"
              >
                <option value="">All Styles</option>
                <option value="heritage">Heritage & Palace</option>
                <option value="wellness">Ayurveda & Spa</option>
                <option value="romance">Bespoke Romance</option>
                <option value="group">Group Expeditions</option>
              </select>
            </div>

            <div className="flex flex-col text-left px-3 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0">
              <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Travel Month</label>
              <select
                value={searchMonth}
                onChange={(e) => setSearchMonth(e.target.value)}
                className="bg-transparent border-0 border-b border-gray-200 md:border-b-0 focus:ring-0 text-sm font-semibold p-0 text-secondary focus:outline-none"
              >
                <option value="">Select Month</option>
                <option value="june">June 2026</option>
                <option value="july">July 2026</option>
                <option value="august">August 2026</option>
                <option value="september">September 2026</option>
              </select>
            </div>

            <button
              type="submit"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/95 py-3.5 px-6 rounded-xl md:rounded-full font-semibold transition-all shadow-md text-sm tracking-wide"
            >
              Search Journeys
            </button>
          </form>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION GRID */}
      <section className="py-20 bg-gold-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">The Aatithya Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary">
              Luxury Redefined, Authenticity Guaranteed
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
              <div className="text-primary mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-secondary mb-2">Heritage Palaces</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct partnerships with iconic properties, giving you access to royalty suites and private garden view chambers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
              <div className="text-primary mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A2 2 0 013 15.485V5.132a2 2 0 011.082-1.789l5.447-2.724a2 2 0 011.87 0l5.447 2.724A2 2 0 0118 5.132v10.353a2 2 0 01-1.082 1.789l-5.447 2.724a2 2 0 01-1.87 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-secondary mb-2">Dynamic Itineraries</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Expertly structured paces that balance deep cultural immersion and slow, relaxing personal rejuvenation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
              <div className="text-primary mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-secondary mb-2">Secure Taxation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Fully compliant invoicing under direct Indian HSN/SAC GST splits, ensuring clean corporate filing records.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gold-100 hover:shadow-md transition-shadow">
              <div className="text-primary mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-bold text-secondary mb-2">24/7 Operations Room</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct access to active tour coordinators who navigate weather, logs, and upgrades, ensuring zero stress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">Majestic Vistas</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary">
                Explore Featured Regions
              </h2>
            </div>
            <Link href="/destinations" className="text-gold-600 hover:text-gold-700 font-semibold text-sm flex items-center gap-1 group mt-4 md:mt-0">
              View All Destinations
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDestinations.map((dest) => (
              <Link key={dest.name} href={`/destinations/${dest.slug}`} className="group relative h-96 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="bg-gold-500 text-secondary text-xs font-semibold px-2.5 py-1 rounded-md mb-2 inline-block">
                    {dest.count}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-xs text-white/80 font-light">{dest.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PREMIUM PACKAGE CARDS */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">Curated Journeys</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary">
                Signature Palatial Packages
              </h2>
            </div>
            <Link href="/packages" className="text-gold-600 hover:text-gold-700 font-semibold text-sm flex items-center gap-1 group mt-4 md:mt-0">
              Explore All Tour Packages
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {standardPackages.map((pkg) => (
              <div key={pkg.title} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col">
                <div className="relative h-64 w-full">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-secondary">
                    {pkg.duration}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-gold-500 text-secondary font-semibold text-xs px-2.5 py-1 rounded-md">
                    GST Compliant (5%)
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-xs text-muted-foreground uppercase font-bold tracking-wider mb-2">
                      <span>{pkg.destination}</span>
                      <span className="text-gold-600">{pkg.rating}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-secondary mb-3 hover:text-primary transition-colors">
                      <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {pkg.highlights.map((hl) => (
                        <li key={hl} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                          {hl}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                    <div>
                      <span className="text-xs text-muted-foreground line-through block">{pkg.originalPrice}</span>
                      <span className="text-xl font-bold text-secondary">{pkg.price}</span>
                      <span className="text-[10px] text-muted-foreground block font-light">Per Traveller</span>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2 rounded-lg font-sans text-xs font-bold transition-all shadow"
                    >
                      Book Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE ITINERARY CTA BANNER */}
      <section className="relative py-24 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop"
            alt="Map and Itinerary details backdrop"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <span className="font-serif text-sm font-semibold text-gold-400 uppercase tracking-widest block mb-3">
            Bespoke Luxury Planner
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Unable to Find Your Ideal Palace Path?
          </h2>
          <p className="text-sm sm:text-base text-secondary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Engage our advanced multi-stage interactive planner. Outline your pacing, regional interests, family dimensions, and dining styles. Our round-robin assigned sales expert will craft a custom digital proposal within 6 hours.
          </p>
          <Link
            href="/itinerary"
            className="bg-gold-500 hover:bg-gold-600 text-secondary px-8 py-3.5 rounded-full font-sans text-sm font-bold tracking-wide transition-all shadow-lg hover:shadow-xl inline-block"
          >
            Design Your Custom Itinerary
          </Link>
        </div>
      </section>

      {/* 6. EDITORIAL BLOG TEASER */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">Aatithya Chronicles</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary">
              Travel Chronicles & Cultural Guides
            </h2>
            <p className="text-sm text-muted-foreground mt-2">Authoritative travel journals verified by heritage scholars and certified naturalists.</p>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {featuredBlogs.map((blog) => (
              <div key={blog.title} className="flex flex-col sm:flex-row gap-6 items-start bg-white rounded-2xl p-6 shadow-sm border border-gold-100/50 hover:shadow-md transition-shadow">
                <div className="relative w-full sm:w-48 h-48 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-500/10 px-2 py-0.5 rounded-md mb-2 inline-block">
                      {blog.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-secondary mb-2 hover:text-primary transition-colors leading-snug">
                      <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground font-light leading-relaxed mb-4">
                      {blog.summary}
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-muted-foreground border-t border-gray-100 pt-3">
                    <span>By <strong>{blog.author}</strong></span>
                    <span>{blog.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION (AdSense & Informational SEO Support) */}
      <section className="py-20 bg-gold-50/30 border-t border-gold-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">Traveller Inquiries</span>
            <h2 className="font-serif text-3xl font-bold text-secondary">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground mt-2">Critical information regarding tax structures, booking guarantees, and local guidance.</p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gold-100/50">
              <h3 className="font-serif text-base font-bold text-secondary mb-2">How is GST calculated on AATITHYA360 bookings?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                In strict compliance with the Government of India taxation guidelines, tour packages are subject to a flat **5% GST (SAC code 9985)** without Input Tax Credit benefits. Hotel room tariffs are subject to a dynamic scale: rooms with a per-night tariff under **₹7,500** attract **12% GST**, whereas tariffs equal to or exceeding **₹7,500** attract **18% GST**. Comprehensive breakdowns are shown on your invoice.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gold-100/50">
              <h3 className="font-serif text-base font-bold text-secondary mb-2">What is the custom itinerary proposal timeframe?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                When you submit a detailed request through our Custom Itinerary Builder, the CRM assigns your inquiry using our balanced load allocation engine. A dedicated tour designer will outline a day-by-day sequence and deliver a comprehensive proposal with transparent pricing to your email/phone within **6 hours**.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gold-100/50">
              <h3 className="font-serif text-base font-bold text-secondary mb-2">Are all inventory listings and room calendars live?</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. Our platform integrates high-concurrency transactional room locking. Room availability dates are synchronised in real time with our regional palatial partners. When you lock a calendar date, the inventory reduces instantly to ensure zero double-booking issues.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
