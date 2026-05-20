"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check local storage for consent state
    const consent = localStorage.getItem('aatithya_cookie_consent');
    if (!consent) {
      // Delay visible entrance for premium micro-animation feel
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('aatithya_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('aatithya_cookie_consent', 'essential_only');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50 animate-bounce-subtle">
      <div className="glass-panel rounded-2xl p-6 shadow-2xl border border-gold-300/30 text-foreground">
        <div className="flex items-start gap-4">
          <div className="bg-gold-500/10 p-2 rounded-xl border border-gold-400/20 text-gold-600 shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-serif text-base font-bold text-secondary mb-1">
              Privacy & Cookie Preferences
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              We use secure, premium cookies to analyze website performance, deliver tailored itineraries, and support Google AdSense advertising. By continuing, you agree to our cookie settings outlined in the{' '}
              <Link href="/cookie-policy" className="text-gold-600 underline font-medium hover:text-gold-700">
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-2 justify-end">
              <button
                onClick={handleDecline}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-muted-foreground hover:bg-muted transition-colors border border-transparent"
              >
                Essential Only
              </button>
              <button
                onClick={handleAccept}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-4 py-1.5 rounded-lg text-xs font-semibold shadow-md hover:shadow-lg transition-all"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
