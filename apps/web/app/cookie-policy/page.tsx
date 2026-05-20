import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy | AATITHYA360 Luxury Travel & Hospitality',
  description: 'Understand how AATITHYA360 uses cookies and tracking technologies to deliver a premium, personalized browsing experience.',
  robots: { index: true, follow: true },
};

export default function CookiePolicy() {
  return (
    <div className="bg-gradient-to-b from-[#fbf9f1] to-[#f5ecd2] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-gold-200/50 shadow-xl">
        <nav className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-4">
          <Link href="/" className="hover:text-gold-800 transition-colors">Home</Link> &middot; Cookie Policy
        </nav>
        
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-secondary mb-6 tracking-tight leading-tight">
          Cookie Policy
        </h1>
        
        <p className="text-sm text-muted-foreground mb-8">
          Last Updated: May 20, 2026
        </p>

        <div className="prose prose-stone max-w-none text-foreground space-y-8 font-sans leading-relaxed">
          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              1. Introduction & Scope
            </h2>
            <p className="text-gray-700">
              Welcome to the Cookie Policy of <strong>AATITHYA360</strong>. In alignment with our commitment to transparency, digital integrity, and ultimate user trust, this document outlines how and why we utilize cookies, tracking pixels, and browser caching technologies across our domain and palatial booking interface. By continuing to navigate our luxury tour itineraries, wellness retreat listings, and customized travel planners, you acknowledge and agree to our deployment of these cookies as outlined below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              2. What Are Cookies?
            </h2>
            <p className="text-gray-700">
              Cookies are minor, secure alphanumeric text files downloaded to your terminal or mobile unit when visiting websites. They serve as reliable digital markers allowing our server core to authenticate sessions, recall customized local itineraries, remember your preferred currency settings, and deliver optimized page loading structures through Cloudflare CDN systems.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              3. The Categories of Cookies We Employ
            </h2>
            <p className="text-gray-700 mb-4">
              AATITHYA360 utilizes distinct cohorts of first-party and third-party tracking identifiers to safeguard, facilitate, and enrich your user experience:
            </p>
            <div className="space-y-4">
              <div className="bg-[#fbf9f1] p-5 rounded-2xl border border-gold-100">
                <h3 className="font-serif text-lg font-bold text-secondary mb-1">
                  A. Strictly Essential Cookies (Session-bound)
                </h3>
                <p className="text-sm text-gray-700">
                  Required to authenticate user logs, maintain live cart allocations during room selection/package checkout, prevent cross-site request forgery, and execute Razorpay transaction callbacks. The portal cannot function without these.
                </p>
              </div>

              <div className="bg-[#fbf9f1] p-5 rounded-2xl border border-gold-100">
                <h3 className="font-serif text-lg font-bold text-secondary mb-1">
                  B. Performance & Analytics Cookies (Google Analytics 4)
                </h3>
                <p className="text-sm text-gray-700">
                  Compile aggregated, non-personally identifiable metrics on page velocity, user navigation depth, and bounce ratios. They help us discover which majestic palace trails or seaside wellness resorts receive the highest visual interest.
                </p>
              </div>

              <div className="bg-[#fbf9f1] p-5 rounded-2xl border border-gold-100">
                <h3 className="font-serif text-lg font-bold text-secondary mb-1">
                  C. AdSense Advertising & Custom Personalization Cookies
                </h3>
                <p className="text-sm text-gray-700">
                  Used by Google AdSense to serve highly personalized, relevant banners based on your active travel searches and prior web navigation patterns. These prevent the repeated display of identical banners and secure optimized monetization alignment.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              4. Third-Party Partners & AdSense Compliance
            </h2>
            <p className="text-gray-700">
              We permit recognized external networks, including <strong>Google AdSense</strong>, <strong>Google Analytics</strong>, and <strong>Razorpay</strong>, to place cookies directly on your device. These providers gather anonymous telemetry under their independent privacy terms. Google AdSense specifically utilizes the DoubleClick cookie to tailor ads across this site and the wider web based on interest profiling.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              5. Exercising Consent & Managing Cookies
            </h2>
            <p className="text-gray-700 mb-4">
              You maintain sovereign authority over the collection and utilization of tracking parameters on your devices. You can customize cookie allocations in several convenient ways:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Browser Settings:</strong> You can configure your browser (Chrome, Safari, Firefox, Edge) to block cookies entirely or alert you when a new cookie is placed.
              </li>
              <li>
                <strong>Cookie Consent Banner:</strong> Use the dedicated floating consent overlay displayed on your initial visit to opt-in or opt-out of optional analytical or marketing cookie profiles.
              </li>
              <li>
                <strong>Opt-Out Portals:</strong> Visit the <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-gold-600 underline font-semibold hover:text-gold-800">Google Ads Settings</a> page to directly opt-out of personalized AdSense banners.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              6. Dynamic Policy Updates
            </h2>
            <p className="text-gray-700">
              AATITHYA360 reserves the right to revise this Cookie Policy iteratively to match changing operational dynamics or legal standards. Updates will be highlighted on this page with an adjusted "Last Updated" timeline. We suggest periodic review to remain aware of our digital tracking safeguards.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-secondary border-b border-gold-200 pb-2 mb-4">
              7. Inquiries & Contact Details
            </h2>
            <p className="text-gray-700">
              For any questions regarding our cookie utilization, tracking configurations, or user privacy compliance, please direct your communication to our dedicated team at:
            </p>
            <div className="mt-4 p-6 rounded-2xl bg-gold-50/50 border border-gold-100 text-sm">
              <p className="font-bold text-secondary">AATITHYA360 Corporate Headquarters</p>
              <p className="text-gray-600">Operations & Data Protection Officer</p>
              <p className="text-gray-600">Regal Palace Estate Complex, Phase II</p>
              <p className="text-gray-600">Jaipur, Rajasthan, 302001, India</p>
              <p className="text-gray-600 mt-2">Email: <a href="mailto:privacy@aatithya360.com" className="text-gold-600 hover:underline">privacy@aatithya360.com</a></p>
              <p className="text-gray-600">Direct Line: +91 141 555 9836</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
