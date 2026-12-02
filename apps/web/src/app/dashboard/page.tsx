"use client";
import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Wallet,
  Building2,
  Utensils,
  Bot,
  Download,
  Plus,
  Trash2,
  Star,
  Lock,
  LogOut,
  CheckCircle2,
  PhoneCall,
  ArrowLeft,
  Calculator,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

const EXECUTIVE_ACCOUNTS = [
  {
    label: "Property Owner (Full Business & P&L Access)",
    email: "owner@royalhaven.com",
    role: "owner",
  },
  {
    label: "General Manager (Operations & P&L Access)",
    email: "manager@royalhaven.com",
    role: "manager",
  },
];

const EXPENSE_CATEGORIES = [
  "Staff Salary",
  "Electricity Bill",
  "Water Bill",
  "Kitchen & Food Supplies",
  "Maintenance & Laundry",
  "Marketing & Promotions",
  "Other (Custom Expense)",
];

const getApiBase = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
  ) {
    return "http://127.0.0.1:8000";
  }
  return "https://ai-hospitality-os.onrender.com";
};

const normalizeOverviewData = (raw: any) => {
  const expenses = Array.isArray(raw?.expenses) ? raw.expenses : [];
  const feedbacks = Array.isArray(raw?.feedbacks) ? raw.feedbacks : [];
  const recent_bookings = Array.isArray(raw?.recent_bookings) ? raw.recent_bookings : [];
  const recent_orders = Array.isArray(raw?.recent_orders) ? raw.recent_orders : [];
  const recent_room_service = Array.isArray(raw?.recent_room_service) ? raw.recent_room_service : [];
  const recent_callbacks = Array.isArray(raw?.recent_callbacks) ? raw.recent_callbacks : [];

  const hotel_revenue = Number(raw?.hotel_revenue ?? 0);
  const restaurant_revenue = Number(raw?.restaurant_revenue ?? 0);
  const room_service_revenue = Number(raw?.room_service_revenue ?? 0);
  const total_revenue = Number(raw?.total_revenue ?? hotel_revenue + restaurant_revenue + room_service_revenue);
  const total_expenses = Number(raw?.total_expenses ?? expenses.reduce((sum: number, e: any) => sum + Number(e?.amount ?? 0), 0));
  const estimated_net_profit = Number(raw?.estimated_net_profit ?? total_revenue - total_expenses);
  const estimated_investment = Number(raw?.estimated_investment ?? 150000);
  const investment_label = raw?.investment_label || "Monthly Operating Investment";
  const profit_margin_pct =
    raw?.profit_margin_pct !== undefined
      ? Number(raw.profit_margin_pct)
      : total_revenue > 0
      ? Number(((estimated_net_profit / total_revenue) * 100).toFixed(1))
      : 0;
  const investment_recovery_pct =
    raw?.investment_recovery_pct !== undefined
      ? Number(raw.investment_recovery_pct)
      : estimated_investment > 0
      ? Number(((total_revenue / estimated_investment) * 100).toFixed(1))
      : 0;
  const net_vs_investment =
    raw?.net_vs_investment !== undefined
      ? Number(raw.net_vs_investment)
      : Number((estimated_net_profit - estimated_investment).toFixed(2));
  const commission_saved =
    raw?.commission_saved !== undefined
      ? Number(raw.commission_saved)
      : Number((hotel_revenue * 0.2).toFixed(2));

  let expense_breakdown = Array.isArray(raw?.expense_breakdown) ? raw.expense_breakdown : null;
  if (!expense_breakdown) {
    const totalsByCat: Record<string, number> = {};
    for (const e of expenses) {
      const cat = e?.category || "Other";
      totalsByCat[cat] = (totalsByCat[cat] || 0) + Number(e?.amount ?? 0);
    }
    expense_breakdown = Object.entries(totalsByCat)
      .sort((a, b) => b[1] - a[1])
      .map(([category, total]) => ({
        category,
        total: Number(total.toFixed(2)),
        percentage: total_expenses > 0 ? Number(((total / total_expenses) * 100).toFixed(1)) : 0,
      }));
  }

  return {
    ...raw,
    hotel_revenue,
    restaurant_revenue,
    room_service_revenue,
    total_revenue,
    total_expenses,
    estimated_net_profit,
    estimated_investment,
    investment_label,
    profit_margin_pct,
    investment_recovery_pct,
    net_vs_investment,
    commission_saved,
    total_rooms_inventory: Number(raw?.total_rooms_inventory ?? 60),
    occupied_rooms: Number(raw?.occupied_rooms ?? 0),
    occupancy_rate: Number(raw?.occupancy_rate ?? 0),
    total_ai_requests: Number(raw?.total_ai_requests ?? 0),
    average_rating: Number(raw?.average_rating ?? 5.0),
    total_reviews: Number(raw?.total_reviews ?? feedbacks.length),
    expense_breakdown,
    expenses,
    feedbacks,
    recent_bookings,
    recent_orders,
    recent_room_service,
    recent_callbacks,
  };
};

export default function OwnerManagerDashboardPage() {
  // Authentication State (Strictly Owner & Manager Only)
  const [token, setToken] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState<{
    name: string;
    email: string;
    role: string;
    business: string;
  } | null>(null);

  const [email, setEmail] = useState("owner@royalhaven.com");
  const [password, setPassword] = useState("Royal@2026");
  const [loginError, setLoginError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard Data State
  const [data, setData] = useState<any>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "overview" | "pnl" | "bookings" | "dining" | "reviews"
  >("overview");
  const [statusMsg, setStatusMsg] = useState("");

  // Expense Form State
  const [expCategory, setExpCategory] = useState("Staff Salary");
  const [customCategoryName, setCustomCategoryName] = useState("");
  const [expTitle, setExpTitle] = useState("");
  const [expAmount, setExpAmount] = useState("");
  const [expNotes, setExpNotes] = useState("");
  const [savingExpense, setSavingExpense] = useState(false);

  // Investment Benchmark Form State
  const [investmentInput, setInvestmentInput] = useState("150000");
  const [investmentLabelInput, setInvestmentLabelInput] = useState(
    "Monthly Operating Investment"
  );
  const [savingInvestment, setSavingInvestment] = useState(false);

  // Guest Review Form State
  const [fbName, setFbName] = useState("");
  const [fbModule, setFbModule] = useState("hotel");
  const [fbRating, setFbRating] = useState(5);
  const [fbComment, setFbComment] = useState("");

  const formatINR = (val: number) =>
    `₹${Number(val || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

  const fetchOverview = async (authToken: string) => {
    setLoadingData(true);
    try {
      const res = await fetch(`${getApiBase()}/api/dashboard/overview`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const rawResult = await res.json();
        const result = normalizeOverviewData(rawResult);
        setData(result);
        setInvestmentInput(String(result.estimated_investment));
        setInvestmentLabelInput(result.investment_label);
      } else if (res.status === 401 || res.status === 403) {
        handleLogout();
      }
    } catch (err) {
      setStatusMsg("Unable to refresh dashboard right now. Please try again.");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    const savedToken = sessionStorage.getItem("hospitality_os_token");
    const savedUser = sessionStorage.getItem("hospitality_os_user");
    if (savedToken && savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed.role === "owner" || parsed.role === "manager") {
          setToken(savedToken);
          setUserInfo(parsed);
          fetchOverview(savedToken);
        } else {
          handleLogout();
        }
      } catch {
        handleLogout();
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setAuthLoading(true);
    try {
      const res = await fetch(`${getApiBase()}/api/dashboard/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = await res.json();
      if (!res.ok) {
        setLoginError(result.detail || "Invalid email or password.");
      } else {
        const info = {
          name: result.user_name,
          email: result.user_email,
          role: result.role,
          business: result.business_name,
        };
        sessionStorage.setItem("hospitality_os_token", result.access_token);
        sessionStorage.setItem("hospitality_os_user", JSON.stringify(info));
        setToken(result.access_token);
        setUserInfo(info);
        fetchOverview(result.access_token);
      }
    } catch (err) {
      setLoginError("Unable to reach server right now. Please try again in a moment.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("hospitality_os_token");
    sessionStorage.removeItem("hospitality_os_user");
    setToken(null);
    setUserInfo(null);
    setData(null);
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !expTitle.trim() || !expAmount) return;
    setSavingExpense(true);
    const finalCategory =
      expCategory === "Other (Custom Expense)" && customCategoryName.trim()
        ? customCategoryName.trim()
        : expCategory === "Other (Custom Expense)"
        ? "Other Expense"
        : expCategory;

    try {
      const res = await fetch(`${getApiBase()}/api/dashboard/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category: finalCategory,
          title: expTitle.trim(),
          amount: Number(expAmount),
          notes: expNotes.trim() || null,
        }),
      });
      if (res.ok) {
        setExpTitle("");
        setExpAmount("");
        setExpNotes("");
        setCustomCategoryName("");
        setStatusMsg("Expense added and Net Profit recalculated.");
        fetchOverview(token);
      }
    } finally {
      setSavingExpense(false);
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    if (!token) return;
    const res = await fetch(`${getApiBase()}/api/dashboard/expenses/${expenseId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setStatusMsg("Expense entry removed and Profit & Loss updated.");
      fetchOverview(token);
    } else {
      setStatusMsg("Could not delete expense. Please ensure the updated backend is running.");
    }
  };

  const handleSaveInvestment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingInvestment(true);
    try {
      const res = await fetch(`${getApiBase()}/api/dashboard/investment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          estimated_investment: Number(investmentInput || 0),
          investment_label:
            investmentLabelInput.trim() || "Monthly Operating Investment",
        }),
      });
      if (res.ok) {
        setStatusMsg("Estimated Investment saved and Profit comparison updated.");
        fetchOverview(token);
      } else {
        setStatusMsg("Could not save investment. Please ensure the updated backend is running.");
      }
    } finally {
      setSavingInvestment(false);
    }
  };

  const handleAddFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbName.trim() || !fbComment.trim()) return;
    const res = await fetch(`${getApiBase()}/api/dashboard/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        module: fbModule,
        guest_name: fbName.trim(),
        rating: Number(fbRating),
        comment: fbComment.trim(),
      }),
    });
    if (res.ok) {
      setFbName("");
      setFbComment("");
      setStatusMsg("Guest review saved.");
      if (token) fetchOverview(token);
    }
  };

  const downloadCSV = async (reportType: string) => {
    if (!token) return;
    try {
      const res = await fetch(`${getApiBase()}/api/dashboard/export-csv/${reportType}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `royal_haven_${reportType}.csv`;
      a.click();
    } catch {}
  };

  // =========================================================================
  // VIEW 1: OWNER & GENERAL MANAGER PASSWORD-PROTECTED PORTAL
  // =========================================================================
  if (!token || !userInfo) {
    return (
      <div className="min-h-screen bg-fixed bg-gradient-to-br from-navy via-royal/80 to-navy flex items-center justify-center px-4 py-10 pb-36 overflow-x-hidden">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-champagne/70">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-navy to-royal text-champagne rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Lock size={28} />
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-success bg-success/10 px-3 py-1 rounded-full">
              <ShieldCheck size={13} /> Owner & Manager Access Only
            </span>
            <h1 className="text-2xl font-extrabold text-navy mt-3">
              Business Profit & Operations Portal
            </h1>
            <p className="text-xs text-charcoal/65 mt-1">
              Private password-protected portal for Property Owners and General Managers
            </p>
          </div>

          {loginError && (
            <div className="bg-red-500/10 border border-red-500 text-red-700 px-4 py-2.5 rounded-xl text-xs font-semibold mb-4">
              {loginError}
            </div>
          )}

          {/* Account Switcher (Owner & General Manager ONLY) */}
          <div className="mb-5">
            <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1.5">
              Select Account
            </label>
            <div className="grid grid-cols-2 gap-2">
              {EXECUTIVE_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword("Royal@2026");
                  }}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    email === acc.email
                      ? "bg-navy text-white border-navy shadow-md"
                      : "bg-ivory text-navy border-gray-200 hover:border-champagne"
                  }`}
                >
                  <div className="text-xs font-extrabold">
                    {acc.role === "owner" ? "Property Owner" : "General Manager"}
                  </div>
                  <div
                    className={`text-[10px] mt-0.5 truncate ${
                      email === acc.email ? "text-champagne" : "text-charcoal/60"
                    }`}
                  >
                    {acc.email}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-charcoal/70 uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-navy font-semibold bg-ivory/60 focus:outline-none focus:border-royal"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-charcoal/70 uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 border border-gray-300 rounded-xl text-sm text-navy font-semibold bg-ivory/60 focus:outline-none focus:border-royal"
                required
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-navy hover:bg-royal text-champagne hover:text-white font-extrabold py-3.5 rounded-xl transition shadow-lg text-sm cursor-pointer"
            >
              {authLoading ? "Signing In..." : "Open Owner Dashboard →"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <Link href="/" className="text-xs text-royal font-bold hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: EXECUTIVE OWNER & MANAGER COMMAND DASHBOARD
  // =========================================================================
  const isProfitable = (data?.estimated_net_profit ?? 0) >= 0;
  const recoveryPct = Math.min(100, Math.max(0, data?.investment_recovery_pct ?? 0));
  const roiPct =
    data && data.estimated_investment > 0
      ? Number(((data.estimated_net_profit / data.estimated_investment) * 100).toFixed(1))
      : 0;

  return (
    <div className="min-h-screen bg-fixed bg-gradient-to-br from-navy via-royal/80 to-navy text-charcoal px-3 sm:px-4 pt-6 sm:pt-8 pb-36 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full">
        {/* Top Command Header */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-5 sm:p-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center text-champagne text-xs sm:text-sm font-semibold hover:underline mb-2"
            >
              <ArrowLeft size={15} className="mr-1" /> Back to Hospitality OS
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                {userInfo.business}{" "}
                <span className="text-champagne">Owner Suite</span>
              </h1>
              <span className="bg-champagne text-navy text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
                {userInfo.role === "owner" ? "Property Owner" : "General Manager"}
              </span>
            </div>
            <p className="text-xs text-ivory/80 mt-1 truncate">
              Signed in as <strong>{userInfo.name}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              onClick={() => token && fetchOverview(token)}
              className="bg-white/15 hover:bg-white/25 text-white px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-white/20 cursor-pointer"
            >
              <RefreshCw size={14} className={loadingData ? "animate-spin" : ""} /> Refresh
            </button>
            <button
              onClick={() => downloadCSV("expenses")}
              className="bg-champagne hover:bg-white text-navy px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Download size={14} /> Export P&L CSV
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500/20 hover:bg-red-600 text-white px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border border-red-400/40 cursor-pointer"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="bg-success/25 border border-success text-white px-4 py-3 rounded-2xl mb-6 text-xs font-bold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-champagne shrink-0" />
              {statusMsg}
            </span>
            <button
              onClick={() => setStatusMsg("")}
              className="underline text-champagne shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {[
            { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
            { id: "pnl", label: "Profit & Loss Calculator", icon: Calculator },
            { id: "bookings", label: "Rooms & Waitlist", icon: Building2 },
            { id: "dining", label: "Dining Orders", icon: Utensils },
            { id: "reviews", label: "Guest Reviews", icon: Star },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs font-extrabold transition shrink-0 flex items-center gap-2 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-champagne text-navy shadow-lg"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
              >
                <Icon size={15} /> {tab.label}
              </button>
            );
          })}
        </div>

        {!data ? (
          <div className="bg-white/95 rounded-3xl p-10 text-center font-bold text-navy">
            Loading live business figures...
          </div>
        ) : (
          <>
            {/* =================================================================
                TAB 1: EXECUTIVE OVERVIEW
               ================================================================= */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Primary 4 KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border-b-4 border-royal">
                    <div className="flex items-center justify-between text-[11px] font-bold text-charcoal/60 uppercase">
                      <span>Total Business Revenue</span>
                      <TrendingUp className="text-royal" size={18} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                      {formatINR(data.total_revenue)}
                    </p>
                    <p className="text-[11px] text-charcoal/65 mt-1.5">
                      Rooms: {formatINR(data.hotel_revenue)} • Dining: {formatINR(data.restaurant_revenue)}
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border-b-4 border-amber-500">
                    <div className="flex items-center justify-between text-[11px] font-bold text-charcoal/60 uppercase">
                      <span>Total Expenses</span>
                      <TrendingDown className="text-amber-600" size={18} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                      {formatINR(data.total_expenses)}
                    </p>
                    <p className="text-[11px] text-charcoal/65 mt-1.5">
                      Salary, Electricity, Water, Kitchen & Custom
                    </p>
                  </div>

                  <div
                    className={`bg-white rounded-3xl p-5 sm:p-6 shadow-xl border-b-4 ${
                      isProfitable ? "border-success" : "border-red-500"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-charcoal/60 uppercase">
                      <span>{isProfitable ? "Net Profit" : "Net Loss"}</span>
                      <Wallet
                        className={isProfitable ? "text-success" : "text-red-600"}
                        size={18}
                      />
                    </div>
                    <p
                      className={`text-2xl sm:text-3xl font-extrabold mt-2 ${
                        isProfitable ? "text-success" : "text-red-600"
                      }`}
                    >
                      {formatINR(data.estimated_net_profit)}
                    </p>
                    <p className="text-[11px] text-charcoal/65 mt-1.5">
                      Profit Margin: <strong>{data.profit_margin_pct}%</strong>
                    </p>
                  </div>

                  <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border-b-4 border-champagne">
                    <div className="flex items-center justify-between text-[11px] font-bold text-charcoal/60 uppercase">
                      <span>Live Room Occupancy</span>
                      <Building2 className="text-champagne" size={18} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold text-navy mt-2">
                      {data.occupied_rooms}/{data.total_rooms_inventory}{" "}
                      <span className="text-base text-royal">({data.occupancy_rate}%)</span>
                    </p>
                    <div className="w-full h-2 bg-ivory rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-royal to-champagne rounded-full transition-all"
                        style={{ width: `${Math.min(100, data.occupancy_rate)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Owner Value Highlights: Investment Progress + Direct Commission Saved + 60-Room AI Capacity */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {/* Investment Comparison Card */}
                  <div className="bg-white rounded-3xl p-6 shadow-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-navy flex items-center gap-2">
                        <PiggyBank className="text-royal" size={19} /> Investment vs Revenue
                      </h3>
                      <button
                        onClick={() => setActiveTab("pnl")}
                        className="text-[11px] font-bold text-royal hover:underline cursor-pointer"
                      >
                        Edit →
                      </button>
                    </div>
                    <div className="bg-ivory rounded-2xl p-4 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-charcoal/70">{data.investment_label}:</span>
                        <strong className="text-navy">
                          {formatINR(data.estimated_investment)}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal/70">Revenue Generated:</span>
                        <strong className="text-royal">{formatINR(data.total_revenue)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal/70">Net Profit vs Investment:</span>
                        <strong className={isProfitable ? "text-success" : "text-red-600"}>
                          {roiPct}% ROI
                        </strong>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-charcoal/70 mb-1">
                        <span>Investment Recovery</span>
                        <span className="text-navy">{data.investment_recovery_pct}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-success rounded-full transition-all"
                          style={{ width: `${recoveryPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Direct Commission Saved + AI High-Volume Capacity */}
                  <div className="bg-gradient-to-br from-navy to-charcoal text-white rounded-3xl p-6 shadow-xl border border-champagne/40 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold flex items-center gap-2">
                        <Sparkles className="text-champagne" size={18} /> Direct Savings & AI Desk
                      </h3>
                      <span className="text-[10px] bg-success/30 text-champagne px-2.5 py-0.5 rounded-full font-bold">
                        24/7 Active
                      </span>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      <span className="text-[11px] text-ivory/75 block">
                        Estimated OTA Commission Saved (20% on Direct Bookings)
                      </span>
                      <span className="text-2xl font-extrabold text-champagne mt-1 block">
                        {formatINR(data.commission_saved)}
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs text-ivory/85">
                      <div className="flex justify-between">
                        <span>Guest Inquiries Handled by AI:</span>
                        <strong className="text-white">{data.total_ai_requests}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Full-House Auto Waitlist Protection:</span>
                        <strong className="text-champagne">Enabled ({data.total_rooms_inventory} Rooms)</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Verified Guest Rating:</span>
                        <strong className="text-amber-400">
                          {data.average_rating} ★ ({data.total_reviews} Reviews)
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Visual Expense Breakdown + Exports */}
                  <div className="bg-white rounded-3xl p-6 shadow-xl space-y-4">
                    <h3 className="text-base font-extrabold text-navy flex items-center gap-2">
                      <Calculator className="text-amber-600" size={18} /> Expense Distribution
                    </h3>
                    {(data.expense_breakdown || []).length === 0 ? (
                      <p className="text-xs text-charcoal/60">No expenses recorded yet.</p>
                    ) : (
                      <div className="space-y-2.5">
                        {(data.expense_breakdown || []).slice(0, 5).map((item: any) => (
                          <div key={item.category} className="space-y-1">
                            <div className="flex justify-between text-[11px] font-bold">
                              <span className="text-navy truncate pr-2">{item.category}</span>
                              <span className="text-charcoal/75 shrink-0">
                                {formatINR(item.total)} ({item.percentage}%)
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-ivory rounded-full overflow-hidden">
                              <div
                                className="h-full bg-royal rounded-full"
                                style={{ width: `${Math.min(100, item.percentage)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
                      {[
                        { id: "bookings", label: "Bookings CSV" },
                        { id: "orders", label: "Dining CSV" },
                        { id: "expenses", label: "Expenses CSV" },
                        { id: "payments", label: "Payments CSV" },
                      ].map((rep) => (
                        <button
                          key={rep.id}
                          onClick={() => downloadCSV(rep.id)}
                          className="px-3 py-2 rounded-xl bg-ivory hover:bg-navy text-navy hover:text-champagne font-bold text-[11px] transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download size={12} /> {rep.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================================
                TAB 2: DEDICATED PROFIT & LOSS + INVESTMENT CALCULATOR
               ================================================================= */}
            {activeTab === "pnl" && (
              <div className="space-y-6">
                {/* Top Summary Comparison Banner */}
                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border-2 border-champagne/60">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-royal bg-royal/10 px-3 py-1 rounded-full">
                        Live Financial Calculator
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-navy mt-2">
                        Profit, Loss & Investment Comparison
                      </h2>
                      <p className="text-xs text-charcoal/65 mt-0.5">
                        Add Staff Salary, Electricity Bill, Water Bill, or any custom expense and compare instantly with your Estimated Investment.
                      </p>
                    </div>
                    <div
                      className={`px-5 py-3 rounded-2xl text-left sm:text-right shrink-0 ${
                        isProfitable
                          ? "bg-success/10 border border-success/30 text-success"
                          : "bg-red-500/10 border border-red-300 text-red-600"
                      }`}
                    >
                      <span className="text-[10px] font-extrabold uppercase block">
                        Current Net Position
                      </span>
                      <span className="text-2xl font-extrabold">
                        {isProfitable ? "+" : ""}
                        {formatINR(data.estimated_net_profit)}
                      </span>
                    </div>
                  </div>

                  {/* 4-Column Comparison Strip */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
                    <div className="p-4 rounded-2xl bg-ivory border border-gray-200">
                      <span className="text-[11px] font-bold text-charcoal/60 uppercase block">
                        Total Revenue
                      </span>
                      <span className="text-lg sm:text-xl font-extrabold text-royal mt-1 block">
                        {formatINR(data.total_revenue)}
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-ivory border border-gray-200">
                      <span className="text-[11px] font-bold text-charcoal/60 uppercase block">
                        Total Expenses
                      </span>
                      <span className="text-lg sm:text-xl font-extrabold text-amber-700 mt-1 block">
                        {formatINR(data.total_expenses)}
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-ivory border border-gray-200">
                      <span className="text-[11px] font-bold text-charcoal/60 uppercase block">
                        Estimated Investment
                      </span>
                      <span className="text-lg sm:text-xl font-extrabold text-navy mt-1 block">
                        {formatINR(data.estimated_investment)}
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-navy text-white">
                      <span className="text-[11px] font-bold text-champagne uppercase block">
                        {data.net_vs_investment >= 0
                          ? "Surplus Above Investment"
                          : "Remaining to Recover"}
                      </span>
                      <span className="text-lg sm:text-xl font-extrabold text-white mt-1 block">
                        {formatINR(Math.abs(data.net_vs_investment))}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Left Forms Column */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Add Expense Form */}
                    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                      <h3 className="text-base sm:text-lg font-extrabold text-navy mb-4 flex items-center gap-2">
                        <Plus size={18} className="text-royal" /> Add Property Expense
                      </h3>
                      <form onSubmit={handleAddExpense} className="space-y-3.5 text-xs">
                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Expense Type
                          </label>
                          <select
                            value={expCategory}
                            onChange={(e) => setExpCategory(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl bg-ivory font-bold text-navy"
                          >
                            {EXPENSE_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        {expCategory === "Other (Custom Expense)" && (
                          <div>
                            <label className="font-bold text-charcoal/70 uppercase block mb-1">
                              Custom Category Name
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Generator Diesel, Decoration, Wi-Fi"
                              value={customCategoryName}
                              onChange={(e) => setCustomCategoryName(e.target.value)}
                              className="w-full px-3.5 py-2.5 border border-champagne rounded-xl bg-ivory/60 text-navy font-semibold"
                              required
                            />
                          </div>
                        )}

                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Expense Name / Description
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Reception & Housekeeping Staff Salary"
                            value={expTitle}
                            onChange={(e) => setExpTitle(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-navy font-semibold"
                            required
                          />
                        </div>

                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Amount (₹)
                          </label>
                          <input
                            type="number"
                            min={1}
                            placeholder="e.g. 12000"
                            value={expAmount}
                            onChange={(e) => setExpAmount(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-navy font-extrabold"
                            required
                          />
                        </div>

                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Notes (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Paid via UPI / Cash"
                            value={expNotes}
                            onChange={(e) => setExpNotes(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-navy"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={savingExpense}
                          className="w-full bg-navy hover:bg-royal text-champagne hover:text-white font-extrabold py-3 rounded-xl transition shadow-md cursor-pointer"
                        >
                          {savingExpense ? "Saving..." : "Add Expense & Recalculate Profit"}
                        </button>
                      </form>
                    </div>

                    {/* Estimated Investment Editor */}
                    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border-2 border-royal/20">
                      <h3 className="text-base sm:text-lg font-extrabold text-navy mb-3 flex items-center gap-2">
                        <PiggyBank size={18} className="text-royal" /> Set Estimated Investment
                      </h3>
                      <p className="text-xs text-charcoal/65 mb-4">
                        Enter your monthly operating budget or setup investment to track break-even and net return.
                      </p>
                      <form onSubmit={handleSaveInvestment} className="space-y-3 text-xs">
                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Investment Label
                          </label>
                          <input
                            type="text"
                            value={investmentLabelInput}
                            onChange={(e) => setInvestmentLabelInput(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-navy font-semibold"
                            required
                          />
                        </div>
                        <div>
                          <label className="font-bold text-charcoal/70 uppercase block mb-1">
                            Estimated Investment Amount (₹)
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={investmentInput}
                            onChange={(e) => setInvestmentInput(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-navy font-extrabold"
                            required
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={savingInvestment}
                          className="w-full bg-royal hover:bg-navy text-white font-extrabold py-3 rounded-xl transition cursor-pointer"
                        >
                          {savingInvestment ? "Updating..." : "Save Investment & Compare"}
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Right Column: Full Expense Ledger & Final P&L Sheet */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <h3 className="text-base sm:text-lg font-extrabold text-navy">
                          Recorded Expenses ({data.expenses.length})
                        </h3>
                        <span className="text-sm font-extrabold text-red-600 bg-red-50 px-3 py-1 rounded-full">
                          Total: {formatINR(data.total_expenses)}
                        </span>
                      </div>

                      {data.expenses.length === 0 ? (
                        <p className="text-xs text-charcoal/60 py-8 text-center bg-ivory rounded-2xl">
                          No expenses added yet. Use the form to record Staff Salary, Electricity, Water, or Custom expenses.
                        </p>
                      ) : (
                        <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                          {data.expenses.map((e: any) => (
                            <div
                              key={e.id}
                              className="p-3.5 sm:p-4 bg-ivory rounded-2xl border border-gray-200 flex items-center justify-between gap-3 text-xs"
                            >
                              <div className="min-w-0">
                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-navy text-champagne font-bold text-[10px] uppercase">
                                  {e.category}
                                </span>
                                <p className="font-extrabold text-navy text-sm mt-1 break-words">
                                  {e.title}
                                </p>
                                <span className="text-charcoal/60 text-[11px]">
                                  {e.expense_date}
                                  {e.notes ? ` • ${e.notes}` : ""}
                                </span>
                              </div>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <span className="text-sm sm:text-base font-extrabold text-red-600">
                                  -{formatINR(e.amount)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteExpense(e.id)}
                                  className="p-2 rounded-xl bg-white hover:bg-red-50 text-red-500 border border-gray-200 transition cursor-pointer"
                                  title="Delete Expense"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Final Automated Profit & Loss Statement */}
                    <div className="bg-gradient-to-br from-navy via-charcoal to-navy text-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-champagne/50 space-y-3 text-xs sm:text-sm">
                      <h3 className="text-base sm:text-lg font-extrabold text-champagne pb-2 border-b border-white/15">
                        Final Profit & Loss Summary
                      </h3>
                      <div className="flex justify-between">
                        <span className="text-ivory/80">Hotel Room Revenue</span>
                        <span className="font-bold">{formatINR(data.hotel_revenue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ivory/80">Restaurant & Dining Revenue</span>
                        <span className="font-bold">{formatINR(data.restaurant_revenue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ivory/80">Room Service Revenue</span>
                        <span className="font-bold">{formatINR(data.room_service_revenue)}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/15 font-extrabold text-base">
                        <span>Total Revenue</span>
                        <span className="text-champagne">{formatINR(data.total_revenue)}</span>
                      </div>
                      <div className="flex justify-between text-red-300 font-bold">
                        <span>Less: Total Operating Expenses</span>
                        <span>-{formatINR(data.total_expenses)}</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-champagne/40 text-lg font-extrabold">
                        <span>{isProfitable ? "Net Profit" : "Net Loss"}</span>
                        <span className={isProfitable ? "text-emerald-400" : "text-red-400"}>
                          {formatINR(data.estimated_net_profit)}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-ivory/75 pt-1">
                        <span>Compared to {data.investment_label} ({formatINR(data.estimated_investment)})</span>
                        <span className="font-bold text-champagne">
                          {data.investment_recovery_pct}% Recovered
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================================
                TAB 3: HOTEL ROOM BOOKINGS, ROOM SERVICE & WAITLIST CALLBACKS
               ================================================================= */}
            {activeTab === "bookings" && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                  <h3 className="text-lg font-extrabold text-navy mb-4">
                    Recent Room Bookings ({data.recent_bookings.length})
                  </h3>
                  <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                    {data.recent_bookings.length === 0 ? (
                      <p className="text-xs text-charcoal/60 text-center py-6 bg-ivory rounded-2xl">
                        No room bookings recorded yet.
                      </p>
                    ) : (
                      data.recent_bookings.map((b: any) => (
                        <div
                          key={b.id}
                          className="p-3.5 bg-ivory rounded-2xl border border-gray-200 text-xs flex justify-between items-center gap-3"
                        >
                          <div className="min-w-0">
                            <span className="font-extrabold text-navy block truncate">
                              {b.reference} — {b.guest_name}
                            </span>
                            <p className="text-charcoal/70 mt-0.5">
                              {b.check_in} to {b.check_out} • {b.rooms} Room(s)
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-extrabold text-royal block">
                              {formatINR(b.amount)}
                            </span>
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-success/15 text-success">
                              {b.payment_status}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                    <h3 className="text-lg font-extrabold text-navy mb-3">
                      Room Service & Housekeeping ({data.recent_room_service.length})
                    </h3>
                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                      {data.recent_room_service.map((r: any) => (
                        <div
                          key={r.id}
                          className="p-3 bg-ivory rounded-xl text-xs flex justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <strong className="text-navy">
                              Room {r.room_number} ({r.reference})
                            </strong>
                            <p className="text-charcoal/75 break-words">{r.items}</p>
                          </div>
                          <span className="font-bold text-royal shrink-0">{r.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                    <h3 className="text-lg font-extrabold text-navy mb-3 flex items-center gap-2">
                      <PhoneCall size={18} className="text-success" /> Priority Waitlist & Manager Callbacks ({data.recent_callbacks.length})
                    </h3>
                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                      {data.recent_callbacks.map((c: any) => (
                        <div
                          key={c.id}
                          className="p-3 bg-ivory rounded-xl text-xs flex justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <strong className="text-navy">
                              {c.guest_name} ({c.guest_phone})
                            </strong>
                            <p className="text-charcoal/70 break-words">
                              {c.preferred_time} — {c.reason}
                            </p>
                          </div>
                          <span className="font-bold text-success shrink-0">{c.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================================
                TAB 4: DINING ORDERS & RUNNING BILLS
               ================================================================= */}
            {activeTab === "dining" && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl">
                <h3 className="text-lg font-extrabold text-navy mb-4">
                  Live Restaurant Table Orders ({data.recent_orders.length})
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {data.recent_orders.map((o: any) => (
                    <div
                      key={o.id}
                      className="p-4 bg-ivory rounded-2xl border border-gray-200 text-xs space-y-1.5"
                    >
                      <div className="flex justify-between font-extrabold text-navy text-sm gap-2">
                        <span className="truncate">
                          Table #{o.table_number} — {o.customer_name}
                        </span>
                        <span className="text-royal shrink-0">{formatINR(o.amount)}</span>
                      </div>
                      <p className="text-charcoal/80 font-medium break-words">{o.items}</p>
                      <div className="flex justify-between items-center pt-1">
                        <span className="font-bold text-charcoal/60">
                          {o.reference} • Kitchen: {o.kitchen_status}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold ${
                            o.payment_status === "Paid"
                              ? "bg-success/15 text-success"
                              : "bg-amber-500/20 text-amber-900"
                          }`}
                        >
                          {o.payment_status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* =================================================================
                TAB 5: GUEST REVIEWS & RATINGS
               ================================================================= */}
            {activeTab === "reviews" && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-navy flex items-center gap-2">
                      <Star className="text-amber-500 fill-amber-500" size={19} /> Guest Reviews
                    </h3>
                    <span className="text-sm font-extrabold text-navy bg-amber-500/20 px-3 py-1 rounded-full">
                      {data.average_rating} ★ Avg
                    </span>
                  </div>
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                    {data.feedbacks.map((f: any) => (
                      <div
                        key={f.id}
                        className="p-4 bg-ivory rounded-2xl border border-gray-200 text-xs space-y-1"
                      >
                        <div className="flex justify-between font-bold text-navy">
                          <span>
                            {f.guest_name} ({f.module.toUpperCase()})
                          </span>
                          <span className="text-amber-600">{"★".repeat(f.rating)}</span>
                        </div>
                        <p className="text-charcoal/80 leading-relaxed">{f.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl self-start">
                  <h3 className="text-lg font-extrabold text-navy mb-4">
                    Add Guest Feedback
                  </h3>
                  <form onSubmit={handleAddFeedback} className="space-y-3.5 text-xs">
                    <input
                      type="text"
                      placeholder="Guest Name"
                      value={fbName}
                      onChange={(e) => setFbName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl"
                      required
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={fbModule}
                        onChange={(e) => setFbModule(e.target.value)}
                        className="px-3 py-2.5 border border-gray-300 rounded-xl bg-ivory font-semibold"
                      >
                        <option value="hotel">Hotel Stay</option>
                        <option value="restaurant">Restaurant</option>
                      </select>
                      <select
                        value={fbRating}
                        onChange={(e) => setFbRating(Number(e.target.value))}
                        className="px-3 py-2.5 border border-gray-300 rounded-xl bg-ivory font-bold"
                      >
                        <option value={5}>5 ★ Excellent</option>
                        <option value={4}>4 ★ Very Good</option>
                        <option value={3}>3 ★ Good</option>
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Write guest feedback..."
                      value={fbComment}
                      onChange={(e) => setFbComment(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full bg-royal hover:bg-navy text-white font-bold py-3 rounded-xl transition cursor-pointer"
                    >
                      Save Guest Review
                    </button>
                  </form>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
