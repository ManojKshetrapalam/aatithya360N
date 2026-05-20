import React from 'react';

export default function RefundPolicyPage() {
  return (
    <div className="py-16 bg-white font-sans text-gray-700 leading-relaxed">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-secondary mb-2">Cancellation & Refund Policy</h1>
        <p className="text-xs text-muted-foreground mb-8">Last Updated: May 20, 2026</p>

        <div className="space-y-6 text-sm sm:text-base font-light">
          <p>
            At <strong>AATITHYA360</strong>, we understand that travel schedules can fluctuate due to unexpected variables. Because our signature journeys rely on pre-secured palace chamber blocks and dedicated guiding reservations, we enforce standard, highly transparent cancellation schedules:
          </p>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">1. Tour Package Cancellations</h2>
          <table className="min-w-full divide-y divide-gray-200 border border-gray-100 rounded-lg overflow-hidden text-xs sm:text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left font-bold text-secondary">Cancellation Timeframe</th>
                <th className="px-4 py-3 text-left font-bold text-secondary">Refund Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td className="px-4 py-3">30 Days or more prior to departure</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">90% of base booking value</td>
              </tr>
              <tr>
                <td className="px-4 py-3">15 to 29 Days prior to departure</td>
                <td className="px-4 py-3 font-semibold text-emerald-700">50% of base booking value</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Less than 15 Days prior to departure</td>
                <td className="px-4 py-3 font-semibold text-rose-700">Non-Refundable (Zero Refund)</td>
              </tr>
            </tbody>
          </table>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">2. Hotel Room Bookings</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Refundable Tariffs:</strong> Cancellations made up to 72 hours before the scheduled check-in time will receive a 100% refund, minus a dynamic transactional charge of ₹1,000.
            </li>
            <li>
              <strong>Non-Refundable Promo Rates:</strong> Certain seasonal peak suites (e.g. Maharaja suites during Pushkar fair or New Year) are declared non-refundable at check-out. No refunds apply under any circumstances.
            </li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-secondary mt-8 mb-3">3. Processing of Refunds</h2>
          <p>
            Refund amounts are recalculated instantly by our service layer and credited to the original payment method (Bank Account/Credit Card used on Razorpay) within **5 to 7 working days**. Custom transaction references are logged for your accounting safety.
          </p>

          <div className="border-t border-gold-200 pt-8 mt-12 text-xs">
            <p>
              Direct refund support line: cancellations@aatithya360.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
