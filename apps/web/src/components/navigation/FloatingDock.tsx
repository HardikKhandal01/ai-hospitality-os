"use client";
import React from "react";
import { MessageSquare, LayoutDashboard, Building2, Utensils, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingDock() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <div
      id="floating-dock"
      className="fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-[96%] sm:w-max max-w-3xl"
    >
      <div className="bg-navy/45 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.4)] border border-white/25 ring-1 ring-champagne/20 rounded-full px-2.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between sm:justify-center gap-1 sm:gap-5">
        <Link
          href="/ai-receptionist"
          className={`flex flex-col items-center transition shrink-0 px-1.5 py-1 rounded-2xl ${
            isActive("/ai-receptionist")
              ? "text-champagne bg-white/15"
              : "text-white/90 hover:text-champagne"
          }`}
        >
          <MessageSquare size={17} className="mb-0.5 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-xs font-bold tracking-wide">AI Desk</span>
        </Link>

        <div className="w-px h-6 sm:h-7 bg-white/20 shrink-0" />

        <Link
          href="/dashboard"
          className={`flex flex-col items-center transition shrink-0 px-1.5 py-1 rounded-2xl ${
            isActive("/dashboard")
              ? "text-champagne bg-white/15"
              : "text-white/85 hover:text-champagne"
          }`}
        >
          <LayoutDashboard size={17} className="mb-0.5 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-xs font-bold">Dashboard</span>
        </Link>

        <Link
          href="/demo/hotel"
          className={`flex flex-col items-center transition shrink-0 px-1.5 py-1 rounded-2xl ${
            isActive("/demo/hotel")
              ? "text-champagne bg-white/15"
              : "text-white/85 hover:text-champagne"
          }`}
        >
          <Building2 size={17} className="mb-0.5 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-xs font-bold">Hotel</span>
        </Link>

        <Link
          href="/demo/restaurant"
          className={`flex flex-col items-center transition shrink-0 px-1.5 py-1 rounded-2xl ${
            isActive("/demo/restaurant")
              ? "text-champagne bg-white/15"
              : "text-white/85 hover:text-champagne"
          }`}
        >
          <Utensils size={17} className="mb-0.5 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-xs font-bold">Dining</span>
        </Link>

        <div className="w-px h-6 sm:h-7 bg-white/20 shrink-0" />

        <Link
          href="/live-demo"
          className={`flex items-center justify-center gap-1 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition shadow-md shrink-0 border ${
            isActive("/live-demo")
              ? "bg-white text-navy border-white"
              : "bg-champagne/90 hover:bg-champagne text-navy border-champagne/50"
          }`}
        >
          <Zap size={13} className="sm:w-4 sm:h-4" />
          <span className="text-[10px] sm:text-xs font-extrabold">Live Demo</span>
        </Link>
      </div>
    </div>
  );
}