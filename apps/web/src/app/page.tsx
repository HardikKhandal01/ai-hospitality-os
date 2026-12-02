import Link from "next/link";
import { Building2, Utensils, ArrowRight, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-fixed flex flex-col items-center justify-center px-4 pt-10 pb-36 bg-gradient-to-br from-navy via-royal/80 to-navy overflow-x-hidden">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center justify-center gap-2 mb-6 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full">
          <ShieldCheck className="text-champagne" size={18} />
          <span className="text-champagne font-semibold tracking-wider text-xs uppercase">
            24/7 Smart Hospitality Platform
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
          AI Hospitality <span className="text-champagne">OS</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-ivory/85 mb-6 max-w-2xl mx-auto leading-relaxed">
          Your hotel and restaurant, operated seamlessly by AI. Automate direct room bookings, smart QR table ordering, and 24/7 guest care without missing a single customer.
        </p>
      </div>

      {/* Business Module Cards */}
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl w-full">
        {/* Hotel Module Card */}
        <Link
          href="/demo/hotel"
          className="group bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-xl hover:shadow-2xl hover:shadow-royal/30 border border-white/60 hover:border-royal/40 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden hover:-translate-y-1.5"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-royal transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          <div className="w-20 h-20 bg-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
            <Building2 size={36} className="text-royal" />
          </div>
          <h2 className="text-2xl font-bold text-navy mb-3">AI Hotel Receptionist</h2>
          <p className="text-charcoal/70 mb-8 text-sm leading-relaxed">
            Direct room bookings, wedding & banquet management (up to 60 rooms), automatic full-house waitlists, and 24/7 room service care.
          </p>
          <div className="mt-auto flex items-center text-royal font-bold group-hover:text-navy transition-colors">
            Explore Hotel Experience <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </div>
        </Link>

        {/* Restaurant Module Card */}
        <Link
          href="/demo/restaurant"
          className="group bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-xl hover:shadow-2xl hover:shadow-champagne/40 border border-white/60 hover:border-champagne/50 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden hover:-translate-y-1.5"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-champagne transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          <div className="w-20 h-20 bg-champagne/15 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
            <Utensils size={36} className="text-champagne" />
          </div>
          <h2 className="text-2xl font-bold text-navy mb-3">AI Dining & Table Ordering</h2>
          <p className="text-charcoal/70 mb-8 text-sm leading-relaxed">
            Smart QR table ordering, half & full plate selection, automatic running table bills, and real-time kitchen order tracking.
          </p>
          <div className="mt-auto flex items-center text-champagne font-bold group-hover:text-navy transition-colors">
            Explore Dining Experience <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
}
