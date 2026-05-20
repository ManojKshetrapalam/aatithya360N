import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="py-16 bg-white font-sans text-gray-700 leading-relaxed">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-secondary mb-2">Terms of Service</h1>
        <p className="text-xs text-muted-foreground mb-8">Last Updated: May 20, 2026</p>

        <div className="space-y-6 text-sm sm:text-base font-light">
          <p>
            Welcome to <strong>AATITHYA360</strong>. These Terms of Service regulate all access to and booking actions conducted on our full-stack travel platform, including heritage tour packages, palatial hotel reservations, custom itinerary configurations, and editorial chronicles reading.
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">1. Agreement to Terms</h2>
          <p>
            By accessing or using our websites, booking forms, or affiliate tools, you represent that you have read, understood, and agreed to be bound by these Terms and our companion Privacy and Refund policies. If you disagree, you must stop utilizing our portal services immediately.
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">2. Booking, Room Lock & Indian GST Rules</h2>
          <p>
            All room and tour reservations require complete checkout payments through our validated Razorpay gateway integrations:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>GST Attributions:</strong> Transactions comply fully with Indian tax divisions. Tour operators are billed at a flat **5% GST** (inclusive or exclusive). Hotel suites starting below **₹7,500** attract **12% GST**, whereas suites starting at or above **₹7,500** attract **18% GST**.
            </li>
            <li>
              <strong>Inventory Locks:</strong> Rooms are locked using high-concurrency database models. In the rare event of simultaneous payment conflicts, we reserve the right to upgrade your suite to a higher chamber standard at no extra cost.
            </li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">3. Affiliate and Agent Conduct</h2>
          <p>
            Travel Agents and Affiliate partners using AATITHYA360 tracking parameters (`/?ref=CODE`) must maintain strict ethical presentation. Self-referrals to earn commissions on personal bookings are strictly prohibited and will result in the immediate forfeiture of unpaid balances and permanent KYC cancellation.
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">4. Intellectual Property</h2>
          <p>
            The premium circular emblem logo, layout architectures, customized color combinations, dynamic multi-stage planner codes, and editorial blog posts are the exclusive property of AATITHYA360 Hospitality & Tours Private Limited. Unauthorized scraping or republication is prohibited.
          </p>

          <div className="border-t border-gold-200 pt-8 mt-12 text-xs">
            <p>
              Corporate Inquiries: legal@aatithya360.com | Registered office CIN: U63040RJ2026PTC099360.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
