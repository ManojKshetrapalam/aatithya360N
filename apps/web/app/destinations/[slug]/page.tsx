"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const regionDetailsData: Record<string, {
  name: string;
  bannerImage: string;
  description: string;
  longDescription: string;
  bestTime: string;
  culture: string;
  highlights: string[];
  packages: Array<{ title: string; duration: string; price: string; originalPrice: string; image: string; slug: string }>;
  hotels: Array<{ name: string; stars: number; price: string; image: string; slug: string }>;
}> = {
  rajasthan: {
    name: 'Royal Rajasthan',
    bannerImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
    description: 'Land of Maharajas, Floating Palaces, and Majestic Forts.',
    longDescription: 'Rajasthan is India\'s archetype of heritage, romance, and artistic craftsmanship. The region displays architectural wonders ranging from float-like marble island palaces in Udaipur to massive hill fortresses in Jodhpur, Amber, and Chittorgarh. AATITHYA360 maintains exclusive corporate relationships with Royal palaces-turned-hotels, enabling private entry, private guides, and customized camel safari luxury camps in the golden dunes of Jaisalmer.',
    bestTime: 'October to March (Warm sunny days, cool sand desert nights)',
    culture: 'Authentic Mewar hospitality, traditional Ghoomar folk performances, and rich royal gastronomy classes.',
    highlights: [
      'Private sunset boat rides on Lake Pichola with access to the royal museum.',
      'Curated tours of the Amber Palace Fort with heritage historical scholars.',
      'Private dune campfires in Jaisalmer featuring native desert musicians.'
    ],
    packages: [
      {
        title: 'Grand Palace Heritage Expedition',
        duration: '7 Days / 6 Nights',
        price: '₹85,000',
        originalPrice: '₹95,000',
        image: 'https://images.unsplash.com/photo-1477584305590-3a577fe2bc28?q=80&w=600&auto=format&fit=crop',
        slug: 'grand-palace-heritage-expedition'
      }
    ],
    hotels: [
      {
        name: 'The Umaid Palace Landmark Resort',
        stars: 5,
        price: '₹14,500 / night',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop',
        slug: 'umaid-palace-resort'
      }
    ]
  },
  kerala: {
    name: 'Emerald Kerala',
    bannerImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1200&auto=format&fit=crop',
    description: 'God\'s Own Country, Backwaters, and Ayurvedic Sanctuaries.',
    longDescription: 'Kerala is a tropical paradise defined by its vast network of brackish lagoons, emerald tea-growing ridges, and ancient wellness sciences. AATITHYA360 bridges luxury travel and holistic healing. Our journeys take you on premium handcrafted kettuvallam houseboats that drift silently past coconut groves, leading to certified organic Ayurvedic spas tucked away in the foggy hills of Munnar or atop the coastal cliffs of Varkala.',
    bestTime: 'September to May (Pleasant weather, ideal for Ayurvedic spa rejuvenation)',
    culture: 'Kathakali classical dance stories, organic farm-to-table plantain meals, and traditional martial arts (Kalaripayattu).',
    highlights: [
      'Handcrafted luxury houseboat journeys through the Vembanad Lake lagoons.',
      'Individualised daily therapies supervised by board-certified Ayurvedic doctors.',
      'Guided spice plantation walks exploring organic cardamom, vanilla, and pepper.'
    ],
    packages: [
      {
        title: 'Kerala Backwater Wellness & Ayurveda Spa',
        duration: '5 Days / 4 Nights',
        price: '₹55,000',
        originalPrice: '₹62,000',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600&auto=format&fit=crop',
        slug: 'kerala-backwater-wellness-ayurveda-spa'
      }
    ],
    hotels: [
      {
        name: 'The Kumarakom Backwater Sanctuary',
        stars: 5,
        price: '₹9,800 / night',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600&auto=format&fit=crop',
        slug: 'kumarakom-backwater-sanctuary'
      }
    ]
  },
  maldives: {
    name: 'Tropical Maldives',
    bannerImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop',
    description: 'Turquoise Coral Lagoons, Overwater Villas, and Submerged Romance.',
    longDescription: 'The Maldives is the ultimate global emblem of tropical refinement and pristine island luxury. AATITHYA360 secures premium beach villas and sunset overwater pools. Guests can snorkel directly off their deck into vibrant marine sanctuaries, enjoy private catamaran cruises, and experience culinary artistry in underwater glass domes.',
    bestTime: 'November to April (Dry tropical sun, ideal oceanic visibility)',
    culture: 'Discreet island butler service, private sandbank setups, and premium eco-marine conservation lectures.',
    highlights: [
      'Overwater private villas with slides, private infinity pools, and direct reef stairs.',
      'Custom catamaran yacht cruises accompanied by private marine naturalists.',
      'Private sunset dining setups on completely uninhabited sandy coves.'
    ],
    packages: [
      {
        title: 'Bespoke Palatial Retreat & Island Romance',
        duration: '6 Days / 5 Nights',
        price: '₹1,45,000',
        originalPrice: '₹1,65,000',
        image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop',
        slug: 'bespoke-palatial-retreat-island-romance'
      }
    ],
    hotels: [
      {
        name: 'The Kudadoo Coral Sand Lagoon Hotel',
        stars: 5,
        price: '₹42,000 / night',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600&auto=format&fit=crop',
        slug: 'kudadoo-coral-hotel'
      }
    ]
  }
};

export default function DestinationDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const data = regionDetailsData[slug];

  if (!data) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Destination Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested region is currently not in our curated portfolio.</p>
        <Link href="/destinations" className="bg-secondary text-white px-6 py-2.5 rounded-lg text-sm font-semibold">
          Return to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Parallax Hero */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={data.bannerImage}
            alt={data.name}
            fill
            className="object-cover brightness-[0.7] scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-black/25" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <span className="font-serif text-sm font-semibold text-gold-300 uppercase tracking-widest block mb-2">
            Aatithya Bespoke Region
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            {data.name}
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-white/95 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
            {data.description}
          </p>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Side: Long Description and Culture */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-gold-100/50 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Regional Overview</h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light mb-6">
                  {data.longDescription}
                </p>
                <div className="border-t border-gold-100 pt-6">
                  <h3 className="font-serif text-lg font-bold text-secondary mb-2">Cultural Immersion</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {data.culture}
                  </p>
                </div>
              </div>

              {/* Unique Highlights */}
              <div className="bg-white p-8 rounded-2xl border border-gold-100/50 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Signature Palace Highlights</h2>
                <ul className="space-y-4">
                  {data.highlights.map((hl, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <span className="bg-gold-500 text-secondary text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                        {hl}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Side: Key Metadata Card */}
            <div className="space-y-6">
              <div className="bg-secondary text-secondary-foreground p-6 rounded-2xl shadow-md border border-secondary-foreground/10">
                <h3 className="font-serif text-lg font-bold text-gold-400 mb-4">Travel Planner Facts</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-secondary-foreground/60 text-xs uppercase block font-semibold">Best Travel Months</span>
                    <span className="font-medium text-gold-200">{data.bestTime}</span>
                  </div>
                  <div className="border-t border-secondary-foreground/10 pt-3">
                    <span className="text-secondary-foreground/60 text-xs uppercase block font-semibold">Attribution Standard</span>
                    <span className="font-medium">100% Verified Local Guides</span>
                  </div>
                  <div className="border-t border-secondary-foreground/10 pt-3">
                    <span className="text-secondary-foreground/60 text-xs uppercase block font-semibold">Active Concierge Status</span>
                    <span className="font-medium flex items-center gap-1 text-emerald-400">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live (Concierge Cabin)
                    </span>
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/itinerary"
                    className="w-full flex justify-center items-center bg-gold-500 hover:bg-gold-600 text-secondary font-bold text-xs py-3 rounded-lg transition-all shadow"
                  >
                    Custom Planning Session
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Tour Packages in this Destination */}
      <section className="py-16 bg-muted/20 border-t border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-secondary mb-8">
            Signature {data.name} Journeys
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.packages.map((pkg) => (
              <div key={pkg.title} className="bg-white rounded-2xl overflow-hidden shadow border border-gray-100 flex flex-col justify-between">
                <div className="relative h-56 w-full">
                  <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
                  <span className="absolute top-4 left-4 bg-white/95 text-secondary text-xs font-bold px-3 py-1 rounded-full">
                    {pkg.duration}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-base font-bold text-secondary mb-3">
                    {pkg.title}
                  </h3>
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-4">
                    <div>
                      <span className="text-xs text-muted-foreground line-through block">{pkg.originalPrice}</span>
                      <span className="text-lg font-bold text-secondary">{pkg.price}</span>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2 rounded-lg text-xs font-bold transition-all"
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

      {/* Verified Resorts in this Destination */}
      <section className="py-16 border-t border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-secondary mb-8">
            Verified {data.name} Palatial Resorts
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.hotels.map((ht) => (
              <div key={ht.name} className="bg-white rounded-2xl overflow-hidden shadow border border-gray-100 flex flex-col justify-between">
                <div className="relative h-56 w-full">
                  <Image src={ht.image} alt={ht.name} fill className="object-cover" />
                  <span className="absolute top-4 left-4 bg-white/95 text-secondary text-xs font-bold px-3 py-1 rounded-full">
                    {'★'.repeat(ht.stars)} Luxury Property
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-base font-bold text-secondary mb-3">
                    {ht.name}
                  </h3>
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-4">
                    <div>
                      <span className="text-xs text-muted-foreground block">Rooms Starting At</span>
                      <span className="text-lg font-bold text-secondary">{ht.price}</span>
                    </div>
                    <Link
                      href={`/hotels/${ht.slug}`}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-2 rounded-lg text-xs font-bold transition-all"
                    >
                      Reserve Rooms
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
