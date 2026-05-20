"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Shield, Sparkles, Key, Mail, ArrowRight, UserCheck } from 'lucide-react';

const mockRoles = [
  { role: 'Registered Customer', desc: 'Bespoke trip itineraries, hotels & invoice tracking', href: '/customer', badge: 'Client' },
  { role: 'Sales & CRM Representative', desc: 'Round-robin leads routing & scoring dashboard', href: '/crm', badge: 'Sales' },
  { role: 'Travel Agent & Affiliate', desc: 'KYC-enabled affiliate referrals & earnings ledger', href: '/affiliate', badge: 'Partner' },
  { role: 'Hotel & Transport Vendor', desc: 'Inventory control, rate multipliers & room locks', href: '/vendor', badge: 'Vendor' },
  { role: 'Super Administrator', desc: 'Financial audits, GST splits, system health tracker', href: '/admin', badge: 'Admin' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please input your registered email and passphrase.');
      return;
    }
    setIsLoading(true);
    setErrorMsg('');
    
    // Simulate auth lag and redirect
    setTimeout(() => {
      setIsLoading(false);
      // Auto routing based on email patterns, or default to customer
      if (email.includes('admin')) {
        router.push('/admin');
      } else if (email.includes('crm') || email.includes('sales')) {
        router.push('/crm');
      } else if (email.includes('vendor')) {
        router.push('/vendor');
      } else if (email.includes('agent') || email.includes('partner')) {
        router.push('/affiliate');
      } else {
        router.push('/customer');
      }
    }, 1200);
  };

  return (
    <div className="bg-gradient-to-b from-[#fbf9f1] via-[#f5ecd2] to-[#e7d995] min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center relative overflow-hidden">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Hand Column: Premium Luxury Narrative & Demonstration Jumpstart */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
            Empowering Premium Indian Travel & Hospitality
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary tracking-tight leading-none">
            Welcome to the <br />
            <span className="luxury-text-gradient font-extrabold">AATITHYA360</span> Portal
          </h1>
          
          <p className="text-gray-700 text-base max-w-lg leading-relaxed font-sans">
            Seamlessly coordinate boutique heritage palace suites, custom wellness journeys, and multi-channel travel pipelines. Jump-start your evaluation by selecting any operational demo profile on the right.
          </p>

          <div className="hidden lg:block space-y-4 pt-4 border-t border-gold-200/50">
            <h3 className="font-serif text-lg font-bold text-secondary">Demonstration Shortcuts</h3>
            <div className="grid grid-cols-1 gap-3 max-w-lg">
              {mockRoles.map((role) => (
                <button
                  key={role.role}
                  onClick={() => router.push(role.href)}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/70 border border-gold-200/40 hover:border-gold-400 hover:bg-gold-50/50 transition-all text-left group shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-gold-500 mt-0.5" />
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-secondary flex items-center gap-2">
                        {role.role}
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-secondary/10 text-secondary">
                          {role.badge}
                        </span>
                      </h4>
                      <p className="text-[11px] text-gray-500">{role.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Hand Column: Glassmorphism Login Card */}
        <div className="lg:col-span-5">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/40 shadow-2xl relative overflow-hidden bg-white/60">
            <div className="flex flex-col items-center mb-6">
              <div className="relative w-16 h-16 overflow-hidden rounded-full border-2 border-gold-400 bg-white shadow-inner mb-3">
                <Image
                  src="/logo.png"
                  alt="AATITHYA360 Luxury Travel Logo"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <h2 className="font-serif text-2xl font-bold text-secondary">Bespoke Session Login</h2>
              <p className="text-xs text-gray-500 mt-1 font-sans">Access your luxury itinerary or portal suite</p>
            </div>

            {errorMsg && (
              <div className="p-3 mb-4 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5">Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@aatithya360.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold-200 bg-white/90 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Passphrase</label>
                  <Link href="/forgot" className="text-xs text-gold-600 hover:text-gold-800 transition-colors font-medium">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold-200 bg-white/90 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/95 px-6 py-3 rounded-xl font-sans text-sm font-semibold tracking-wide transition-all shadow-md disabled:opacity-75"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In to Portal
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gold-200/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white/10 px-3 text-gray-400 font-semibold backdrop-blur-sm rounded-full py-0.5">Or Continue With</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => {
                  setIsLoading(false);
                  router.push('/customer');
                }, 1000);
              }}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gold-50/50 text-gray-700 border border-gold-200 py-3 rounded-xl font-sans text-sm font-semibold tracking-wide transition-all shadow-sm"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69c-.29 1.5-1.14 2.78-2.4 3.62v3.01h3.87c2.26-2.08 3.58-5.14 3.58-8.48z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.11C3.26 20.19 7.37 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.28A7.17 7.17 0 014.9 12c0-.79.13-1.57.37-2.28V6.61H1.29A11.94 11.94 0 000 12c0 1.92.45 3.74 1.29 5.39l3.98-3.11z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 3.81 1.29 7.69l3.98 3.11c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Google Authentication
            </button>

            <div className="mt-6 pt-4 border-t border-gold-200/50 text-center text-xs text-gray-500 font-sans">
              Don't have an active registration?{' '}
              <Link href="/register" className="text-secondary font-bold hover:underline">Apply here</Link>
            </div>
          </div>
          
          {/* Mobile Display Demo Shortcuts */}
          <div className="block lg:hidden mt-8 space-y-4">
            <h3 className="font-serif text-lg font-bold text-secondary text-center">Quick Access Portals</h3>
            <div className="grid grid-cols-1 gap-2.5">
              {mockRoles.map((role) => (
                <button
                  key={role.role}
                  onClick={() => router.push(role.href)}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-gold-200 hover:bg-gold-50/50 transition-all text-left"
                >
                  <div>
                    <h4 className="font-sans text-xs font-bold text-secondary flex items-center gap-1.5">
                      {role.role}
                      <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-secondary/10 text-secondary">
                        {role.badge}
                      </span>
                    </h4>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
