import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 bg-white font-sans text-gray-700 leading-relaxed">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-secondary mb-2">Privacy Policy</h1>
        <p className="text-xs text-muted-foreground mb-8">Last Updated: May 20, 2026</p>

        <div className="space-y-6 text-sm sm:text-base font-light">
          <p>
            At <strong>AATITHYA360</strong>, managed by AATITHYA360 Hospitality & Tours Private Limited, we prioritize the absolute security, confidentiality, and integrity of your personal data. This Privacy Policy details the exact mechanisms through which we collect, store, process, and protect your information when you access our luxury travel, tours, booking management systems, and editorial portals.
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">1. Information We Collect</h2>
          <p>
            We collect personal information to deliver curated, premium travel planning and invoicing:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Identifiers & Contact Details:</strong> Full name, registered email address, mobile phone number, billing address, and traveler profile information.
            </li>
            <li>
              <strong>Travel & Booking Particulars:</strong> Check-in/check-out dates, traveler guest details, dietary constraints, room styling logs, and pacing preferences.
            </li>
            <li>
              <strong>Dynamic Finance Information:</strong> Encrypted payment records. Transaction processing is securely routed through our PCI-DSS compliant payment gateway (Razorpay).
            </li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">2. How We Use Your Information</h2>
          <p>
            Your details are utilized strictly to support high-end travel fulfillment, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Ingesting custom travel inquiries into our CRM for round-robin agent assignment.</li>
            <li>Applying compliant Indian HSN/SAC GST splits (5% on tours, and 12%/18% on hotel rooms).</li>
            <li>Generating official corporate receipts, invoices, and itinerary sequence schedules.</li>
            <li>Serving optimized advertisements in collaboration with Google AdSense rules.</li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">3. Cookie & AdSense Disclosures</h2>
          <p>
            AATITHYA360 partners with Google AdSense to serve relevant advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to our website. Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visits to our platform and/or other sites on the Internet. You may opt-out of personalized advertising by visiting your browser\'s Google Ad Settings or by configuring settings in our Cookie Consent banner.
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">4. Information Sharing and Discretion</h2>
          <p>
            We do not engage in the sale, trade, or leasing of your private personal data. Information is disclosed solely to verified hotel partners, certified local transport operators, and essential support coordinators who are legally bound to uphold similar confidentiality standards.
          </p>

          <div className="border-t border-gold-200 pt-8 mt-12">
            <h3 className="font-serif text-lg font-bold text-secondary mb-2">Privacy & Compliance Room:</h3>
            <p className="text-xs">
              AATITHYA360 Hospitality & Tours Private Limited<br />
              Attn: Chief Compliance Officer<br />
              C-Scheme, Jaipur, Rajasthan - 302001, India<br />
              Email: compliance@aatithya360.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
