import Link from 'next/link';
import { ArrowRight, Gift, Star, Zap, Shield, Users } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Get Your Free Gift — Give Away Something For Free or Low Ticket $5–$9',
  description:
    'Claim your exclusive free resource or grab our low-ticket offer for just $5–$9. Limited spots available — act now before they run out.',
};

const benefits = [
  {
    icon: Zap,
    title: 'Instant Access',
    description: 'Get your resource delivered to your inbox immediately after signing up.',
  },
  {
    icon: Shield,
    title: 'Zero Risk',
    description: 'Completely free or as low as $5–$9. No hidden fees, no subscriptions.',
  },
  {
    icon: Users,
    title: 'Join 10,000+ Members',
    description: 'Thousands of people already claimed this. Don\'t miss your chance.',
  },
];

const testimonials = [
  { name: 'Sarah K.', role: 'Entrepreneur', quote: 'This completely changed how I approach my business. Worth every penny — and I got it free!' },
  { name: 'Marcus T.', role: 'Marketing Lead', quote: 'I was skeptical at $0 cost but the value blew me away. Highly recommend.' },
  { name: 'Priya R.', role: 'Founder', quote: 'Grabbed the $9 offer and immediately saw results. Best decision I made this month.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* ── Ambient background glows ── */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-violet-600/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10">
        {/* ── Top nav badge ── */}
        <header className="flex items-center justify-center pt-8 px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            🎁 &nbsp;Limited-time offer — grab yours before it&apos;s gone
          </div>
        </header>

        {/* ── Hero ── */}
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          {/* Star rating */}
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-slate-400 text-sm">4.9 / 5 from 2,300+ reviews</span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            <span className="block text-white">Give Away Something</span>
            <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              For Free or Low Ticket
            </span>
            <span className="block text-white mt-1">
              <span className="inline-flex items-center gap-3">
                <Gift className="w-10 h-10 sm:w-14 sm:h-14 text-emerald-400 flex-shrink-0" />
                <span className="text-emerald-300">$5 – $9</span>
              </span>
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 leading-relaxed mb-10">
            Claim an exclusive resource that would normally cost hundreds — completely
            free or for just a small token amount. No catch, no fluff. Pure value,
            delivered straight to your inbox.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/form"
              id="hero-cta-primary"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold text-lg shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.03] transition-all duration-200"
            >
              <Gift className="w-5 h-5" />
              Claim Your Free Gift Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>

            <Link
              href="/form"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm text-slate-300 font-semibold text-lg hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              Get it for $5–$9 →
            </Link>
          </div>

          {/* Micro-trust line */}
          <p className="mt-5 text-sm text-slate-500">
            🔒 No credit card required for the free version &nbsp;·&nbsp; Instant delivery
          </p>
        </section>

        {/* ── Benefits ── */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/8 hover:border-indigo-500/40 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Social proof / Testimonials ── */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-center text-2xl sm:text-3xl font-bold text-white mb-10">
            What people are saying
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote }) => (
              <div
                key={name}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-white text-sm">{name}</p>
                  <p className="text-slate-500 text-xs">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA banner ── */}
        <section className="max-w-3xl mx-auto px-6 py-16 text-center">
          <div className="relative p-10 rounded-3xl bg-gradient-to-br from-indigo-600/30 to-violet-700/30 border border-indigo-500/30 backdrop-blur-md overflow-hidden">
            <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent" />
            <div className="relative z-10">
              <Gift className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Ready to claim yours?
              </h2>
              <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                Join thousands who already grabbed this offer. Takes less than 60 seconds to sign up.
              </p>
              <Link
                href="/form"
                id="bottom-cta"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-900 font-bold text-lg shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.03] transition-all duration-200"
              >
                Get Instant Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-white/5 py-8 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Lead Agent. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
