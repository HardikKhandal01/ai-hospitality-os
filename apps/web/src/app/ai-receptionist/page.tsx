"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  ShieldCheck,
  Sparkles,
  Send,
  Mic,
  MicOff,
  Paperclip,
  Volume2,
  Building2,
  Utensils,
  CheckCircle2,
  ArrowLeft,
  Clock,
  PhoneCall,
  Calendar,
} from "lucide-react";
import Link from "next/link";

interface ChatMsg {
  id: string;
  sender: "user" | "ai";
  content: string;
  attachmentName?: string;
  attachmentPreview?: string;
  attachmentType?: string;
  spoken?: boolean;
}

const HOTEL_QUICK_PLUGINS = [
  {
    label: "🛏️ Book 1 Double Room Today",
    prompt: "Mujhe aaj ke liye 1 Double Comfort Room book karna hai. Kya available hai?",
  },
  {
    label: "🧹 Room 204 Water & Towels",
    prompt: "Room 204 mein 2 mineral water bottles aur fresh towels bhej dijiye.",
  },
  {
    label: "🎉 45-Room Wedding Inquiry",
    prompt: "Mujhe shaadi ke liye 45 rooms aur Banquet Hall chahiye. Package details bataiye.",
  },
  {
    label: "📍 Nearby Jaipur Attractions",
    prompt: "Royal Haven Jaipur ke aas-paas ghumne ke liye best tourist places kaunsi hain?",
  },
  {
    label: "📞 Morning Manager Callback",
    prompt: "Mujhe kal subah 10 AM ke liye hotel manager ke sath call schedule karni hai.",
  },
];

const RESTAURANT_QUICK_PLUGINS = [
  {
    label: "🍽️ Half / Full Menu & Prices",
    prompt: "Restaurant mein Half aur Full plate wale best dishes kaunse hain? Prices ke sath batao.",
  },
  {
    label: "🥜 Peanut Allergy Safe Dishes",
    prompt: "Mujhe peanuts aur nuts se allergy hai. Main safely kya-kya order kar sakta hu?",
  },
  {
    label: "⚡ Order for Table #12",
    prompt: "Table 12 ke liye Hardik ke naam se 1 Full Royal Paneer Tikka Angara aur 2 Garlic Butter Naan order kar do.",
  },
  {
    label: "🌶️ Signature Laal Maas Info",
    prompt: "Rajasthani Laal Maas ki Half aur Full plate price aur ingredients batao.",
  },
];

const HOSPITALITY_HIGHLIGHTS = [
  {
    icon: Clock,
    title: "Handles 100+ Guests Simultaneously",
    desc: "Unlike a single reception phone line that goes busy during rush hours, AI Receptionist answers every guest inquiry simultaneously with zero waiting time, day or night.",
  },
  {
    icon: Building2,
    title: "Smart 60-Room Full-House Protection",
    desc: "Checks live room availability before confirming any booking. If all 60 rooms are sold out, it prevents double bookings, suggests the next available dates, and saves the guest on a Priority Manager Waitlist.",
  },
  {
    icon: PhoneCall,
    title: "Voice, Chat & Photo Support",
    desc: "Guests can type in English, Hindi, or Hinglish, speak using the microphone for instant spoken replies, or share photos for quick room maintenance assistance.",
  },
  {
    icon: Calendar,
    title: "Instant WhatsApp & Calendar Sync",
    desc: "Every confirmed room booking, wedding block, and morning callback automatically generates WhatsApp alerts for the guest and hotel owner along with a 1-click Google Calendar entry.",
  },
  {
    icon: ShieldCheck,
    title: "Private & Protected Guest Data",
    desc: "Your hotel's revenue, profit reports, and guest details stay strictly private inside the password-protected Owner & Manager Portal.",
  },
  {
    icon: CheckCircle2,
    title: "Direct Zero-Commission Bookings",
    desc: "Convert late-night inquiries and wedding bookings directly on your own website so you keep 100% of your room revenue instead of paying 20–25% commission.",
  },
];

export default function AIReceptionistPage() {
  const [activeMainTab, setActiveMainTab] = useState<"concierge" | "highlights">("concierge");
  const [aiMode, setAiMode] = useState<"hotel" | "restaurant">("hotel");

  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "init-1",
      sender: "ai",
      content:
        "Namaste! 🙏 Main **Aaradhya** hu, Royal Haven Hotel ki 24/7 AI Receptionist.\n\nUpar diye gaye switcher se aap **Hotel Desk (Aaradhya)** ya **Dining Desk (Vivaan)** select kar sakte hain. Room booking, wedding banquet, room service, ya voice/photo madad ke liye puchiye!",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [aiTyping, setAiTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [attachment, setAttachment] = useState<{
    name: string;
    type: string;
    data: string;
  } | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, aiTyping]);

  const switchPersona = (newMode: "hotel" | "restaurant") => {
    setAiMode(newMode);
    setConversationId(null);
    if (newMode === "hotel") {
      setMessages([
        {
          id: `switch-${Date.now()}`,
          sender: "ai",
          content:
            "Namaste! 🙏 Main **Aaradhya** hu, Royal Haven Hotel ki 24/7 AI Receptionist. Room Booking, Wedding Banquet (up to 60 Rooms), Room Service, ya Jaipur Guide ke liye puchiye!",
        },
      ]);
    } else {
      setMessages([
        {
          id: `switch-${Date.now()}`,
          sender: "ai",
          content:
            "Khamma Ghani! 🙏 Main **Vivaan** hu, Royal Haven Restaurant ka AI Dining Concierge. Table Ordering, Half/Full Plate Menu, aur Allergy-Safe dishes ke liye puchiye!",
        },
      ]);
    }
  };

  const speakReplyAloud = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#`_~•]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "hi-IN";
    utterance.rate = 1.02;
    window.speechSynthesis.speak(utterance);
  };

  const sendMessageToAI = async (rawText: string, sentViaVoice: boolean = false) => {
    const trimmed = rawText.trim();
    if (!trimmed && !attachment) return;

    const currentAttachment = attachment;
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: "user",
        content: trimmed || `Uploaded ${currentAttachment?.name}`,
        attachmentName: currentAttachment?.name,
        attachmentPreview: currentAttachment?.data,
        attachmentType: currentAttachment?.type,
        spoken: sentViaVoice,
      },
    ]);
    setChatInput("");
    setAttachment(null);
    setAiTyping(true);

    try {
      const res = await fetch("https://ai-hospitality-os.onrender.com/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business_id: "demo-business",
          business_name: "Royal Haven Jaipur",
          mode: aiMode,
          conversation_id: conversationId,
          message: trimmed,
          is_voice: sentViaVoice,
          attachment_name: currentAttachment?.name || null,
          attachment_type: currentAttachment?.type || null,
          attachment_data: currentAttachment?.data || null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        if (data.conversation_id) setConversationId(data.conversation_id);
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: "ai",
            content: data.reply,
            spoken: sentViaVoice,
          },
        ]);

        if (sentViaVoice) {
          speakReplyAloud(data.reply);
        } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          content: "Maaf kijiyega, abhi reception service se connect nahi ho paya. Kripya kuch seconds baad dubara try karein.",
        },
      ]);
    } finally {
      setAiTyping(false);
    }
  };

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input ke liye Chrome ya Edge browser use karein.");
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) sendMessageToAI(transcript, true);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAttachment({
        name: file.name,
        type: file.type || "application/octet-stream",
        data: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  const activePlugins = aiMode === "hotel" ? HOTEL_QUICK_PLUGINS : RESTAURANT_QUICK_PLUGINS;

  return (
    <div className="min-h-screen bg-fixed bg-gradient-to-br from-navy via-royal/80 to-navy text-charcoal px-3 sm:px-4 pt-6 sm:pt-8 pb-36 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-champagne text-sm font-medium hover:underline mb-2"
            >
              <ArrowLeft size={16} className="mr-1" /> Back to Hospitality OS
            </Link>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              24/7 AI <span className="text-champagne">Concierge Desk</span>
            </h1>
            <p className="text-ivory/80 text-xs sm:text-sm mt-1">
              Instant Room Bookings • Voice & Photo Support • Zero Missed Guest Inquiries
            </p>
          </div>

          {/* Clean Section Switcher */}
          <div className="bg-white/10 p-1.5 rounded-2xl inline-flex border border-white/15 self-start">
            <button
              onClick={() => setActiveMainTab("concierge")}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                activeMainTab === "concierge"
                  ? "bg-champagne text-navy shadow-md"
                  : "text-white hover:text-champagne"
              }`}
            >
              Live AI Receptionist
            </button>
            <button
              onClick={() => setActiveMainTab("highlights")}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                activeMainTab === "highlights"
                  ? "bg-champagne text-navy shadow-md"
                  : "text-white hover:text-champagne"
              }`}
            >
              Key Capabilities & Privacy
            </button>
          </div>
        </div>

        {/* TAB 1: LIVE AI RECEPTIONIST */}
        {activeMainTab === "concierge" && (
          <div className="bg-ivory rounded-3xl shadow-2xl border-2 border-champagne/70 overflow-hidden flex flex-col h-[72vh] sm:h-[74vh]">
            <div className="bg-gradient-to-r from-navy via-charcoal to-navy px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-champagne/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-champagne/20 border border-champagne flex items-center justify-center shrink-0">
                  <Bot className="text-champagne" size={22} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-white">
                      {aiMode === "hotel"
                        ? "Aaradhya — Hotel AI Receptionist"
                        : "Vivaan — Restaurant AI Concierge"}
                    </h2>
                    <span className="text-[10px] bg-success/30 text-champagne border border-champagne/40 px-2.5 py-0.5 rounded-full font-bold">
                      ● Online 24/7
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-ivory/75 mt-0.5">
                    Type for text reply • Tap Mic to speak and receive voice + text reply
                  </p>
                </div>
              </div>

              <div className="inline-flex bg-white/10 p-1 rounded-xl border border-white/15 self-start sm:self-auto">
                <button
                  onClick={() => switchPersona("hotel")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    aiMode === "hotel"
                      ? "bg-champagne text-navy"
                      : "text-white hover:text-champagne"
                  }`}
                >
                  <Building2 size={14} /> Hotel (Aaradhya)
                </button>
                <button
                  onClick={() => switchPersona("restaurant")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    aiMode === "restaurant"
                      ? "bg-champagne text-navy"
                      : "text-white hover:text-champagne"
                  }`}
                >
                  <Utensils size={14} /> Dining (Vivaan)
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-gradient-to-b from-ivory to-white">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-navy text-white rounded-br-none"
                        : "bg-white text-charcoal border border-champagne/40 rounded-bl-none"
                    }`}
                  >
                    {msg.attachmentPreview && msg.attachmentType?.startsWith("image/") && (
                      <img
                        src={msg.attachmentPreview}
                        alt={msg.attachmentName}
                        className="w-48 h-36 object-cover rounded-xl mb-2"
                      />
                    )}
                    <div className="whitespace-pre-line break-words">{msg.content}</div>
                    {msg.sender === "ai" && msg.spoken && (
                      <div className="mt-2 flex items-center gap-1 text-[11px] text-royal font-bold">
                        <Volume2 size={13} /> Voice Response Played
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {aiTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-champagne/40 text-navy px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                    <Sparkles size={14} className="text-champagne animate-spin" />
                    {aiMode === "hotel"
                      ? "Aaradhya is checking live room availability..."
                      : "Vivaan is checking the kitchen menu..."}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Action Suggestions */}
            <div className="px-4 py-2.5 bg-ivory border-t border-gray-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {activePlugins.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessageToAI(p.prompt, false)}
                  className="shrink-0 text-xs font-semibold bg-white hover:bg-navy text-navy hover:text-champagne border border-champagne/50 px-3.5 py-1.5 rounded-full transition cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {attachment && (
              <div className="px-4 py-2 bg-champagne/15 border-t border-champagne/40 flex items-center justify-between text-xs text-navy font-semibold">
                <span className="truncate">📎 Attached: {attachment.name}</span>
                <button
                  onClick={() => setAttachment(null)}
                  className="text-red-600 hover:underline ml-3 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessageToAI(chatInput, false);
              }}
              className="p-3 sm:p-4 bg-white border-t border-gray-200 flex items-center gap-2"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,video/*,.pdf"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 sm:p-3 rounded-xl bg-ivory hover:bg-champagne/20 text-navy border border-gray-200 shrink-0 cursor-pointer"
                title="Upload Photo"
              >
                <Paperclip size={18} />
              </button>

              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  isListening
                    ? "Listening... Speak now"
                    : "Ask about rooms, dining, or tap Mic to speak..."
                }
                className="flex-1 min-w-0 px-3.5 py-2.5 sm:py-3 bg-ivory/70 border border-gray-200 rounded-xl text-sm text-charcoal focus:outline-none focus:border-royal"
              />

              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`p-2.5 sm:p-3 rounded-xl border transition shrink-0 cursor-pointer ${
                  isListening
                    ? "bg-red-600 text-white border-red-600 animate-pulse"
                    : "bg-ivory text-royal border-gray-200"
                }`}
                title="Speak with Voice"
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>

              <button
                type="submit"
                disabled={aiTyping}
                className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-navy hover:bg-royal text-champagne hover:text-white font-bold text-sm transition flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Send size={16} /> <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: BUSINESS CAPABILITIES & GUEST PRIVACY */}
        {activeMainTab === "highlights" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-champagne/70">
            <div className="pb-6 border-b border-gray-100">
              <span className="text-xs font-extrabold uppercase tracking-wider text-success bg-success/10 px-3 py-1 rounded-full">
                Built for Busy Hotels & Restaurants
              </span>
              <h2 className="text-2xl font-extrabold text-navy mt-2">
                How AI Concierge Grows Your Bookings & Protects Your Property
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Designed to handle peak-season rushes, full-house waitlists, and late-night guest requests automatically.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
              {HOSPITALITY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-ivory border border-gray-200 space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-navy text-champagne flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-sm font-extrabold text-navy">{item.title}</h3>
                    <p className="text-xs text-charcoal/75 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
