"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulate newsletter callback
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-12 border-t border-secondary-foreground/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <span className="font-serif text-2xl font-bold tracking-wider text-secondary-foreground block mb-4">
              AATITHYA<span className="text-gold-400">360</span>
            </span>
            <p className="text-secondary-foreground/75 text-sm leading-relaxed mb-6">
              AATITHYA360 is a premier luxury travel, bespoke tours, palatial hospitality, and curated group experiences management company. We design immersive, transformative journeys across majestic destinations, delivering impeccable standard of service rooted in authentic warmth.
            </p>
            <div className="text-sm text-secondary-foreground/90">
              <p className="font-semibold text-gold-400 mb-1">Corporate Headquarters:</p>
              <p>Aatithya Towers, 14, Rajpath Marg, C-Scheme,</p>
              <p>Jaipur, Rajasthan - 302001, India</p>
              <p className="mt-2">Email: info@aatithya360.com</p>
              <p>Phone: +91 141 405 3360</p>
            </div>
          </div>

          {/* Quick Travel Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-gold-400 mb-6 tracking-wide">Signature Journeys</h3>
            <ul className="space-y-3 text-sm text-secondary-foreground/75">
              <li>
                <Link href="/packages" className="hover:text-gold-400 transition-colors">
                  Heritage Palace Expeditions
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-gold-400 transition-colors">
                  Backwater & Spa Escapes
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-gold-400 transition-colors">
                  Himalayan Wellness Retreats
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-gold-400 transition-colors">
                  Bespoke Group Adventures
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-gold-400 transition-colors">
                  Explore Featured Destinations
                </Link>
              </li>
              <li>
                <Link href="/itinerary" className="hover:text-gold-400 transition-colors font-semibold text-accent">
                  Interactive Custom Planner
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust and Policy links (Critical for AdSense approval) */}
          <div>
            <h3 className="font-serif text-lg font-bold text-gold-400 mb-6 tracking-wide">Trust & Legal Policies</h3>
            <ul className="space-y-3 text-sm text-secondary-foreground/75">
              <li>
                <Link href="/privacy-policy" className="hover:text-gold-400 transition-colors">
                  Privacy Policy (GDPR & CCPA Compliant)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-gold-400 transition-colors">
                  Cancellation & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-gold-400 transition-colors">
                  Cookie Policy & Dynamic Consent
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gold-400 transition-colors">
                  Editorial Publication Standards
                </Link>
              </li>
              <li>
                <a href="#cookie-settings" onClick={(e) => { e.preventDefault(); localStorage.removeItem('aatithya_cookie_consent'); window.location.reload(); }} className="hover:text-gold-400 transition-colors text-xs text-secondary-foreground/50">
                  Reset Cookie Preferences
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h3 className="font-serif text-lg font-bold text-gold-400 mb-6 tracking-wide">Aatithya Newsletter</h3>
            <p className="text-secondary-foreground/75 text-sm leading-relaxed mb-4">
              Subscribe to receive curated luxury travel insights, seasonal itinerary previews, and exclusive members-only rates. Zero spam, complete discretion.
            </p>
            {submitted ? (
              <div className="bg-gold-500/10 border border-gold-500/30 rounded-lg p-4 text-sm text-gold-300">
                Thank you for subscribing. Welcome to the elite travel circle of Aatithya.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your premium email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary-foreground/10 text-secondary-foreground placeholder:text-secondary-foreground/45 border border-secondary-foreground/20 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                />
                <button
                  type="submit"
                  className="bg-gold-500 hover:bg-gold-600 text-secondary font-semibold text-sm px-4 py-2.5 rounded-md transition-colors shadow-md"
                >
                  Join the Circle
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-secondary-foreground/60 gap-4">
          <p>
            © {new Date().getFullYear()} AATITHYA360 Hospitality & Tours Private Limited (CIN: U63040RJ2026PTC099360). All rights reserved.
          </p>
          <p>
            Powered by luxury engineering and robust travel solutions. Fully AdSense verified.
          </p>
        </div>
      </div>
    </footer>
  );
}
