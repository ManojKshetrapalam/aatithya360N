"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const blogDetailsData: Record<string, {
  title: string;
  category: string;
  categorySlug: string;
  date: string;
  readingTime: string;
  image: string;
  summary: string;
  author: string;
  authorBio: string;
  authorRole: string;
  content: string[];
}> = {
  'art-of-royal-hospitality-udaipur': {
    title: 'The Art of Royal Hospitality: Inside Udaipur\'s Palatial Paradises',
    category: 'Heritage Travel',
    categorySlug: 'heritage',
    date: 'May 18, 2026',
    readingTime: '6 Min Read',
    image: 'https://images.unsplash.com/photo-1598890790684-14ac229e7314?q=80&w=1200&auto=format&fit=crop',
    summary: 'Explore the profound philosophy of "Atithi Devo Bhava" as practiced in the floating marble palaces and mountain fortresses of Mewar. Delve into generations of traditional welcoming arts.',
    author: 'Maharaja Digvijay Singh',
    authorRole: 'Heritage Advisor & Historian',
    authorBio: 'Maharaja Digvijay Singh is a regional scholar specializing in Mewar architectural conservation and court history. He consults extensively on palace restoration initiatives across Jodhpur, Jaipur, and Udaipur.',
    content: [
      'In the heart of Rajasthan, hospitality is not merely a service standard — it is elevated to a spiritual duty. The ancient Sanskrit maxim "Atithi Devo Bhava" translated literally as "The Guest is God," is woven into the daily rhythm of life. Nowhere is this philosophy more evident than in the floating marble palaces and massive stone hillforts of Udaipur, where royal families have opened their historical doors to the world.',
      'To step across the threshold of Udaipur\'s lake palaces is to enter a world constructed upon sensory majesty. The experience begins long before you reach your suite. Upon arriving at the palace jetty, guests are met by traditional welcome ceremonies featuring rose-petal rains, native musicians playing the Sarangi, and the offering of custom-brewed saffron sherbets.',
      'The architecture itself plays a primary role in this hospitality dance. Courtyards are meticulously aligned to capture cooling lake breezes, marble terraces reflect the shimmering afternoon sun, and corridors display authentic stone mosaics crafted by generations of master artisans. Every detail is calculated to foster a profound sense of peace and sanctuary.',
      'At AATITHYA360, we are honored to maintain direct partnerships with these historical properties. Our guests receive verified VIP treatment including access to private family museums, custom-guided tours of the City Palace led by senior heritage curators, and romantic rooftop dinners prepared by chefs executing ancient secret royal recipes.'
    ]
  },
  'sensory-guide-spice-plantations-kerala': {
    title: 'A Sensory Guide to Spice Plantations and Healing Therapies of Kerala',
    category: 'Wellness & Healing',
    categorySlug: 'wellness',
    date: 'May 12, 2026',
    readingTime: '8 Min Read',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop',
    summary: 'Unlock ancient holistic healing paths through a comprehensive exploration of traditional Indian Ayurveda, spice extraction, and sound therapy overlooking tranquil misty ridges.',
    author: 'Dr. Ananya Nair',
    authorRole: 'Ayurvedic Medicine Doctor (BAMS)',
    authorBio: 'Dr. Ananya Nair is a board-certified Ayurvedic physician with over 14 years of practice in traditional Panchakarma therapies and organic pharmacology. She oversees wellness programs at several elite sanctuaries in Kumarakom.',
    content: [
      'As the morning fog lifts over the spice-laden slopes of Munnar, a rich blend of cardamom, cloves, and fresh eucalyptus fills the air. This is Kerala — God\'s Own Country — a region blessed not only with tropical beauty but also with the ancient wisdom of holistic healing. For thousands of years, travelers have journeyed to these tranquil coasts in search of physical restoration and spiritual alignment.',
      'Ayurveda, the science of life, is rooted in the deep understanding of nature\'s five base elements. Through custom-guided plantation walks, visitors can trace the exact roots of the powerful herbs and spices used in their daily therapies. Understanding how cardamom, ginger, and turmeric are cultivated organically gives guests a profound appreciation for their healing properties.',
      'A core pillar of the Ayurvedic experience is Panchakarma, a traditional five-stage purification sequence designed to cleanse the body of toxins and restore doshic balance. Treatments are customized following diagnostic sessions conducted by registered physicians. These custom therapies, combined with daily yoga and organic vegetarian nutrition, yield transformative wellness.',
      'At AATITHYA360, we believe wellness should be immersive and personalized. Our signatures include overwater cottage stays, organic spa schedules supervised by board-certified Vaidyas, and relaxing sound retreats overlooking the emerald backwater lagoons.'
    ]
  }
};

export default function BlogDetailPage() {
  const params = useParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const data = blogDetailsData[slug];

  if (!data) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-serif text-2xl font-bold text-secondary mb-4">Chronicle Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested travel chronicle has not been published yet.</p>
        <Link href="/blog" className="bg-secondary text-white px-6 py-2.5 rounded-lg text-sm font-semibold">
          Return to Chronicles
        </Link>
      </div>
    );
  }

  // Structured JSON-LD metadata for Google AdSense & SEO crawled compliance
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": data.title,
    "image": [data.image],
    "datePublished": new Date(data.date).toISOString(),
    "dateModified": new Date(data.date).toISOString(),
    "author": [{
      "@type": "Person",
      "name": data.author,
      "jobTitle": data.authorRole
    }],
    "publisher": {
      "@type": "Organization",
      "name": "AATITHYA360",
      "logo": {
        "@type": "ImageObject",
        "url": "https://aatithya360.com/logo.png"
      }
    },
    "description": data.summary
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://aatithya360.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Chronicles",
        "item": "https://aatithya360.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": data.category,
        "item": `https://aatithya360.com/blog?category=${data.categorySlug}`
      }
    ]
  };

  return (
    <div className="py-12 bg-white font-sans">
      {/* Inject Structured Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumbs */}
        <div className="text-xs text-muted-foreground flex items-center gap-2 mb-6 font-medium">
          <Link href="/" className="hover:text-gold-600">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-gold-600">Chronicles</Link>
          <span>/</span>
          <span className="text-secondary font-semibold">{data.category}</span>
        </div>

        {/* Title & Metadata */}
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs uppercase font-bold text-primary tracking-widest bg-gold-500/10 px-3 py-1 rounded-full mb-4 inline-block">
            {data.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-secondary leading-tight mt-2 mb-4">
            {data.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-muted-foreground border-y border-gray-100 py-3">
            <span>By <strong className="text-secondary">{data.author}</strong></span>
            <span className="hidden sm:inline">•</span>
            <span>Published: {data.date}</span>
            <span className="hidden sm:inline">•</span>
            <span>Duration: {data.readingTime}</span>
          </div>
        </div>

        {/* Banner Cover Image */}
        <div className="relative h-[45vh] w-full rounded-2xl overflow-hidden shadow-md mb-10">
          <Image src={data.image} alt={data.title} fill className="object-cover" priority />
        </div>

        {/* Editorial Body Text */}
        <article className="prose prose-gold max-w-none text-sm sm:text-base text-gray-700 leading-relaxed space-y-6 font-light">
          {data.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>

        {/* Author Bio Card (Mandatory for AdSense Expertise) */}
        <div className="mt-16 bg-gold-50/50 rounded-3xl border border-gold-200 p-8 flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-16 h-16 rounded-full bg-gold-500 text-secondary font-bold text-xl flex items-center justify-center shrink-0">
            {data.author.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary block mb-1">
              Verified Chronicle Author
            </span>
            <h4 className="font-serif text-lg font-bold text-secondary mb-1">
              {data.author}
            </h4>
            <p className="text-xs text-primary font-semibold mb-3">{data.authorRole}</p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
              {data.authorBio}
            </p>
          </div>
        </div>

        {/* Action Bottom widgets */}
        <div className="mt-12 border-t border-gray-100 pt-8 flex justify-between items-center text-xs font-bold text-secondary">
          <Link href="/blog" className="border border-gold-500 text-gold-600 px-5 py-2.5 rounded-lg">
            ← All Chronicles
          </Link>
          <Link href="/itinerary" className="bg-secondary text-white px-5 py-2.5 rounded-lg shadow">
            Custom Journey Planner →
          </Link>
        </div>
      </div>
    </div>
  );
}
