"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const hotelDetailData: Record<string, {
  name: string;
  destination: string;
  coverImage: string;
  description: string;
  longDescription: string;
  address: string;
  amenities: string[];
  rooms: Array<{
    id: string;
    name: string;
    description: string;
    basePricePerNight: number;
    capacityAdults: number;
    capacityChildren: number;
    bedType: string;
    amenities: string[];
    images: string;
  }>;
}> = {
  'umaid-palace-resort': {
    name: 'The Umaid Palace Landmark Resort',
    destination: 'Rajasthan',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
    description: 'Relive historic majesty in royal suites overlooking curated sandstone fortresses.',
    longDescription: 'Perched high above the city of Jodhpur, The Umaid Palace is a majestic landmark blending art deco style with native heritage craftsmanship. Spanning 26 acres of lush gardens, this heritage resort offers travelers true palatial comfort. We have secured direct API block reservations, granting AATITHYA360 clients verified room logs and premium terrace dining overrides.',
    address: 'Umaid Bhawan Marg, Jodhpur, Rajasthan - 342006',
    amenities: ['Private plunge pool access', 'Ayurveda botanical spa', 'Palace historical museum walk', 'Signature rose petal welcoming'],
    rooms: [
      {
        id: 'garden-chamber',
        name: 'Heritage Garden View Chamber',
        description: 'Immaculately styled spaces displaying high stone arches, classical furnishings, and lush lawn balconies.',
        basePricePerNight: 6800,
        capacityAdults: 2,
        capacityChildren: 1,
        bedType: 'Royal King Bed',
        amenities: ['Private Balcony', 'Express Mini Bar', 'Soaking Marble Tub'],
        images: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=400&auto=format&fit=crop'
      },
      {
        id: 'maharaja-suite',
        name: 'The Maharaja Private Pool Suite',
        description: 'Peerless palatial luxury featuring private courtyard swimming pools, 24/7 designated butler, and gold-leaf murals.',
        basePricePerNight: 16500,
        capacityAdults: 3,
        capacityChildren: 2,
        bedType: 'Grand Emperor Bed',
        amenities: ['Private Infinity Pool', '24/7 Butler Service', 'Imperial Bath Chambers'],
        images: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=400&auto=format&fit=crop'
      }
    ]
  },
  'kumarakom-backwater-sanctuary': {
    name: 'The Kumarakom Backwater Sanctuary',
    destination: 'Kerala',
    coverImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop',
    description: 'Emerald lagoon waterfront resorts offering profound Ayurvedic healing sequences.',
    longDescription: 'Spanning the pristine brackish shoreline of Vembanad Lake, Kumarakom Backwater Sanctuary offers absolute peace. Experience overwater thatch-roof heritage rooms, organic garden dining corridors, and a fully equipped traditional Vaidyasala Ayurvedic center.',
    address: 'Vembanad Lake Lagoon Coast, Kumarakom, Kerala - 686563',
    amenities: ['Houseboat mooring channels', 'Lagoon sunset yoga mandapam', 'Organic herbal farms', 'Therapeutic hot stone spa'],
    rooms: [
      {
        id: 'lagoon-villa',
        name: 'Waterfront Lagoon Cottage',
        description: 'Elegantly floating over quiet brackish canals, this cottage features traditional timber frames and natural bamboo blinds.',
        basePricePerNight: 7200,
        capacityAdults: 2,
        capacityChildren: 1,
        bedType: 'Comfort Queen Bed',
        amenities: ['Lagoon Mooring Deck', 'Open-air Rainshower', 'Sunrise Yoga Mat'],
        images: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=400&auto=format&fit=crop'
      },
      {
        id: 'floating-pavilion',
        name: 'Elite Floating Ayurveda Suite',
        description: 'Dedicated wellness overwater suite containing a private massage deck, dynamic steam cabinets, and organic diet setups.',
        basePricePerNight: 11000,
        capacityAdults: 2,
        capacityChildren: 0,
        bedType: 'Royal Orthopedic King',
        amenities: ['Massage Deck', 'Private Ayurvedic Steam Cab', 'Direct canal view glass walls'],
        images: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=400&auto=format&fit=crop'
      }
    ]
  }
};

export default function ResortDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const data = hotelDetailData[slug];

  // Booking Form state
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [nights, setNights] = useState(1);
  const [guestCount, setGuestCount] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingNo, setBookingNo] = useState('');

  if (!data) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Resort Listing Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested resort sanctuary is currently not in our live roster.</p>
        <Link href="/hotels" className="bg-secondary text-white px-6 py-2.5 rounded-lg text-sm font-semibold">
          Return to Resorts
        </Link>
      </div>
    );
  }

  // Find Selected Room
  const selectedRoom = data.rooms.find(r => r.id === selectedRoomId);

  // Dynamic HSN/SAC GST calculator
  // Rules: Room tariff per night < ₹7,500 -> 12% GST; Room tariff >= ₹7,500 -> 18% GST.
  let tariffPerNight = 0;
  let roomSubtotal = 0;
  let gstRate = 0;
  let gstAmount = 0;
  let finalPayable = 0;

  if (selectedRoom) {
    tariffPerNight = selectedRoom.basePricePerNight;
    roomSubtotal = tariffPerNight * nights;
    gstRate = tariffPerNight >= 7500 ? 18.00 : 12.00;
    gstAmount = Math.round(roomSubtotal * (gstRate / 100));
    finalPayable = roomSubtotal + gstAmount;
  }

  const handleCheckDates = (e: React.ChangeEvent<HTMLInputElement>, type: 'in' | 'out') => {
    if (type === 'in') setCheckIn(e.target.value);
    if (type === 'out') {
      setCheckOut(e.target.value);
      // Auto calculate nights
      if (checkIn) {
        const date1 = new Date(checkIn);
        const date2 = new Date(e.target.value);
        const diffTime = Math.abs(date2.getTime() - date1.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setNights(diffDays || 1);
      }
    }
  };

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomId) {
      alert('Please select your preferred lodging room type chamber.');
      return;
    }
    if (!checkIn || !checkOut) {
      alert('Please select valid check-in and check-out dates.');
      return;
    }

    setIsProcessing(true);
    // Simulate high-concurrency availability lock & Razorpay invoice split
    setTimeout(() => {
      const generatedNo = `AAT-H-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingNo(generatedNo);
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Banner */}
      <section className="relative h-[45vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={data.coverImage} alt={data.name} fill className="object-cover brightness-[0.7]" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/25 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 text-white w-full">
          <span className="bg-gold-500 text-secondary text-xs font-semibold px-2.5 py-1 rounded-md mb-2 inline-block">
            📍 {data.destination} Sanctuary
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            {data.name}
          </h1>
          <p className="font-sans text-xs sm:text-sm text-white/95 mt-2 font-light">
            {data.address}
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSuccess ? (
            /* SUCCESS STATE DISPLAY */
            <div className="max-w-2xl mx-auto bg-white border border-gold-200 rounded-3xl p-8 text-center shadow-xl">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-3xl font-bold text-secondary mb-2">Palace Chamber Locked</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Your reservation has been confirmed. A dynamic tax compliant invoice has been recorded in the database.
              </p>

              <div className="bg-gold-50/50 p-6 rounded-xl border border-gold-200 text-left space-y-3 mb-8">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground font-semibold">Booking ID:</span>
                  <span className="font-bold text-secondary">{bookingNo}</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2">
                  <span className="text-muted-foreground font-semibold">Chamber Selected:</span>
                  <span className="font-semibold text-secondary">{selectedRoom?.name}</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2">
                  <span className="text-muted-foreground font-semibold">Duration:</span>
                  <span className="font-semibold text-secondary">{nights} Night(s) [Check-In: {checkIn}]</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2">
                  <span className="text-muted-foreground font-semibold">Dynamic GST splitting applied:</span>
                  <span className="font-bold text-primary">₹{gstAmount.toLocaleString()} ({gstRate}% HSN/SAC rate)</span>
                </div>
                <div className="flex justify-between text-xs border-t border-gold-200/50 pt-2 font-bold text-secondary">
                  <span>Grand Total Paid:</span>
                  <span>₹{finalPayable.toLocaleString()}</span>
                </div>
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
            /* ACTIVE HOTEL BOOKING LAYOUT */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Side: Long Description and Room Chambers listing */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-2xl border border-gold-100/50 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-secondary mb-4">Property Biography</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light mb-6">
                    {data.longDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {data.amenities.map((am) => (
                      <span key={am} className="bg-gold-500/10 text-gold-700 text-xs font-semibold px-3 py-1 rounded-full border border-gold-200/35">
                        ✦ {am}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-secondary mt-8 mb-4">
                  Select Your Luxury Lodging Chamber
                </h3>

                <div className="space-y-6">
                  {data.rooms.map((rm) => (
                    <div
                      key={rm.id}
                      className={`bg-white rounded-2xl overflow-hidden border p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow cursor-pointer ${
                        selectedRoomId === rm.id ? 'border-gold-500 ring-1 ring-gold-500' : 'border-gold-100/60'
                      }`}
                      onClick={() => setSelectedRoomId(rm.id)}
                    >
                      <div className="relative w-full md:w-48 h-48 rounded-xl overflow-hidden shrink-0">
                        <Image src={rm.images} alt={rm.name} fill className="object-cover" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-4 mb-2">
                            <h4 className="font-serif text-base font-bold text-secondary leading-snug">{rm.name}</h4>
                            <span className="bg-gold-500 text-secondary text-[10px] font-bold px-2 py-0.5 rounded">
                              ₹{rm.basePricePerNight.toLocaleString()} / Night
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed font-light mb-4">{rm.description}</p>
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {rm.amenities.map((am) => (
                              <span key={am} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded">
                                {am}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-muted-foreground border-t border-gray-100 pt-3">
                          <span>🛏 Bed: <strong>{rm.bedType}</strong></span>
                          <span>👥 Max Capacity: <strong>{rm.capacityAdults} Adults + {rm.capacityChildren} Child</strong></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Price checkout panel */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gold-200/60 shadow-lg sticky top-24">
                  <h3 className="font-serif text-lg font-bold text-secondary border-b border-gray-100 pb-3 mb-4">
                    Resort Reservations
                  </h3>

                  <form onSubmit={handleReserve} className="space-y-4">
                    {/* Check In Date */}
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Check-In</label>
                      <input
                        type="date"
                        required
                        value={checkIn}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => handleCheckDates(e, 'in')}
                        className="bg-transparent border border-gray-200 rounded-lg px-3 py-2 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    {/* Check Out Date */}
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Check-Out</label>
                      <input
                        type="date"
                        required
                        value={checkOut}
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        onChange={(e) => handleCheckDates(e, 'out')}
                        className="bg-transparent border border-gray-200 rounded-lg px-3 py-2 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    {/* Guests Count */}
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Total Guests</label>
                      <input
                        type="number"
                        min="1"
                        max="6"
                        required
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="bg-transparent border border-gray-200 rounded-lg px-3 py-2 text-xs text-secondary focus:outline-none"
                      />
                    </div>

                    {/* Dynamic Tax Compliant display */}
                    {selectedRoom && (
                      <div className="border-t border-gray-100 pt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Base Tariff Per Night:</span>
                          <span className="font-semibold text-secondary">₹{tariffPerNight.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Stay Duration:</span>
                          <span className="font-semibold text-secondary">{nights} Night(s)</span>
                        </div>
                        <div className="flex justify-between border-t border-gray-100/50 pt-2">
                          <span className="text-muted-foreground">Chamber Subtotal:</span>
                          <span className="font-semibold text-secondary">₹{roomSubtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-muted-foreground">HSN/SAC Dynamic GST ({gstRate}%):</span>
                          <span className="text-secondary">₹{gstAmount.toLocaleString()}</span>
                        </div>
                        <div className="text-[10px] text-muted-foreground leading-snug p-2 bg-gold-50/50 border border-gold-200/50 rounded">
                          📌 Dynamic Split Applied: Room night cost is {tariffPerNight >= 7500 ? '>= ₹7,500 attracting 18% GST' : '< ₹7,500 attracting 12% GST'}.
                        </div>
                        <div className="border-t border-gray-100 pt-2 flex justify-between text-sm font-bold text-secondary">
                          <span>Total Invoice:</span>
                          <span>₹{finalPayable.toLocaleString()}</span>
                        </div>
                      </div>
                    )}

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
                          Securing Room Inventory...
                        </>
                      ) : (
                        'Reserve Luxury Chamber'
                      )}
                    </button>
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
