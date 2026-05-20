"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const articlesData = [
  {
    title: 'The Art of Royal Hospitality: Inside Udaipur\'s Palatial Paradises',
    slug: 'art-of-royal-hospitality-udaipur',
    author: 'Maharaja Digvijay Singh',
    authorRole: 'Heritage Advisor & Historian',
    date: 'May 18, 2026',
    category: 'Heritage Travel',
    image: 'https://images.unsplash.com/photo-1598890790684-14ac229e7314?q=80&w=600&auto=format&fit=crop',
    summary: 'Explore the profound philosophy of "Atithi Devo Bhava" as practiced in the floating marble palaces and mountain fortresses of Mewar. Delve into generations of traditional welcoming arts.',
    readingTime: '6 Min Read'
  },
  {
    title: 'A Sensory Guide to Spice Plantations and Healing Therapies of Kerala',
    slug: 'sensory-guide-spice-plantations-kerala',
    author: 'Dr. Ananya Nair',
    authorRole: 'Ayurvedic Medicine Doctor (BAMS)',
    date: 'May 12, 2026',
    category: 'Wellness & Healing',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
    summary: 'Unlock ancient holistic healing paths through a comprehensive exploration of traditional Indian Ayurveda, spice extraction, and sound therapy overlooking tranquil misty ridges.',
    readingTime: '8 Min Read'
  }
];

const categories = ['All Articles', 'Heritage Travel', 'Wellness & Healing', 'Culinary Expeditions', 'Wild Conservation'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');

  const filteredArticles = selectedCategory === 'All Articles'
    ? articlesData
    : articlesData.filter(art => art.category === selectedCategory);

  return (
    <div className="py-12 bg-gold-50/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-serif text-sm font-semibold text-primary uppercase tracking-widest block mb-2">
            Aatithya Chronicles
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-secondary tracking-tight">
            The Editorial Travel Journals
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed font-light">
            Authoritative perspectives on hospitality, history, healing sciences, and regional gastronomy written by certified scholars and native experts.
          </p>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
                selectedCategory === cat
                  ? 'bg-secondary text-secondary-foreground border-secondary'
                  : 'bg-white text-muted-foreground border-gold-100 hover:border-gold-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((art) => (
              <div key={art.slug} className="bg-white rounded-3xl overflow-hidden border border-gold-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                <div className="relative h-64 w-full">
                  <Image src={art.image} alt={art.title} fill className="object-cover" />
                  <span className="absolute top-4 left-4 bg-secondary text-secondary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {art.category}
                  </span>
                </div>

                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-muted-foreground mb-3 font-semibold">
                      <span>{art.date}</span>
                      <span>{art.readingTime}</span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-secondary mb-3 leading-snug hover:text-primary transition-colors">
                      <Link href={`/blog/${art.slug}`}>{art.title}</Link>
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light mb-6">
                      {art.summary}
                    </p>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gold-200 flex items-center justify-center font-bold text-secondary text-xs">
                        {art.author.charAt(0)}
                      </div>
                      <div className="text-[10px]">
                        <span className="font-bold text-secondary block">{art.author}</span>
                        <span className="text-muted-foreground font-light block">{art.authorRole}</span>
                      </div>
                    </div>
                    <Link
                      href={`/blog/${art.slug}`}
                      className="text-gold-600 hover:text-gold-700 font-semibold text-xs flex items-center gap-1 group"
                    >
                      Read Article
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-16 bg-white border border-dashed border-gray-200 rounded-3xl">
              <p className="text-muted-foreground mb-2">No chronicles have been published in this category yet.</p>
              <p className="text-xs text-muted-foreground/75">Sign up for our newsletter to get notified on new articles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
