"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useSearchParams } from 'next/navigation';

const packageDetailData: Record<string, {
  title: string;
  subtitle: string;
  destination: string;
  duration: string;
  priceBase: number;
  priceSale: number;
  coverImage: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: Array<{ day: number; title: string; activities: string; details: string }>;
}> = {
  'grand-palace-heritage-expedition': {
    title: 'Grand Palace Heritage Expedition',
    subtitle: 'Relive Mewar Royalty through Udaipur Lake Palaces & Jaipur Citadels',
    destination: 'Rajasthan',
    duration: '7 Days / 6 Nights',
    priceBase: 95000,
    priceSale: 85000,
    coverImage: 'https://images.unsplash.com/photo-1477584305590-3a577fe2bc28?q=80&w=1200&auto=format&fit=crop',
    highlights: [
      '3 Nights in the legendary floating marble Palace of Udaipur.',
      'Private historical tour of Jaipur Fortresses with royal descendants.',
      'Luxury desert safari dunes dinner under the stars in Thar Jodhpur.'
    ],
    inclusions: [
      'Verified luxury boutique palace hotel accommodation suites.',
      'Daily royal gourmet breakfast and authentic Mewar curated dinners.',
      'Private climate-controlled transport transfers throughout.',
      'Registered English-speaking regional historical guiding scholars.',
      'Monuments entry fees, boating permissions, and state travel permissions.'
    ],
    exclusions: [
      'Inbound and outbound flights to/from Jaipur/Udaipur.',
      'Personal laundry, telephone logs, and extra minibar consumption.',
      'Tips or gratuities for chauffeurs and palace guards.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Regal Reception in Jaipur',
        activities: 'Palace arrival, cultural welcomes, and evening observatory tours.',
        details: 'Upon arrival at Jaipur International Airport, you will be received by our private chauffeur with a traditional rose-petal welcome. Check-in to your royal suite, relax, and proceed in the afternoon for a private walk through the Jantar Mantar UNESCO astronomical marvel.'
      },
      {
        day: 2,
        title: 'Amber Fortress & Royal Citadels',
        activities: 'Private morning citadel walks, Amber Palace exploration, and royal block-print textile sessions.',
        details: 'Embark on an early morning historical tour of Amber Palace. Wander the Hall of Mirrors (Sheesh Mahal) accompanied by a historian. In the afternoon, explore native artisan villages showcasing royal block-print craft.'
      },
      {
        day: 3,
        title: 'Floating Palaces of Udaipur',
        activities: 'Express palace transfer, Pichola cruise, and private lakeside dinner.',
        details: 'Journey through the picturesque Aravali hills to Udaipur. Board a private solar yacht for a sunset cruise on Lake Pichola, culminating in an exclusive dinner overlooking the shimmering marble contours of the Lake Palace.'
      }
    ]
  },
  'kerala-backwater-wellness-ayurveda-spa': {
    title: 'Kerala Backwater Wellness & Ayurveda Spa',
    subtitle: 'Transformative Healing lagoons, Munnar Spice Ridges & Sound Therapy',
    destination: 'Kerala',
    duration: '5 Days / 4 Nights',
    priceBase: 62000,
    priceSale: 55000,
    coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
    highlights: [
      'Private handcrafted Kettuvallam backwater cruise and overnight lagoon stay.',
      'Daily organic spa treatments supervised by Ayurvedic doctors.',
      'Spice plantation trekking and botanical extraction walks in Munnar.'
    ],
    inclusions: [
      'Bespoke overwater houseboat and organic eco-resort stays.',
      '100% vegetarian farm-to-table Ayurvedic customized diet meals.',
      'Comprehensive doctor consultations and customized therapy schedules.',
      'Daily yoga sessions at sunrise overlooking Munnar peaks.'
    ],
    exclusions: [
      'Flights to/from Kochi International Airport.',
      'Allopathic pharmaceutical supplies or specific external clinical treatments.',
      'Optional local boat taxi extensions outside specified itinerary.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Eco-Resort Arrival & Pulse Diagnostics',
        activities: 'Consultation with certified Ayurvedic Vaidya, welcome diet juice, and initial oil massage.',
        details: 'Arrive at the sanctuary near Kumarakom. Meet with your chief Ayurvedic physician for an in-depth pulse diagnostic session to analyze active body doshas (Vata, Pitta, Kapha) and outline your custom spa and herbal nutrition calendar.'
      },
      {
        day: 2,
        title: 'Munnar Spice Slopes & Sound Spa',
        activities: 'Trekking tea ridges, exploring wild cardamom farms, and botanical oil extraction lessons.',
        details: 'Ascend into the misty tea estates of Munnar. Learn ancient methods of harvesting and extracting pure botanical oils. Conclude the day with a relaxing vibrational singing bowl sound spa.'
      }
    ]
  }
};

export default function PackageDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const data = packageDetailData[slug];

  // Booking Form State
  const [travelersCount, setTravelersCount] = useState(1);
  const [insuranceSelected, setInsuranceSelected] = useState(false);
  const [airportPickup, setAirportPickup] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  
  // Checkout States
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingNo, setBookingNo] = useState('');

  // Affiliate Attribution State
  const [affiliateCode, setAffiliateCode] = useState<string | null>(null);

  useEffect(() => {
    // Check search URL or cookies for affiliate referrals (e.g. ?ref=AGENT123)
    const ref = searchParams.get('ref');
    if (ref) {
      setAffiliateCode(ref);
      localStorage.setItem('aatithya_ref', ref);
    } else {
      const storedRef = localStorage.getItem('aatithya_ref');
      if (storedRef) {
        setAffiliateCode(storedRef);
      }
    }
  }, [searchParams]);

  if (!data) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Tour Package Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested tour sequence is not currently available.</p>
        <Link href="/packages" className="bg-secondary text-white px-6 py-2.5 rounded-lg text-sm font-semibold">
          Return to Tour Listings
        </Link>
      </div>
    );
  }

  // Calculate pricing
  const basePricePerPerson = data.priceSale;
  const grossBaseAmount = basePricePerPerson * travelersCount;
  
  let addOnsCost = 0;
  if (insuranceSelected) addOnsCost += 1200 * travelersCount; // ₹1200 per traveler
  if (airportPickup) addOnsCost += 2500; // ₹2500 flat charge
  
  const subtotalBeforeDiscount = grossBaseAmount + addOnsCost;
  const netBeforeTax = subtotalBeforeDiscount - discountAmount;
  
  // GST Split: Flat 5% on tours
  const gstRate = 5.00;
  const gstAmount = Math.round(netBeforeTax * (gstRate / 100));
  const finalPayable = netBeforeTax + gstAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'WELCOME10') {
      setDiscountAmount(5000);
      setCouponApplied(true);
    } else {
      alert('Invalid Promo Code. Try WELCOME10 for special launch discount.');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API connection & Razorpay checkout
    setTimeout(() => {
      const generatedNo = `AAT-T-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingNo(generatedNo);
      setIsProcessing(false);
      setIsBookingSuccess(true);
      // Clean up affiliate cookie upon checkout success
      localStorage.removeItem('aatithya_ref');
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="relative h-[45vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={data.coverImage} alt={data.title} fill className="object-cover brightness-[0.7]" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 text-white w-full">
          <div className="flex gap-3 mb-2 flex-wrap">
            <span className="bg-gold-500 text-secondary text-xs font-semibold px-2.5 py-1 rounded-md">
              {data.destination} Curated
            </span>
            <span className="bg-white/20 backdrop-blur text-white text-xs font-semibold px-2.5 py-1 rounded-md">
              {data.duration}
            </span>
            {affiliateCode && (
              <span className="bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-md animate-pulse">
                ✓ Attributed Agent: {affiliateCode}
              </span>
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            {data.title}
          </h1>
          <p className="font-sans text-xs sm:text-sm md:text-base text-white/90 mt-2 font-light max-w-3xl">
            {data.subtitle}
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isBookingSuccess ? (
            /* SUCCESS STATE DISPLAY */
            <div className="max-w-2xl mx-auto bg-white border border-gold-200 rounded-3xl p-8 text-center shadow-xl">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-3xl font-bold text-secondary mb-2">Reservation Secured</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Your payment of <strong>₹{finalPayable.toLocaleString()}</strong> has been processed via Razorpay. A transaction invoice is dispatched to your registered address.
              </p>

              <div className="bg-gold-50/50 p-6 rounded-xl border border-gold-200 text-left space-y-3 mb-8">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground font-semibold">Booking ID:</span>
                  <span className="font-bold text-secondary">{bookingNo}</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2">
                  <span className="text-muted-foreground font-semibold">Travellers:</span>
                  <span className="font-semibold text-secondary">{travelersCount} Adult(s)</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2">
                  <span className="text-muted-foreground font-semibold">Total GST (SAC 9985):</span>
                  <span className="font-semibold text-secondary">₹{gstAmount.toLocaleString()} (5% CGST/SGST Split)</span>
                </div>
                {affiliateCode && (
                  <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2 text-emerald-700 font-medium">
                    <span>Attributed Partner:</span>
                    <span>{affiliateCode} (KyC status: Approved)</span>
                  </div>
                )}
              </div>

              <div className="flex gap-4 justify-center">
                <Link href="/" className="bg-secondary text-white px-6 py-2.5 rounded-lg text-xs font-bold shadow">
                  Home Portal
                </Link>
                <Link href="/customer" className="border border-gold-500 text-gold-600 px-6 py-2.5 rounded-lg text-xs font-bold">
                  Track Reservation
                </Link>
              </div>
            </div>
          ) : (
            /* ACTIVE BOOKING INTERFACE */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column: Itinerary Details & Inclusions */}
              <div className="lg:col-span-2 space-y-8">
                {/* Highlights */}
                <div className="bg-white p-8 rounded-2xl border border-gold-100/50 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-secondary mb-4">Expedition Highlights</h3>
                  <ul className="space-y-3">
                    {data.highlights.map((hl, idx) => (
                      <li key={idx} className="flex gap-3 items-start text-sm text-muted-foreground font-light leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Day-by-Day sequence */}
                <div className="bg-white p-8 rounded-2xl border border-gold-100/50 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-secondary mb-6">Day-by-Day Historical Itinerary</h3>
                  <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gold-200">
                    {data.itinerary.map((day) => (
                      <div key={day.day} className="relative pl-10">
                        <div className="absolute left-1.5 top-0 w-6.5 h-6.5 rounded-full bg-gold-500 border-4 border-white flex items-center justify-center text-[10px] font-bold text-secondary shadow">
                          {day.day}
                        </div>
                        <h4 className="font-serif text-base font-bold text-secondary mb-1">
                          Day {day.day}: {day.title}
                        </h4>
                        <p className="text-xs text-primary font-semibold mb-2">{day.activities}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
                          {day.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inclusions and Exclusions split */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl border border-gold-100/50 shadow-sm">
                    <h4 className="font-serif text-base font-bold text-secondary mb-4 text-emerald-700">Inclusions</h4>
                    <ul className="space-y-2.5 text-xs text-muted-foreground font-light leading-relaxed">
                      {data.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-600 shrink-0 font-bold">✓</span>
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-gold-100/50 shadow-sm">
                    <h4 className="font-serif text-base font-bold text-secondary mb-4 text-rose-700">Exclusions</h4>
                    <ul className="space-y-2.5 text-xs text-muted-foreground font-light leading-relaxed">
                      {data.exclusions.map((exc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-rose-600 shrink-0 font-bold">✕</span>
                          {exc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Checkout Pricing Module */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gold-200/60 shadow-lg sticky top-24">
                  <h3 className="font-serif text-lg font-bold text-secondary border-b border-gray-100 pb-3 mb-4">
                    Secure Luxury Reservation
                  </h3>

                  {/* Attributed notification */}
                  {affiliateCode && (
                    <div className="bg-accent/10 border border-accent/20 text-accent rounded-lg p-3 text-xs mb-4 flex items-center gap-2">
                      <span className="font-bold">✓ Agent Code Verified:</span>
                      <span className="font-semibold text-secondary-foreground">{affiliateCode}</span>
                    </div>
                  )}

                  <form onSubmit={handleCheckout} className="space-y-5">
                    {/* Traveler Selection */}
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                        Total Travellers
                      </label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                          className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center font-bold text-secondary hover:bg-muted"
                        >
                          -
                        </button>
                        <span className="flex-1 text-center font-bold text-secondary">{travelersCount}</span>
                        <button
                          type="button"
                          onClick={() => setTravelersCount(Math.min(10, travelersCount + 1))}
                          className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center font-bold text-secondary hover:bg-muted"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Premium Addons */}
                    <div className="space-y-3 pt-2">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                        Signature Add-Ons
                      </label>
                      <label className="flex items-center gap-3 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={insuranceSelected}
                          onChange={(e) => setInsuranceSelected(e.target.checked)}
                          className="w-4 h-4 rounded accent-gold-500 cursor-pointer"
                        />
                        <div className="flex-1">
                          <span className="font-semibold block">Premium Travel Insurance</span>
                          <span className="text-muted-foreground block text-[10px]">₹1,200 per traveller</span>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={airportPickup}
                          onChange={(e) => setAirportPickup(e.target.checked)}
                          className="w-4 h-4 rounded accent-gold-500 cursor-pointer"
                        />
                        <div className="flex-1">
                          <span className="font-semibold block">Mercedes Palace Pickup</span>
                          <span className="text-muted-foreground block text-[10px]">₹2,500 flat charge</span>
                        </div>
                      </label>
                    </div>

                    {/* Promo Code Apply */}
                    <div className="border-t border-gray-100 pt-4">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                        Promo Voucher
                      </label>
                      {couponApplied ? (
                        <div className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 p-2 rounded-lg flex justify-between items-center">
                          <span>✓ Code <strong>WELCOME10</strong> Applied!</span>
                          <button
                            type="button"
                            onClick={() => { setDiscountAmount(0); setCouponApplied(false); }}
                            className="text-[10px] font-bold underline text-rose-600"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Voucher Code"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="bg-transparent border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-secondary focus:outline-none flex-1"
                          />
                          <button
                            type="button"
                            onClick={handleApplyCoupon}
                            className="bg-secondary text-white text-[10px] font-bold px-3 py-1.5 rounded-lg"
                          >
                            Apply
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Cost breakdown */}
                    <div className="border-t border-gray-100 pt-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Base Tariff ({travelersCount} Adult):</span>
                        <span className="font-semibold text-secondary">₹{grossBaseAmount.toLocaleString()}</span>
                      </div>
                      {addOnsCost > 0 && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Signature Add-Ons:</span>
                          <span className="font-semibold text-secondary">+₹{addOnsCost.toLocaleString()}</span>
                        </div>
                      )}
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-emerald-700 font-semibold">
                          <span>Promotional Discount:</span>
                          <span>-₹{discountAmount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-muted-foreground">Indian HSN/SAC Tax (5.00% GST):</span>
                        <span className="text-secondary">₹{gstAmount.toLocaleString()}</span>
                      </div>
                      <div className="border-t border-gray-100 pt-2 flex justify-between text-sm font-bold text-secondary">
                        <span>Total Payable:</span>
                        <span>₹{finalPayable.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-secondary hover:bg-secondary/95 text-secondary-foreground font-sans font-bold text-xs py-3.5 rounded-lg transition-all shadow-md flex justify-center items-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Connecting Razorpay...
                        </>
                      ) : (
                        'Secure Palace Reservation'
                      )}
                    </button>

                    <p className="text-[10px] text-muted-foreground text-center font-light leading-relaxed">
                      Payments secured via 128-bit SHA encryption. Tour cancellations are regulated by the standard cancellation timelines.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
