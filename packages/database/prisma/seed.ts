import { PrismaClient, UserRole, KYCStatus, PostStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Clear Existing Data (Reverse order of dependencies)
  await prisma.newsletterSubscriber.deleteMany({});
  await prisma.coupon.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.blogCategory.deleteMany({});
  await prisma.payment.deleteMany({});
  await prisma.hotelBooking.deleteMany({});
  await prisma.tourBooking.deleteMany({});
  await prisma.roomAvailability.deleteMany({});
  await prisma.roomType.deleteMany({});
  await prisma.hotel.deleteMany({});
  await prisma.tourPackageDate.deleteMany({});
  await prisma.tourPackage.deleteMany({});
  await prisma.destination.deleteMany({});
  await prisma.leadNote.deleteMany({});
  await prisma.lead.deleteMany({});
  await prisma.affiliatePayout.deleteMany({});
  await prisma.affiliateProfile.deleteMany({});
  await prisma.vendorProfile.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('🧹 Cleaned existing database tables.');

  // 2. Create Admin & Team Users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@aatithya360.com',
      name: 'Vikram Singh Shekhawat',
      phone: '+919876543210',
      role: UserRole.SUPER_ADMIN,
      isVerified: true,
      passwordHash: '$2b$10$EpYgW2O.DqQ3Q8j4nNnpxOzrF6kH9.zL6YtZgU7vK/zU2V0iE.E/q', // bcrypt for 'Aatithya@360'
    },
  });

  const salesAgent = await prisma.user.create({
    data: {
      email: 'sales.agent@aatithya360.com',
      name: 'Rohan Sharma',
      phone: '+919988776655',
      role: UserRole.SALES,
      isVerified: true,
      passwordHash: '$2b$10$EpYgW2O.DqQ3Q8j4nNnpxOzrF6kH9.zL6YtZgU7vK/zU2V0iE.E/q',
    },
  });

  const editorUser = await prisma.user.create({
    data: {
      email: 'editor.writer@aatithya360.com',
      name: 'Anya Sen',
      phone: '+919933221100',
      role: UserRole.EDITOR,
      isVerified: true,
      passwordHash: '$2b$10$EpYgW2O.DqQ3Q8j4nNnpxOzrF6kH9.zL6YtZgU7vK/zU2V0iE.E/q',
    },
  });

  console.log('👤 Created administrative & editorial users.');

  // 3. Create Vendor Profile & User
  const vendorUser = await prisma.user.create({
    data: {
      email: 'vendor.hotels@aatithya360.com',
      name: 'Karan Johar (Raj Group)',
      phone: '+919812345678',
      role: UserRole.VENDOR,
      isVerified: true,
      passwordHash: '$2b$10$EpYgW2O.DqQ3Q8j4nNnpxOzrF6kH9.zL6YtZgU7vK/zU2V0iE.E/q',
    },
  });

  const vendorProfile = await prisma.vendorProfile.create({
    data: {
      userId: vendorUser.id,
      companyName: 'Raj Heritage Hospitality Group',
      businessType: 'HOTEL',
      gstin: '08AAAAA1111A1Z1',
      address: 'Near Lake Pichola, Udaipur, Rajasthan - 313001',
      isVerified: true,
      kycStatus: KYCStatus.APPROVED,
      kycDocuments: { panCard: 'ABCDE1234F', certificateOfIncorporation: 'U12345RJ2020PTC012345' },
    },
  });

  console.log('🏨 Created Vendor Profile.');

  // 4. Create Affiliate Profile & User
  const affiliateUser = await prisma.user.create({
    data: {
      email: 'affiliate.partner@aatithya360.com',
      name: 'Priya Patel',
      phone: '+919765432109',
      role: UserRole.AFFILIATE,
      isVerified: true,
      passwordHash: '$2b$10$EpYgW2O.DqQ3Q8j4nNnpxOzrF6kH9.zL6YtZgU7vK/zU2V0iE.E/q',
    },
  });

  const affiliateProfile = await prisma.affiliateProfile.create({
    data: {
      userId: affiliateUser.id,
      referralCode: 'PRIYA360',
      customLink: 'https://aatithya360.com/?ref=PRIYA360',
      kycStatus: KYCStatus.APPROVED,
      panCard: 'PANPP9876C',
      bankAccount: { bankName: 'HDFC Bank', accountNo: '5010020030040', ifscCode: 'HDFC0000001' },
      commissionRate: 7.50, // 7.5% per conversion
    },
  });

  console.log('🤝 Created Affiliate/Partner Profile.');

  // 5. Create Destinations
  const rajasthan = await prisma.destination.create({
    data: {
      name: 'Rajasthan',
      slug: 'rajasthan',
      description: 'The Land of Kings is a majestic tapestry of massive hill forts, grand palaces, vibrant festivals, and the golden sands of the Thar Desert. Experience a rich heritage and premium royal hospitality.',
      coverImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1477584322813-ac72149b517a?q=80&w=600',
        'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=600'
      ],
      isFeatured: true,
      seoTitle: 'Luxury Tours & Holidays in Rajasthan - Aatithya360',
      seoDescription: 'Discover the heritage of Jaipur, Udaipur, and Jodhpur with royal itineraries, luxury palatial stays, and curated group desert tours. Book your royal escape today.',
      schemaData: {
        "@context": "https://schema.org",
        "@type": "Place",
        "name": "Rajasthan",
        "description": "Historical state in India known for forts and palaces."
      }
    },
  });

  const kerala = await prisma.destination.create({
    data: {
      name: 'Kerala',
      slug: 'kerala',
      description: 'Known as God’s Own Country, Kerala is a tranquil paradise blessed with emerald backwaters, rolling hills of tea plantations in Munnar, dense spice gardens, and pristine tropical beaches.',
      coverImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1545249390-6bdfa286032f?q=80&w=600'
      ],
      isFeatured: true,
      seoTitle: 'Premium Kerala Backwater Tours & Holidays - Aatithya360',
      seoDescription: 'Book premium custom holidays to Kerala. Experience luxury houseboats in Alleppey, organic spice tours in Munnar, and pristine stays in Kovalam.',
      schemaData: {
        "@context": "https://schema.org",
        "@type": "Place",
        "name": "Kerala",
        "description": "South Indian state famous for backwaters and wellness retreats."
      }
    },
  });

  const maldives = await prisma.destination.create({
    data: {
      name: 'Maldives',
      slug: 'maldives',
      description: 'An idyllic chain of 1,200 coral islands, the Maldives is the ultimate global luxury getaway. Bask on private sandbanks, sleep in exclusive overwater villas, and dive into vibrant marine ecosystems.',
      coverImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200',
      images: [
        'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600'
      ],
      isFeatured: true,
      seoTitle: 'Boutique Overwater Villa Holidays in Maldives - Aatithya360',
      seoDescription: 'Book customized honeymoon tour packages and premium overwater villas in the Maldives. Enjoy inclusive speedboats and seaplanes, underwater dining, and world-class spas.',
    },
  });

  console.log('📍 Created Destinations (Rajasthan, Kerala, Maldives).');

  // 6. Create Tour Packages
  const rajasthanTour = await prisma.tourPackage.create({
    data: {
      destinationId: rajasthan.id,
      slug: 'royal-heritage-of-rajasthan',
      title: 'Royal Heritage & Palaces of Rajasthan',
      subtitle: 'A Luxury Odyssey through Jaipur, Jodhpur, and Udaipur',
      description: 'Embark on a magnificent journey through the heart of India’s most colorful state. This curated itinerary offers VIP access to historical palaces, luxury chauffeur-driven transfers, private dining over the Thar Desert dunes, and stay at elite heritage hotels.',
      durationDays: 6,
      durationNights: 5,
      priceBase: 49999.00,
      priceSale: 39999.00,
      gstRate: 5.00, // 5% operator GST
      coverImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800',
      images: [
        'https://images.unsplash.com/photo-1477584322813-ac72149b517a?q=80&w=600',
        'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=600'
      ],
      highlights: [
        'Private heritage tour of Amber Fort with Royal Historian',
        'Sunset boat cruise on Lake Pichola, Udaipur with champagne',
        'Traditional Rajasthani folk dinner at Thar Desert dunes',
        'All stays in premium 5-Star palatial hotels'
      ],
      inclusions: [
        '5 nights premium luxury palatial hotel accommodation',
        'All transfers in a private, air-conditioned premium SUV',
        'All monument entry fees and monument guides included',
        'Daily gourmet buffet breakfasts & curated dinners'
      ],
      exclusions: [
        'International or domestic flights',
        'Personal shopping, laundry, and telephone costs',
        'Tips or gratuities for chauffeurs and guides'
      ],
      itineraryDraft: [
        {
          "day": 1,
          "title": "Welcome to the Pink City (Jaipur)",
          "description": "Arrive in Jaipur and check-in to your royal chamber. Spend the afternoon exploring the colorful local bazaars in a cycle rickshaw, followed by a private royal welcome dinner."
        },
        {
          "day": 2,
          "title": "Grand Forts & Astronomic Wonders",
          "description": "Guided exploration of Amber Fort, Hawa Mahal, and the Royal Observatory (Jantar Mantar). Afternoon high tea at a private city palace patio."
        },
        {
          "day": 3,
          "title": "Blue City Vista (Jaipur to Jodhpur)",
          "description": "Scenic drive to Jodhpur. Ascend Mehrangarh Fort for a breathtaking panoramic view of the azure city lanes, ending with a private guided bazaar spice tasting."
        },
        {
          "day": 4,
          "title": "Lakes & White Marble (Jodhpur to Udaipur)",
          "description": "Drive to Udaipur, visiting the famous Ranakpur Jain temple en route. Check-in to your heritage lake resort, enjoying a calming evening lakeside breeze."
        },
        {
          "day": 5,
          "title": "Udaipur Romance & Lake Pichola Cruise",
          "description": "Explore the grand City Palace and Saheliyon-ki-Bari gardens. Embark on a private sunset yacht cruise across Lake Pichola with spectacular views of Jag Mandir."
        },
        {
          "day": 6,
          "title": "Bid Adieu to Royalty",
          "description": "Gourmet breakfast and final city walk before your private luxury transfer to Udaipur airport for your departure flight."
        }
      ],
      isFeatured: true,
      seoTitle: 'Royal Heritage & Palaces of Rajasthan Tour | Aatithya360',
      seoDescription: 'Experience VIP luxury in Rajasthan. 6-Day royal tour covering Jaipur, Jodhpur, and Udaipur with heritage stays and private sand dune dining.',
      schemaData: {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Royal Heritage & Palaces of Rajasthan Tour",
        "image": "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800",
        "description": "Luxury 6-Day heritage tour of Rajasthan palaces.",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "39999.00"
        }
      }
    },
  });

  const keralaTour = await prisma.tourPackage.create({
    data: {
      destinationId: kerala.id,
      slug: 'kerala-backwater-bliss',
      title: 'Kerala Backwater Bliss & Tea Hills',
      subtitle: 'Premium Nature Holiday in Munnar and Alleppey',
      description: 'Indulge in a premium nature therapy holiday. Breathe in the cool, spice-scented mountain air of Munnar tea hills, and cruise along the quiet, palm-fringed backwaters of Alleppey inside an exclusive luxury air-conditioned houseboat.',
      durationDays: 5,
      durationNights: 4,
      priceBase: 29999.00,
      priceSale: 24999.00,
      gstRate: 5.00,
      coverImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=800',
      images: [
        'https://images.unsplash.com/photo-1545249390-6bdfa286032f?q=80&w=600'
      ],
      highlights: [
        '2 Nights stay in a luxury organic tea valley resort in Munnar',
        'Overnight cruise in a private AC houseboat with a dedicated onboard chef',
        'Private spice garden plantation tour and tea tasting sessions',
        'Traditional Kathakali classical dance private performance'
      ],
      inclusions: [
        'Luxury boutique accommodation (Resort and Houseboat)',
        'Full board meals (Breakfast, Lunch, Dinner) on the Alleppey Houseboat',
        'Dedicated professional chauffeur-guide with private Sedan',
        'All boat permits and local heritage site entries'
      ],
      exclusions: [
        'Train or airfares to Cochin',
        'Any alcoholic beverages',
        'Ayurvedic spa treatments (Available as dynamic add-ons)'
      ],
      itineraryDraft: [
        {
          "day": 1,
          "title": "Scenic Ascent to Munnar Tea Hills",
          "description": "Drive from Cochin to Munnar. Enjoy winding roads past lush pine valleys and pristine waterfalls. Arrive at your luxury tea estate resort."
        },
        {
          "day": 2,
          "title": "Munnar Spice Valleys & Organic Gardens",
          "description": "Visit Eravikulam National Park to spot rare Nilgiri Tahr mountain goats. Afternoon private guided spice plantation walk and tea tasting."
        },
        {
          "day": 3,
          "title": " Alleppey Backwaters & Houseboat Check-in",
          "description": "Scenic drive to Alleppey. Board your luxury wooden Kettuvallam houseboat. Cruise quiet lakes as your chef serves fresh local pearl spot fish."
        },
        {
          "day": 4,
          "title": "Beachside Serenity (Alleppey to Marari)",
          "description": "Disembark houseboat and transfer to a luxury beach boutique resort in Marari. Spend the day resting under coconut palms or exploring organic villages."
        },
        {
          "day": 5,
          "title": "Departure via Cochin",
          "description": "Indulge in a final organic beach breakfast before checking out and boarding your transfer to Cochin International Airport."
        }
      ],
      isFeatured: true,
      seoTitle: 'Kerala Backwater Bliss & Munnar Tea Hills | Aatithya360',
      seoDescription: 'Breathe pure nature. 5-Day premium tour of Munnar hills and Alleppey luxury houseboats. Organic meals, wellness spa options, and private transfers.',
    },
  });

  console.log('📦 Created Tour Packages (Rajasthan Heritage, Kerala Bliss).');

  // 7. Create Tour Package Dates (Scheduled groups)
  const now = new Date();
  
  // Future dates (30 days from now)
  const dateRaj1 = new Date();
  dateRaj1.setDate(now.getDate() + 30);
  const dateRaj1End = new Date();
  dateRaj1End.setDate(dateRaj1.getDate() + 5);

  const dateRaj2 = new Date();
  dateRaj2.setDate(now.getDate() + 60);
  const dateRaj2End = new Date();
  dateRaj2End.setDate(dateRaj2.getDate() + 5);

  const dateKer1 = new Date();
  dateKer1.setDate(now.getDate() + 45);
  const dateKer1End = new Date();
  dateKer1End.setDate(dateKer1.getDate() + 4);

  await prisma.tourPackageDate.createMany({
    data: [
      {
        packageId: rajasthanTour.id,
        startDate: dateRaj1,
        endDate: dateRaj1End,
        capacity: 15,
        bookedCount: 2,
        status: 'AVAILABLE',
      },
      {
        packageId: rajasthanTour.id,
        startDate: dateRaj2,
        endDate: dateRaj2End,
        capacity: 15,
        bookedCount: 0,
        status: 'AVAILABLE',
      },
      {
        packageId: keralaTour.id,
        startDate: dateKer1,
        endDate: dateKer1End,
        capacity: 10,
        bookedCount: 4,
        status: 'AVAILABLE',
      }
    ],
  });

  console.log('📅 Created Package Available Dates.');

  // 8. Create Hotel and Room Types
  const rajPalaceHotel = await prisma.hotel.create({
    data: {
      vendorProfileId: vendorProfile.id,
      destinationId: rajasthan.id,
      slug: 'the-raj-palace-udaipur',
      name: 'The Raj Palace Resort & Spa',
      description: 'Nestled overlooking the serene waters of Lake Pichola, The Raj Palace is an exquisite 19th-century royal mansion converted into an award-winning luxury heritage boutique hotel. Featuring grand gold arches, hand-painted murals, and customized Ayurvedic wellness programs.',
      stars: 5,
      address: '22-B, Lake Pichola East Shore Road, Udaipur, Rajasthan - 313001',
      amenities: ['Lakeside Infinity Pool', 'Ayurvedic Wellness Spa', 'Palace Fine Dining Resto', 'Private Helipad Access', '24/7 Royal Butler Support'],
      coverImage: 'https://images.unsplash.com/photo-1546967191-fdfb13ed6b1e?q=80&w=800',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600'
      ],
      isFeatured: true,
      seoTitle: 'The Raj Palace Resort & Spa Udaipur | Stays by Aatithya360',
      seoDescription: 'Book your royal heritage suite in Udaipur at The Raj Palace. Lakeside sunset fine dining, heritage suites, premium spa therapies.',
    },
  });

  const heritageSuite = await prisma.roomType.create({
    data: {
      hotelId: rajPalaceHotel.id,
      name: 'Royal Heritage Suite',
      description: 'Spacious royal suites decorated with actual gold leaf gilding, antique hand-crafted rosewood furniture, private balcony doors framing Lake Pichola, and a luxury marbled bath.',
      basePrice: 12500.00,
      capacityAdults: 2,
      capacityChildren: 1,
      bedType: 'Royal Four-Poster King',
      inventoryTotal: 5,
      amenities: ['Lake View Private Balcony', 'Personal Butler Call', 'Complimentary Champagne Basket', 'Premium Marble Bathtub', 'High-Speed Wi-Fi'],
    },
  });

  const deluxeRoom = await prisma.roomType.create({
    data: {
      hotelId: rajPalaceHotel.id,
      name: 'Deluxe Courtyard Room',
      description: 'Elegant heritage room opening directly into the grand central marigold fountain courtyard. Features premium bedding and authentic Rajasthani textiles.',
      basePrice: 6800.00,
      capacityAdults: 2,
      capacityChildren: 0,
      bedType: 'Classic Queen',
      inventoryTotal: 10,
      amenities: ['Direct Courtyard Access', 'Walk-in rain shower', 'Organic essential oil toiletries', 'Minibar', 'Smart TV'],
    },
  });

  console.log('🏨 Created Hotels & Room Types (The Raj Palace, Heritage Suites, Deluxe Rooms).');

  // 9. Generate Room Availability Dates
  const availabilityDates = [];
  for (let i = 0; i < 90; i++) {
    const targetDate = new Date();
    targetDate.setDate(now.getDate() + i);
    availabilityDates.push({
      roomTypeId: heritageSuite.id,
      date: targetDate,
      priceOverride: i % 7 === 5 || i % 7 === 6 ? 14500.00 : null, // Weekend markups
      inventoryBooked: 0,
      status: 'AVAILABLE',
    });
    availabilityDates.push({
      roomTypeId: deluxeRoom.id,
      date: targetDate,
      priceOverride: i % 7 === 5 || i % 7 === 6 ? 7800.00 : null,
      inventoryBooked: 0,
      status: 'AVAILABLE',
    });
  }

  // Batch insert
  await prisma.roomAvailability.createMany({
    data: availabilityDates,
  });

  console.log('🗓️ Populated 90-Day Room Availability Calendars.');

  // 10. Create Blog Categories & Posts (AdSense authoritative rich content)
  const guidesCat = await prisma.blogCategory.create({
    data: {
      name: 'Luxury Travel Guides',
      slug: 'luxury-travel-guides',
      description: 'In-depth, expert travel guides designed for the discerning explorer seeking elite stays, pristine destinations, and bespoke tour packages.',
    },
  });

  const cultureCat = await prisma.blogCategory.create({
    data: {
      name: 'Heritage & Culture',
      slug: 'heritage-culture',
      description: 'Discover the historical context, classic architectures, and vibrant spiritual rituals that make each destination uniquely mystical.',
    },
  });

  const post1 = await prisma.blogPost.create({
    data: {
      authorId: editorUser.id,
      categoryId: guidesCat.id,
      slug: 'ultimate-guide-luxury-udaipur-heritage',
      title: 'The Ultimate Guide to Luxury & Heritage Stays in Udaipur',
      summary: 'Explore the spectacular floating city of Udaipur. Our local travel editors break down the absolute finest heritage hotels, private palace tours, and sunset dining views over Lake Pichola.',
      content: `<h2>Introduction to the Floating City of Rajasthan</h2>
      <p>Udaipur, widely referred to as the Venice of the East, is a breathtaking jewel situated in the Aravalli Range of Rajasthan. It is a city that feels suspended in a golden era, defined by pristine white marble palaces rising directly from quiet lakes. For travelers seeking an unparalleled luxury escape, Udaipur is not just a destination; it is an immersive historical experience.</p>
      
      <h3>Where to Stay: The Pinnacle of Palatial Grandeur</h3>
      <p>Staying in Udaipur is an art form. The city features some of the world’s most awarded heritage hotel properties. A key highlight is the historic <strong>Raj Palace Resort & Spa</strong>, where visitors sleep in rooms adorned with real gold-leaf designs and look out directly onto the waters of Lake Pichola. These grand spaces blend 19th-century royal architecture with modern features like private helipads, lakeside infinity pools, and round-the-clock butler services.</p>
      
      <h3>Curated VIP Experiences in Udaipur</h3>
      <ul>
        <li><strong>Sunrise over the City Palace:</strong> Secure a private historical guide before the gates open to general public. Walk the private mirror-work corridors and admire the crystal galleries.</li>
        <li><strong>Private Yacht Cruise at Sunset:</strong> Board a classic wooden yacht at Lal Ghat. Drift past Jag Mandir as the amber sun dips behind the distant Aravalli hills, enjoying a chilled champagne flute.</li>
        <li><strong>Gastronomy on the Lake:</strong> Relish authentic Mewari royal dishes at lakeside terraces, accompanied by classic instruments and classical folk dancers.</li>
      </ul>
      
      <h3>Concluding Udaipur's Charm</h3>
      <p>Udaipur captures a timeless romanticism that stays with visitors long after departure. For the ultimate luxury journey, ensure to map your travel around the calm winter months of November through March, when the desert air is cool, and the city’s historic lakes are beautifully reflective.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
      seoTitle: 'Ultimate Guide to Luxury Heritage Stays in Udaipur | Blog',
      seoDescription: 'Expert local guide to the best five-star hotels, private lake yachts, and fine dining spots in Udaipur. Plan your royal escape today.',
      tags: ['Udaipur', 'Heritage Hotels', 'Luxury Stays', 'Rajasthan Travel Guide'],
      status: PostStatus.PUBLISHED,
      publishedAt: now,
    },
  });

  const post2 = await prisma.blogPost.create({
    data: {
      authorId: editorUser.id,
      categoryId: cultureCat.id,
      slug: 'understanding-kathakali-classical-dance-kerala',
      title: 'Understanding Kathakali: The Mystical Dance-Drama of Kerala',
      summary: 'Delve into the vibrant world of Keralas traditional performance art. Discover the deep symbolism behind the elaborate make-up and facial gestures of Kathakali actors.',
      content: `<h2>The Heartbeat of Kerala’s Spiritual Art</h2>
      <p>To visit Kerala and not experience a Kathakali performance is to miss the state’s cultural soul. Emerging in the 17th century, Kathakali is a unique, highly classical "dance-drama" where actors portray grand stories from Indian epics like the Ramayana and Mahabharata entirely through hand gestures, intense eye movements, and facial expressions.</p>
      
      <h3>The Art of Elaborate Make-up (Vesham)</h3>
      <p>One of the most fascinating aspects of Kathakali is the intense, multi-hour make-up process. Green face paint represents heroic, noble characters (like kings and gods). Red and black patterns indicate demonic or arrogant entities, and elaborate white paper structures are applied to the cheeks to focus visual attention on the actors expressions.</p>
      
      <h3>The Vocabulary of Mudras</h3>
      <p>Kathakali features a precise vocabulary of hand gestures called Mudras. The combinations are so detailed that an expert actor can tell a complex dialogue or describe birds, rivers, and battles without uttering a single spoken word. The performance is guided by classical singers and rhythmic drummers, creating a hypnotic, sacred atmosphere.</p>`,
      coverImage: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?q=80&w=800',
      seoTitle: 'Understanding Kathakali: Kerala Dance & Symbolism | Blog',
      seoDescription: 'Discover the stories, makeup colors, and eye-movements behind Keralas classical art Kathakali. Tips for tourist cultural evenings.',
      tags: ['Kerala Culture', 'Kathakali Art', 'Heritage', 'Gods Own Country'],
      status: PostStatus.PUBLISHED,
      publishedAt: now,
    },
  });

  console.log('✍️ Seeded Rich Editorial Blog CMS Posts (AdSense Compliant).');

  // 11. Create Coupons
  await prisma.coupon.createMany({
    data: [
      {
        code: 'WELCOME360',
        discountType: 'PERCENTAGE',
        value: 10.00, // 10% Off
        minBookingValue: 15000.00,
        maxDiscount: 5000.00,
        startsAt: now,
        endsAt: new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()),
        isActive: true,
      },
      {
        code: 'FESTIVE5000',
        discountType: 'FLAT',
        value: 5000.00, // ₹5000 Flat Off
        minBookingValue: 40000.00,
        startsAt: now,
        endsAt: new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()),
        isActive: true,
      }
    ],
  });

  console.log('🎟️ Seeded Active Coupons (WELCOME360, FESTIVE5000).');

  // 12. Create Newsletter Subscribers
  await prisma.newsletterSubscriber.createMany({
    data: [
      { email: 'traveler.john@gmail.com', isActive: true },
      { email: 'wanderlust.sarah@yahoo.com', isActive: true },
    ],
  });

  console.log('📧 Seeded Newsletter Subscribers.');
  console.log('✅ Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error while seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
