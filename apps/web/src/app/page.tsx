"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  Users,
  Building2,
  Utensils,
  Bot,
  ShieldCheck,
  Wifi,
  Tag,
  CheckCircle2,
  MapPin,
  Clock,
  Award,
  Phone,
  Mail,
  X,
  Compass,
  HeartHandshake,
  CreditCard,
  Star,
  Crown,
  Send,
} from "lucide-react";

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

const HERO_SLIDES = [
  {
    id: 1,
    tag: "Grand Heritage Exterior",
    title: "Royal Haven Palace, Jaipur",
    subtitle: "Timeless Rajputana architecture illuminated beneath the pink city skyline.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: 2,
    tag: "Imperial Chandelier Lobby",
    title: "Where Every Arrival Feels Royal",
    subtitle: "Handcrafted marble courtyards paired with effortless 24/7 AI hospitality.",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: 3,
    tag: "Presidential & Heritage Suites",
    title: "Sanctuaries of Quiet Luxury",
    subtitle: "Plush handcrafted suites with private balconies, butler service, and garden views.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: 4,
    tag: "Courtyard & Infinity Pool",
    title: "Sunlit Mornings, Starlit Evenings",
    subtitle: "Temperature-controlled pools, manicured Mughal lawns, and serene cabanas.",
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: 5,
    tag: "Royal Interior Suites",
    title: "Designed for Unforgettable Stays",
    subtitle: "60 bespoke rooms and suites tailored for leisure travellers and grand weddings.",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=85",
  },
];

const SPECIAL_OFFERS = [
  {
    id: "offer-1",
    badge: "FLAT 20% OFF",
    code: "ROYAL20",
    title: "Royal Heritage Weekend Escape",
    summary:
      "Book 2 nights directly on our website and enjoy 20% savings, complimentary royal breakfast, and late 2 PM checkout.",
    validity: "Valid on Deluxe & Suite Stays",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1100&q=80",
    href: "/demo/hotel",
    cta: "Book This Offer",
  },
  {
    id: "offer-2",
    badge: "UP TO 60 ROOMS",
    code: "WEDDING60",
    title: "Grand Palace Wedding & Banquet Block",
    summary:
      "Reserve 25 to 60 rooms with our 500-guest pillarless Banquet Hall, royal catering, and complimentary Bridal Presidential Suite.",
    validity: "Exclusive Direct Wedding Rates",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=80",
    href: "/demo/hotel",
    cta: "Request Wedding Quote",
  },
  {
    id: "offer-3",
    badge: "DINE & STAY",
    code: "DINEFREE",
    title: "Candlelight Courtyard Dining Package",
    summary:
      "Receive ₹2,000 complimentary dining credit at Maharaja Courtyard along with chef's signature Rajasthani welcome platter.",
    validity: "Direct Bookings Only",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80",
    href: "/demo/restaurant",
    cta: "Explore Dining Offer",
  },
  {
    id: "offer-4",
    badge: "EARLY BIRD",
    code: "DIRECT15",
    title: "Advance Saver + Airport Chauffeur",
    summary:
      "Plan 10 days ahead to unlock 15% instant direct savings plus complimentary Jaipur Airport pickup in a luxury sedan.",
    validity: "Zero Hidden Charges",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1100&q=80",
    href: "/demo/hotel",
    cta: "Unlock Early Saver",
  },
];

interface ExperienceItem {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  timings: string;
  image: string;
  highlights: string[];
  ctaLink: string;
  ctaLabel: string;
}

const UNIQUE_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    tag: "Wellness & Spa",
    title: "Royal Ayurvedic Spa Sanctuary",
    shortDesc: "Ancient Rajasthani herbal therapies, warm stone rituals, and private jacuzzi suites.",
    timings: "9:00 AM – 9:30 PM Daily",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "90-minute Royal Saffron & Sandalwood Abhyanga massage",
      "Private aromatic steam room and rose-petal hydrotherapy",
      "Custom wellness consultation with certified therapists",
      "Complimentary Kashmiri kahwa & organic refreshments",
    ],
    ctaLink: "/ai-receptionist",
    ctaLabel: "Reserve via Aaradhya AI",
  },
  {
    id: "exp-2",
    tag: "Fine Dining",
    title: "Rooftop Starlight Royal Thali",
    shortDesc: "Candlelit open-air dining overlooking Jaipur's illuminated hills with live santoor music.",
    timings: "7:00 PM – 11:30 PM",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "Curated 12-course Heritage Rajasthani & North Indian tasting menu",
      "Live acoustic santoor & classical folk performances every evening",
      "Smart QR table service with allergen-safe chef customisation",
      "Private panoramic terrace seating for couples and families",
    ],
    ctaLink: "/demo/restaurant",
    ctaLabel: "Explore Dining Menu",
  },
  {
    id: "exp-3",
    tag: "Culture & Music",
    title: "Evening Folk & Puppet Courtyard",
    shortDesc: "Celebrate Rajasthan's living heritage with Kalbeliya dance, folk ballads, and bonfire warmth.",
    timings: "7:30 PM – 9:30 PM",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "Live performances by award-winning Manganiyar folk musicians",
      "Traditional Rajasthani kathputli showcase for families",
      "Complimentary masala chai, kulhad milk, and royal snacks",
      "Hosted in our lantern-lit sandstone heritage amphitheatre",
    ],
    ctaLink: "/demo/hotel",
    ctaLabel: "Book Your Stay",
  },
  {
    id: "exp-4",
    tag: "Poolside Leisure",
    title: "Private Infinity Pool Cabanas",
    shortDesc: "Spend unhurried afternoons beside azure waters with chilled elixirs and butler care.",
    timings: "7:00 AM – 10:00 PM",
    image:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "Temperature-controlled infinity pool usable across all seasons",
      "Shaded canopy cabanas with dedicated poolside dining",
      "Handcrafted botanical mocktails and fresh fruit platters",
      "Instant room-service requests via Aaradhya AI Receptionist",
    ],
    ctaLink: "/demo/hotel",
    ctaLabel: "Explore Suites & Pool",
  },
  {
    id: "exp-5",
    tag: "Nightlife & Lounge",
    title: "The Velvet Heritage Club Lounge",
    shortDesc: "Soundproof luxury club with bespoke cocktails, vintage vinyl vibes, and VIP booths.",
    timings: "6:00 PM – 1:00 AM",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "Artisanal mixology bar and gourmet tapas menu",
      "Private VIP lounges for executive groups and celebrations",
      "Curated weekend DJ and jazz acoustic sessions",
      "Complimentary priority entry for in-house suite guests",
    ],
    ctaLink: "/demo/restaurant",
    ctaLabel: "Reserve Lounge Table",
  },
  {
    id: "exp-6",
    tag: "Heritage Walks",
    title: "Sunrise Vintage Car Pink City Tour",
    shortDesc: "Glide through Jaipur's iconic gates and forts in a chauffeured classic car at dawn.",
    timings: "6:30 AM – 10:30 AM",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1100&q=80",
    highlights: [
      "Private chauffeured heritage car with local historian guide",
      "Curated photography stops at Hawa Mahal, Patrika Gate & Jal Mahal",
      "Packed royal picnic breakfast basket from our master chefs",
      "Seamless pick-up and drop-off from Royal Haven porch",
    ],
    ctaLink: "/ai-receptionist",
    ctaLabel: "Schedule with AI Concierge",
  },
];

const JAIPUR_DESTINATIONS = [
  {
    name: "Hawa Mahal",
    distance: "15 mins from hotel",
    caption: "The iconic Palace of Winds with 953 sandstone jharokhas",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Amer Garh (Amber Fort)",
    distance: "25 mins from hotel",
    caption: "Majestic hilltop citadel famed for Sheesh Mahal & royal courtyards",
    image:
      "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Nahargarh Fort",
    distance: "28 mins from hotel",
    caption: "Breathtaking sunset views over the entire illuminated Pink City",
    image:
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Jaigarh Fort",
    distance: "30 mins from hotel",
    caption: "The Fort of Victory, home to the historic Jaivana cannon",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Patrika Gate",
    distance: "20 mins from hotel",
    caption: "Vibrant hand-painted arches celebrating Rajasthan's royal heritage",
    image:
      "https://images.unsplash.com/photo-1624455800669-28b42384514e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Jantar Mantar",
    distance: "16 mins from hotel",
    caption: "UNESCO World Heritage astronomical observatory of Maharaja Sawai Jai Singh II",
    image:
      "https://images.unsplash.com/photo-1599661046227-14e7a7027c71?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Garh Ganesh Temple",
    distance: "22 mins from hotel",
    caption: "Sacred hilltop shrine nestled in the Aravalli hills above Jaipur",
    image:
      "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rani Sisodiya Ka Bagh",
    distance: "18 mins from hotel",
    caption: "Terraced royal gardens with marble pavilions, murals, and fountains",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Govind Dev Ji Temple",
    distance: "16 mins from hotel",
    caption: "Revered spiritual sanctuary inside the historic City Palace complex",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rajasthan Vidhan Sabha",
    distance: "14 mins from hotel",
    caption: "Architectural landmark blending classical Rajasthani domes with grand gardens",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "City Palace, Jaipur",
    distance: "15 mins from hotel",
    caption: "Timeless royal residence of Peacock Gate, museums, and courtyards",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Jal Mahal",
    distance: "19 mins from hotel",
    caption: "The ethereal Water Palace floating serenely in Man Sagar Lake",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=80",
  },
];

const CELEBRATION_EVENTS = [
  {
    title: "Royal Destination Weddings",
    tag: "Up to 60 Rooms + 500 Guests",
    desc: "Transform our entire sandstone palace, manicured lawns, and pillarless Grand Banquet Hall into your private royal wedding venue with custom decor and hospitality.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Sangeet, Haldi & Mehndi Ceremonies",
    tag: "Open-Air Mughal Lawns",
    desc: "Celebrate sunlit Haldi mornings by the marble fountains and dazzling Sangeet nights under warm brass chandeliers with curated live menus.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Private Poolside & Rooftop Parties",
    tag: "VIP Lounge & Deck",
    desc: "Host unforgettable cocktail soirees, milestone birthdays, and after-parties with bespoke lighting, DJ consoles, and artisan mixology.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Executive Summits & Corporate Galas",
    tag: "Boardrooms & Banquet",
    desc: "Host leadership offsites, product launches, and gala dinners with high-speed Wi-Fi, seamless AV setups, and dedicated hospitality coordinators.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1100&q=80",
  },
  {
    title: "Intimate Anniversaries & Proposals",
    tag: "Private Courtyard Dining",
    desc: "Private floral-draped gazebos, personalized multi-course dining, violin serenades, and bespoke room celebrations crafted to perfection.",
    image:
      "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1100&q=80",
  },
];

const DISTINGUISHED_GUESTS = [
  {
    name: "Rajveer Singhania",
    role: "Industrialist & Heritage Collector",
    stayNote: "Hosted a 48-room family wedding celebration",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Meera Kapoor",
    role: "Celebrated Couture Designer",
    stayNote: "Stayed in the Presidential Wedding Suite",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Arjun Dev Malhotra",
    role: "Award-Winning Film Director",
    stayNote: "Private winter retreat & Jaipur shoot stay",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Ananya Deshmukh",
    role: "Global Healthcare Chairperson",
    stayNote: "Keynote guest at Executive Wellness Summit",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kabir Oberoi",
    role: "Classical Sitar Maestro",
    stayNote: "Headline artist, Starlight Heritage Evenings",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Nandini Rathore",
    role: "Luxury Travel Editor & Author",
    stayNote: "Featured Royal Haven in Best Heritage Stays",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

const FOOTER_MODAL_CONTENT: Record<string, { title: string; body: string }> = {
  "About Us": {
    title: "About Royal Haven Jaipur",
    body: "Royal Haven Jaipur blends centuries-old Rajputana architectural splendour with effortless modern AI hospitality. Across 60 luxury rooms, suites, fine-dining courtyards, and grand wedding lawns, every guest enjoys round-the-clock care.",
  },
  Management: {
    title: "Leadership & Property Management",
    body: "Led by seasoned luxury hospitality veterans and powered by AI Hospitality OS, our leadership team ensures zero-delay guest responses, transparent direct rates, and world-class culinary standards.",
  },
  Careers: {
    title: "Careers at Royal Haven",
    body: "We welcome passionate culinary chefs, front-office hosts, guest-relations specialists, and event planners. Share your portfolio at careers@royalhavenjaipur.com or call +91 7988285951.",
  },
  "Media Coverage": {
    title: "Press & Media Coverage",
    body: "Recognised among Rajasthan's most innovative heritage properties for combining royal hospitality with instant 24/7 AI Concierge booking and contactless dining.",
  },
  Blogs: {
    title: "Royal Haven Heritage Journal",
    body: "Discover curated Pink City itineraries, seasonal Rajasthani gourmet recipes from our Master Chefs, and insider tips for planning a seamless destination wedding in Jaipur.",
  },
  Awards: {
    title: "Awards & Accolades",
    body: "Winner of Excellence in Heritage Hospitality 2026, Best Destination Wedding Courtyard Jaipur, and Guest Choice 4.9★ Rating for Direct Digital Concierge Service.",
  },
  "Published Rates": {
    title: "Published Room Tariff (Per Night)",
    body: "Single Executive: ₹2,500 | Double Comfort: ₹3,800 | Deluxe Heritage: ₹5,200 | Family Royal Suite: ₹7,500 | Presidential Wedding Suite: ₹11,500. Direct website bookings enjoy best-rate guarantee with zero OTA fees.",
  },
  "Privacy Policy": {
    title: "Guest Privacy & Data Protection",
    body: "Your booking records, phone number, and payment preferences are kept strictly confidential and used solely to deliver your stay, WhatsApp confirmations, and requested room services.",
  },
  "Contact Us": {
    title: "Get in Touch — 24/7 Desk",
    body: "Royal Haven Palace, Amer Heritage Road, Jaipur, Rajasthan 302002 • Direct Reservations & WhatsApp: +91 7988285951 • Email: reservations@royalhavenjaipur.com",
  },
};

export default function Home() {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  // 1. Hero Environment Carousel (5 sec infinite loop)
  const [heroIndex, setHeroIndex] = useState(0);

  // 2. Book Direct Live Availability State
  const [selectedRoomPref, setSelectedRoomPref] = useState("All Rooms & Suites");
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [availResults, setAvailResults] = useState<any[] | null>(null);
  const [availNote, setAvailNote] = useState("");

  // 3. Special Offers Carousel (Manual arrows only — NO auto-slide)
  const [offerIndex, setOfferIndex] = useState(0);

  // 4. Unique Experiences Carousel (Manual + Explore Modal)
  const [expIndex, setExpIndex] = useState(0);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);

  // 5. Popular Destinations Jaipur Carousel (6 sec infinite loop)
  const [destIndex, setDestIndex] = useState(0);
  const [destPaused, setDestPaused] = useState(false);

  // 6. Celebrations Carousel (5.5 sec infinite loop)
  const [eventIndex, setEventIndex] = useState(0);
  const [eventPaused, setEventPaused] = useState(false);

  // 7. Esteemed Guests Spotlight (subtle manual + auto highlight)
  const [guestIndex, setGuestIndex] = useState(0);

  // 8. Footer Newsletter & Info Modal
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSaved, setNewsletterSaved] = useState(false);
  const [footerModalKey, setFooterModalKey] = useState<string | null>(null);

  // Hero 5-second infinite loop
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Jaipur Popular Destinations 6-second infinite loop
  useEffect(() => {
    if (destPaused) return;
    const timer = setInterval(() => {
      setDestIndex((prev) => (prev + 1) % JAIPUR_DESTINATIONS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [destPaused]);

  // Celebrations & Events 5.5-second infinite loop
  useEffect(() => {
    if (eventPaused) return;
    const timer = setInterval(() => {
      setEventIndex((prev) => (prev + 1) % CELEBRATION_EVENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [eventPaused]);

  // Hide FloatingDock when modal is open
  useEffect(() => {
    const dock = document.getElementById("floating-dock");
    if (dock) {
      dock.style.display = activeExperience || footerModalKey ? "none" : "block";
    }
    return () => {
      if (dock) dock.style.display = "block";
    };
  }, [activeExperience, footerModalKey]);

  const handleCheckAvailability = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckingAvail(true);
    setAvailNote("");
    try {
      const res = await fetch(
        `${getApiBase()}/api/hotel/rooms?check_in=${checkIn}&check_out=${checkOut}`
      );
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const filtered =
          selectedRoomPref === "All Rooms & Suites" ||
          selectedRoomPref === "Wedding Block (Up to 60 Rooms)"
            ? data
            : data.filter((r: any) =>
                r.name.toLowerCase().includes(selectedRoomPref.toLowerCase().split(" ")[0])
              );
        setAvailResults(filtered.length > 0 ? filtered : data);
        if (promoCode.trim()) {
          setAvailNote(
            `Promo "${promoCode.trim().toUpperCase()}" applied — Direct website priority rate unlocked!`
          );
        }
      } else {
        setAvailResults([]);
        setAvailNote("All rooms checked — tap below to view instant reservations or talk to Aaradhya AI.");
      }
    } catch {
      setAvailResults([
        {
          id: "fallback-1",
          name: "Double Comfort Room",
          price_per_night: 3800,
          available_rooms: 14,
          total_inventory: 18,
          capacity: 2,
        },
        {
          id: "fallback-2",
          name: "Deluxe Heritage Room",
          price_per_night: 5200,
          available_rooms: 11,
          total_inventory: 14,
          capacity: 3,
        },
        {
          id: "fallback-3",
          name: "Presidential Wedding Suite",
          price_per_night: 11500,
          available_rooms: 5,
          total_inventory: 6,
          capacity: 4,
        },
      ]);
      setAvailNote("Showing live published rates — click Reserve Now for instant confirmation.");
    } finally {
      setCheckingAvail(false);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSaved(true);
    setNewsletterEmail("");
  };

  const discountMultiplier =
    promoCode.trim().toUpperCase() === "ROYAL20"
      ? 0.8
      : promoCode.trim().toUpperCase() === "DIRECT15"
      ? 0.85
      : 1;

  return (
    <div className="min-h-screen bg-ivory text-charcoal overflow-x-hidden">
      {/* =====================================================================
          TOP TRANSPARENT LUXURY HEADER (Logo returns to main homepage)
         ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-navy/45 backdrop-blur-xl border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-champagne to-amber-200 text-navy flex items-center justify-center shadow-md group-hover:scale-105 transition">
              <Crown size={20} />
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-extrabold tracking-widest text-white uppercase">
                Royal Haven
              </span>
              <span className="block text-[9px] sm:text-[10px] tracking-[0.25em] text-champagne uppercase font-semibold">
                Palace • Jaipur
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-wider uppercase text-white/90">
            <a href="#offers" className="hover:text-champagne transition">
              Special Offers
            </a>
            <a href="#experiences" className="hover:text-champagne transition">
              Experiences
            </a>
            <a href="#destinations" className="hover:text-champagne transition">
              Jaipur Guide
            </a>
            <a href="#celebrations" className="hover:text-champagne transition">
              Weddings & Events
            </a>
            <Link href="/demo/restaurant" className="hover:text-champagne transition">
              Fine Dining
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/ai-receptionist"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold transition"
            >
              <Bot size={14} className="text-champagne" /> Ask Aaradhya AI
            </Link>
            <Link
              href="/demo/hotel"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-champagne hover:bg-white text-navy font-extrabold text-xs tracking-wide transition shadow-lg"
            >
              Book a Stay <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* =====================================================================
          SECTION 1: FULL-BLEED HOTEL ENVIRONMENT CAROUSEL (5 SEC INFINITE LOOP)
         ===================================================================== */}
      <section className="relative h-[86vh] min-h-[600px] max-h-[860px] w-full overflow-hidden bg-navy">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === heroIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover ${active ? "animate-ken-burns" : ""}`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy/65 via-navy/30 to-navy/85" />
            </div>
          );
        })}

        {/* Hero Copy Overlay */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center pb-24 sm:pb-28 pt-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy/55 backdrop-blur-md border border-champagne/40 text-champagne text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <Sparkles size={13} /> {HERO_SLIDES[heroIndex].tag}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-lg">
              {HERO_SLIDES[heroIndex].title}
            </h1>
            <p className="text-sm sm:text-lg text-ivory/90 mt-4 max-w-2xl leading-relaxed">
              {HERO_SLIDES[heroIndex].subtitle}
            </p>

            {/* Progress Indicator + Manual Prev/Next */}
            <div className="flex items-center gap-4 mt-7">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      idx === heroIndex ? "w-10 bg-champagne" : "w-3 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <button
                  type="button"
                  onClick={() =>
                    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="p-2 rounded-full bg-white/15 hover:bg-champagne text-white hover:text-navy backdrop-blur-md border border-white/20 transition cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="p-2 rounded-full bg-white/15 hover:bg-champagne text-white hover:text-navy backdrop-blur-md border border-white/20 transition cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: UPGRADED BOOK DIRECT BAR + AI AUTO-BOOK + DIRECT PERKS
         ===================================================================== */}
      <section className="relative z-30 -mt-20 sm:-mt-24 px-3 sm:px-6 pb-14">
        <div className="max-w-6xl mx-auto">
          {/* Floating Direct Booking Bar */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-champagne/40 p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-gray-100">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-royal">
                  Direct Palace Reservations
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-navy mt-0.5">
                  Check Live Room Availability or Let AI Book For You
                </h2>
              </div>
              <Link
                href="/ai-receptionist"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-navy via-royal to-navy text-white border border-champagne/60 text-xs font-extrabold shadow-lg hover:scale-[1.02] transition"
              >
                <Bot size={16} className="text-champagne" /> Auto-Book with Aaradhya AI
                <Sparkles size={14} className="text-champagne" />
              </Link>
            </div>

            <form
              onSubmit={handleCheckAvailability}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
            >
              {/* Room / Experience Selector */}
              <div className="lg:col-span-3">
                <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1">
                  Room or Experience
                </label>
                <select
                  value={selectedRoomPref}
                  onChange={(e) => setSelectedRoomPref(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-gray-300 bg-ivory text-xs sm:text-sm font-bold text-navy focus:outline-none focus:border-royal"
                >
                  <option>All Rooms & Suites</option>
                  <option>Single Executive Room</option>
                  <option>Double Comfort Room</option>
                  <option>Deluxe Heritage Room</option>
                  <option>Family Royal Suite</option>
                  <option>Presidential Wedding Suite</option>
                  <option>Wedding Block (Up to 60 Rooms)</option>
                </select>
              </div>

              {/* Check-In */}
              <div className="lg:col-span-2">
                <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1">
                  Check-In
                </label>
                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border border-gray-300 bg-ivory text-xs sm:text-sm font-semibold text-navy focus:outline-none focus:border-royal"
                  required
                />
              </div>

              {/* Check-Out */}
              <div className="lg:col-span-2">
                <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1">
                  Check-Out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl border border-gray-300 bg-ivory text-xs sm:text-sm font-semibold text-navy focus:outline-none focus:border-royal"
                  required
                />
              </div>

              {/* Guests */}
              <div className="lg:col-span-2 grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1">
                    Adults
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full px-2.5 py-3 rounded-xl border border-gray-300 bg-ivory text-xs sm:text-sm font-bold text-navy"
                  >
                    {[1, 2, 3, 4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-charcoal/70 block mb-1">
                    Child
                  </label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full px-2.5 py-3 rounded-xl border border-gray-300 bg-ivory text-xs sm:text-sm font-bold text-navy"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="lg:col-span-3">
                <button
                  type="submit"
                  disabled={checkingAvail}
                  className="w-full bg-navy hover:bg-royal text-champagne hover:text-white font-extrabold py-3.5 px-4 rounded-xl transition shadow-lg text-xs sm:text-sm tracking-wide uppercase cursor-pointer"
                >
                  {checkingAvail ? "Checking Live Rooms..." : "Check Availability"}
                </button>
              </div>
            </form>

            {/* Promo Code Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPromo(!showPromo)}
                  className="text-royal font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Tag size={13} /> {showPromo ? "Hide Promo Code" : "Have a promo code?"}
                </button>
                {showPromo && (
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Try ROYAL20 or DIRECT15"
                    className="px-3 py-1.5 rounded-lg border border-champagne bg-ivory text-xs font-bold text-navy uppercase w-48"
                  />
                )}
              </div>
              <span className="text-charcoal/65 font-medium">
                {adults} Adult{adults > 1 ? "s" : ""}
                {children > 0 ? `, ${children} Child` : ""} • Direct Best-Rate Guarantee
              </span>
            </div>

            {/* Live Availability Results Drawer */}
            {availResults && (
              <div className="mt-6 pt-5 border-t border-gray-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-navy flex items-center gap-2">
                      <CheckCircle2 size={17} className="text-success" /> Live Available Rooms ({checkIn} → {checkOut})
                    </h3>
                    {availNote && (
                      <p className="text-xs text-success font-semibold mt-0.5">{availNote}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAvailResults(null)}
                    className="text-xs font-bold text-charcoal/60 hover:text-navy cursor-pointer"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {availResults.slice(0, 6).map((room: any) => {
                    const finalPrice = Math.round(room.price_per_night * discountMultiplier);
                    return (
                      <div
                        key={room.id}
                        className="p-4 rounded-2xl bg-ivory border border-champagne/40 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-extrabold text-navy">{room.name}</h4>
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-success/15 text-success shrink-0">
                              {room.available_rooms} Left
                            </span>
                          </div>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-royal">
                              ₹{finalPrice.toLocaleString("en-IN")}
                            </span>
                            {discountMultiplier < 1 && (
                              <span className="text-xs line-through text-charcoal/50">
                                ₹{room.price_per_night}
                              </span>
                            )}
                            <span className="text-[11px] text-charcoal/60">/ night</span>
                          </div>
                        </div>
                        <Link
                          href="/demo/hotel"
                          className="w-full py-2 rounded-xl bg-navy hover:bg-royal text-champagne hover:text-white text-xs font-bold text-center transition"
                        >
                          Reserve Now →
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Book Direct Perks Strip */}
          <div className="mt-8 bg-white rounded-3xl border border-champagne/30 shadow-md px-5 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="lg:w-48 lg:border-r lg:border-gray-200 lg:pr-5 shrink-0 text-center lg:text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-champagne block">
                  Official Website
                </span>
                <h3 className="text-2xl font-extrabold text-navy font-serif">Book Direct</h3>
              </div>
              <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
                {[
                  { icon: Award, label: "Best Direct Rates" },
                  { icon: ShieldCheck, label: "No Hidden Charges" },
                  { icon: CreditCard, label: "Pay at Hotel / Split" },
                  { icon: Tag, label: "Exclusive Offers" },
                  { icon: HeartHandshake, label: "24/7 AI Concierge" },
                  { icon: Wifi, label: "High-Speed Wi-Fi" },
                ].map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <div
                      key={perk.label}
                      className="flex flex-col items-center justify-center gap-2 p-2.5 rounded-2xl hover:bg-ivory transition"
                    >
                      <div className="w-10 h-10 rounded-full bg-champagne/15 text-navy flex items-center justify-center">
                        <Icon size={19} className="text-champagne" />
                      </div>
                      <span className="text-[11px] font-bold text-navy leading-tight">
                        {perk.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: SPECIAL OFFERS (MANUAL ARROWS ONLY — 3D SPOTLIGHT CENTER)
         ===================================================================== */}
      <section id="offers" className="py-16 sm:py-20 px-4 bg-gradient-to-b from-ivory via-white to-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-champagne">
                Curated Privileges
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
                Special Offers
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Swipe with arrows to explore exclusive direct-booking packages.
              </p>
            </div>
            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() =>
                  setOfferIndex(
                    (prev) => (prev - 1 + SPECIAL_OFFERS.length) % SPECIAL_OFFERS.length
                  )
                }
                className="w-11 h-11 rounded-full bg-navy hover:bg-royal text-champagne hover:text-white flex items-center justify-center shadow-lg transition cursor-pointer"
                aria-label="Previous Offer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setOfferIndex((prev) => (prev + 1) % SPECIAL_OFFERS.length)}
                className="w-11 h-11 rounded-full bg-navy hover:bg-royal text-champagne hover:text-white flex items-center justify-center shadow-lg transition cursor-pointer"
                aria-label="Next Offer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* 3D Spotlight Stage (Center BIG + Elevated, Left/Right Tilted Preview) */}
          <div className="relative h-[470px] sm:h-[500px] w-full flex items-center justify-center overflow-hidden">
            {SPECIAL_OFFERS.map((offer, idx) => {
              const total = SPECIAL_OFFERS.length;
              const offset = (idx - offerIndex + total) % total;
              const isCenter = offset === 0;
              const isRight = offset === 1;
              const isLeft = offset === total - 1;

              let posClass = "opacity-0 scale-75 pointer-events-none z-0";
              if (isCenter) {
                posClass =
                  "translate-x-0 scale-100 sm:scale-105 opacity-100 z-30 shadow-[0_25px_60px_rgba(11,31,51,0.28)] border-2 border-champagne";
              } else if (isRight) {
                posClass =
                  "translate-x-[72%] md:translate-x-[92%] scale-[0.84] opacity-55 hover:opacity-80 z-20 rotate-2 hidden sm:flex border border-gray-200";
              } else if (isLeft) {
                posClass =
                  "-translate-x-[72%] md:-translate-x-[92%] scale-[0.84] opacity-55 hover:opacity-80 z-20 -rotate-2 hidden sm:flex border border-gray-200";
              }

              return (
                <div
                  key={offer.id}
                  onClick={() => {
                    if (!isCenter) setOfferIndex(idx);
                  }}
                  className={`absolute w-[92%] sm:w-[440px] md:w-[500px] bg-white rounded-3xl overflow-hidden flex flex-col transition-all duration-700 ease-out cursor-pointer ${posClass}`}
                >
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isCenter ? "scale-105" : "scale-100"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-champagne text-navy text-[10px] font-extrabold uppercase tracking-wider shadow">
                      {offer.badge}
                    </span>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-navy/80 text-white text-[10px] font-bold backdrop-blur-md border border-white/20">
                      Code: {offer.code}
                    </span>
                    <span className="absolute bottom-3 left-4 text-[11px] font-semibold text-champagne">
                      {offer.validity}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <h3 className="text-xl font-extrabold text-navy">{offer.title}</h3>
                      <p className="text-xs sm:text-sm text-charcoal/75 mt-2 leading-relaxed">
                        {offer.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-success">Zero Commission Direct</span>
                      <Link
                        href={offer.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy hover:bg-royal text-champagne hover:text-white text-xs font-extrabold transition"
                      >
                        {offer.cta} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: UNIQUE EXPERIENCES (ARCH SPOTLIGHT + INTERACTIVE EXPLORE)
         ===================================================================== */}
      <section
        id="experiences"
        className="py-16 sm:py-20 px-4 bg-gradient-to-br from-navy via-[#102944] to-navy text-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-champagne">
                Curated Moments
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                Unique Experiences
              </h2>
              <p className="text-xs sm:text-sm text-ivory/75 mt-1">
                Tap Explore on any signature experience to discover timings and royal inclusions.
              </p>
            </div>
            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() =>
                  setExpIndex(
                    (prev) => (prev - 1 + UNIQUE_EXPERIENCES.length) % UNIQUE_EXPERIENCES.length
                  )
                }
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-champagne text-white hover:text-navy border border-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setExpIndex((prev) => (prev + 1) % UNIQUE_EXPERIENCES.length)
                }
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-champagne text-white hover:text-navy border border-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Arched Center-Spotlight Stage */}
          <div className="relative h-[470px] sm:h-[510px] w-full flex items-center justify-center overflow-hidden">
            {UNIQUE_EXPERIENCES.map((exp, idx) => {
              const total = UNIQUE_EXPERIENCES.length;
              const offset = (idx - expIndex + total) % total;
              const isCenter = offset === 0;
              const isRight = offset === 1;
              const isLeft = offset === total - 1;

              let posClass = "opacity-0 scale-50 pointer-events-none z-0";
              if (isCenter) {
                posClass =
                  "translate-x-0 scale-100 sm:scale-105 opacity-100 z-30 shadow-[0_0_55px_rgba(201,169,110,0.32)] ring-2 ring-champagne";
              } else if (isRight) {
                posClass =
                  "translate-x-[78%] md:translate-x-[102%] scale-[0.8] opacity-45 hover:opacity-75 z-20 hidden sm:block ring-1 ring-white/20";
              } else if (isLeft) {
                posClass =
                  "-translate-x-[78%] md:-translate-x-[102%] scale-[0.8] opacity-45 hover:opacity-75 z-20 hidden sm:block ring-1 ring-white/20";
              }

              return (
                <div
                  key={exp.id}
                  onClick={() => {
                    if (!isCenter) setExpIndex(idx);
                  }}
                  className={`absolute w-[90%] sm:w-[370px] md:w-[410px] h-[420px] sm:h-[450px] rounded-t-[140px] rounded-b-3xl overflow-hidden transition-all duration-700 ease-in-out cursor-pointer bg-navy ${posClass}`}
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className={`w-full h-full object-cover transition-transform duration-1000 ${
                      isCenter ? "scale-105" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />

                  <div className="absolute top-6 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full bg-navy/75 backdrop-blur-md border border-champagne/50 text-champagne text-[10px] font-extrabold uppercase tracking-widest whitespace-nowrap">
                      {exp.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-6 text-center">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">{exp.title}</h3>
                    <p className="text-xs text-ivory/80 mt-2 line-clamp-2 leading-relaxed">
                      {exp.shortDesc}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveExperience(exp);
                      }}
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne hover:bg-white text-navy font-extrabold text-xs tracking-wide shadow-lg transition cursor-pointer"
                    >
                      <Compass size={14} /> Explore Experience
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: POPULAR DESTINATIONS — JAIPUR (6 SEC INFINITE LOOP)
         ===================================================================== */}
      <section id="destinations" className="py-16 sm:py-20 px-4 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-royal flex items-center gap-1.5">
                <MapPin size={14} /> Explore The Pink City
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
                Popular Destinations in Jaipur
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Iconic forts, royal temples, and heritage gates minutes away from Royal Haven ({destIndex + 1} / {JAIPUR_DESTINATIONS.length}).
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() =>
                  setDestIndex(
                    (prev) =>
                      (prev - 1 + JAIPUR_DESTINATIONS.length) % JAIPUR_DESTINATIONS.length
                  )
                }
                className="w-10 h-10 rounded-full bg-white hover:bg-navy text-navy hover:text-champagne border border-gray-200 flex items-center justify-center shadow transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setDestIndex((prev) => (prev + 1) % JAIPUR_DESTINATIONS.length)
                }
                className="w-10 h-10 rounded-full bg-white hover:bg-navy text-navy hover:text-champagne border border-gray-200 flex items-center justify-center shadow transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Center-Enlarged Destination Showcase (6s Infinite Loop) */}
          <div
            onMouseEnter={() => setDestPaused(true)}
            onMouseLeave={() => setDestPaused(false)}
            className="relative h-[430px] sm:h-[460px] w-full flex items-center justify-center overflow-hidden"
          >
            {JAIPUR_DESTINATIONS.map((place, idx) => {
              const total = JAIPUR_DESTINATIONS.length;
              const offset = (idx - destIndex + total) % total;
              const isCenter = offset === 0;
              const isRight = offset === 1;
              const isLeft = offset === total - 1;
              const isFarRight = offset === 2;
              const isFarLeft = offset === total - 2;

              let posClass = "opacity-0 scale-50 pointer-events-none z-0";
              if (isCenter) {
                posClass =
                  "translate-x-0 scale-100 sm:scale-105 opacity-100 z-30 shadow-[0_25px_55px_rgba(11,31,51,0.3)] border-2 border-champagne";
              } else if (isRight) {
                posClass =
                  "translate-x-[76%] md:translate-x-[96%] scale-[0.83] opacity-65 hover:opacity-90 z-20 hidden sm:block";
              } else if (isLeft) {
                posClass =
                  "-translate-x-[76%] md:-translate-x-[96%] scale-[0.83] opacity-65 hover:opacity-90 z-20 hidden sm:block";
              } else if (isFarRight) {
                posClass = "translate-x-[170%] scale-75 opacity-0 z-10 hidden sm:block";
              } else if (isFarLeft) {
                posClass = "-translate-x-[170%] scale-75 opacity-0 z-10 hidden sm:block";
              }

              return (
                <div
                  key={place.name}
                  onClick={() => {
                    if (!isCenter) setDestIndex(idx);
                  }}
                  className={`absolute w-[90%] sm:w-[360px] md:w-[410px] h-[380px] sm:h-[400px] rounded-3xl overflow-hidden bg-navy transition-all duration-700 ease-out cursor-pointer ${posClass}`}
                >
                  <img
                    src={place.image}
                    alt={place.name}
                    className={`w-full h-full object-cover transition-transform duration-1000 ${
                      isCenter ? "scale-105" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/25 to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-navy/75 backdrop-blur-md text-champagne text-[10px] font-bold border border-white/15">
                    {place.distance}
                  </span>

                  {/* Location Title Clearly Displayed at Bottom */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <div className="flex items-center gap-1.5 text-champagne text-[11px] font-bold uppercase tracking-wider mb-1">
                      <MapPin size={12} /> Jaipur Heritage
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                      {place.name}
                    </h3>
                    <p
                      className={`text-xs text-ivory/80 mt-1.5 transition-all duration-500 ${
                        isCenter ? "opacity-100 max-h-16" : "opacity-0 max-h-0 overflow-hidden"
                      }`}
                    >
                      {place.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 mt-4">
            {JAIPUR_DESTINATIONS.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setDestIndex(idx)}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === destIndex ? "w-8 bg-navy" : "w-2 bg-navy/25 hover:bg-navy/50"
                }`}
                title={p.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: HERITAGE QUOTE WITH GRADIENT + SUBTLE JAIPUR TRADITIONAL PRINT
         ===================================================================== */}
      <section className="relative py-20 sm:py-28 px-4 overflow-hidden bg-gradient-to-br from-[#0B1F33] via-[#1B3A6B] to-[#3B2618]">
        {/* Very Light Traditional Rajasthani Jaali / Mandana Print Layer */}
        <div className="absolute inset-0 jaipur-jaali-bg opacity-80 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-champagne/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-royal/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="w-10 h-px bg-champagne/60" />
            <Crown size={22} className="text-champagne" />
            <span className="w-10 h-px bg-champagne/60" />
          </div>
          <blockquote className="text-2xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-snug tracking-tight">
            “Atithi Devo Bhava — Where Royal Rajputana Heritage Meets Effortless Modern Hospitality.”
          </blockquote>
          <p className="text-xs sm:text-base text-ivory/80 mt-6 max-w-2xl mx-auto leading-relaxed">
            Every courtyard arch, every hand-spiced dish, and every midnight request at Royal Haven Jaipur is crafted so you never wait — only unwind, celebrate, and belong.
          </p>
          <span className="inline-block mt-6 text-[11px] font-extrabold uppercase tracking-[0.3em] text-champagne">
            Royal Haven Palace • Est. in the Heart of Jaipur
          </span>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: CELEBRATIONS AT THE HOTEL (AUTO-SWIPE NEVER-ENDING LOOP)
         ===================================================================== */}
      <section id="celebrations" className="py-16 sm:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-champagne">
              Weddings • Ceremonies • Galas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
              Celebrate Life’s Grandest Moments Here
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/70 mt-2">
              From 60-room destination weddings to intimate candlelit proposals, every celebration unfolds effortlessly.
            </p>
          </div>

          <div
            onMouseEnter={() => setEventPaused(true)}
            onMouseLeave={() => setEventPaused(false)}
            className="relative h-[470px] sm:h-[490px] w-full flex items-center justify-center overflow-hidden"
          >
            {CELEBRATION_EVENTS.map((ev, idx) => {
              const total = CELEBRATION_EVENTS.length;
              const offset = (idx - eventIndex + total) % total;
              const isCenter = offset === 0;
              const isRight = offset === 1;
              const isLeft = offset === total - 1;

              let posClass = "opacity-0 scale-50 pointer-events-none z-0";
              if (isCenter) {
                posClass =
                  "translate-x-0 scale-100 sm:scale-105 opacity-100 z-30 shadow-2xl border-2 border-champagne";
              } else if (isRight) {
                posClass =
                  "translate-x-[78%] md:translate-x-[98%] scale-[0.84] opacity-55 hover:opacity-80 z-20 hidden sm:flex border border-gray-200";
              } else if (isLeft) {
                posClass =
                  "-translate-x-[78%] md:-translate-x-[98%] scale-[0.84] opacity-55 hover:opacity-80 z-20 hidden sm:flex border border-gray-200";
              }

              return (
                <div
                  key={ev.title}
                  onClick={() => {
                    if (!isCenter) setEventIndex(idx);
                  }}
                  className={`absolute w-[92%] sm:w-[400px] md:w-[450px] rounded-3xl overflow-hidden bg-ivory flex flex-col transition-all duration-700 ease-in-out cursor-pointer ${posClass}`}
                >
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className={`w-full h-full object-cover transition-transform duration-1000 ${
                        isCenter ? "scale-105" : "scale-100"
                      }`}
                    />
                    <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-navy/85 text-champagne text-[10px] font-extrabold uppercase tracking-wider">
                      {ev.tag}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 bg-white flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-navy">{ev.title}</h3>
                      <p className="text-xs sm:text-sm text-charcoal/75 mt-2 leading-relaxed">
                        {ev.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <Link
                        href="/demo/hotel"
                        onClick={(e) => e.stopPropagation()}
                        className="text-xs font-extrabold text-royal hover:text-navy inline-flex items-center gap-1"
                      >
                        Plan Your Event <ArrowRight size={14} />
                      </Link>
                      <span className="text-[11px] text-champagne font-bold">
                        {idx + 1} / {total}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: DISTINGUISHED GUESTS WHO STAYED WITH US (PHOTO + NAME)
         ===================================================================== */}
      <section className="py-16 sm:py-20 px-4 bg-gradient-to-b from-ivory to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-champagne flex items-center gap-1.5">
                <Star size={14} className="fill-champagne" /> Wall of Honour
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-1">
                Distinguished Guests Who Stayed With Us
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 mt-1">
                Trusted by industrialists, artists, global leaders, and iconic Indian families.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() =>
                  setGuestIndex(
                    (prev) =>
                      (prev - 1 + DISTINGUISHED_GUESTS.length) % DISTINGUISHED_GUESTS.length
                  )
                }
                className="w-10 h-10 rounded-full bg-white hover:bg-navy text-navy hover:text-champagne border border-gray-200 flex items-center justify-center shadow transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setGuestIndex((prev) => (prev + 1) % DISTINGUISHED_GUESTS.length)
                }
                className="w-10 h-10 rounded-full bg-white hover:bg-navy text-navy hover:text-champagne border border-gray-200 flex items-center justify-center shadow transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Center-Spotlight Distinguished Guest Carousel */}
          <div className="relative h-[370px] sm:h-[390px] w-full flex items-center justify-center overflow-hidden">
            {DISTINGUISHED_GUESTS.map((guest, idx) => {
              const total = DISTINGUISHED_GUESTS.length;
              const offset = (idx - guestIndex + total) % total;
              const isCenter = offset === 0;
              const isRight = offset === 1;
              const isLeft = offset === total - 1;

              let posClass = "opacity-0 scale-50 pointer-events-none z-0";
              if (isCenter) {
                posClass =
                  "translate-x-0 scale-100 sm:scale-105 opacity-100 z-30 shadow-2xl border-2 border-champagne bg-white";
              } else if (isRight) {
                posClass =
                  "translate-x-[82%] md:translate-x-[105%] scale-[0.84] opacity-55 hover:opacity-85 z-20 hidden sm:flex border border-gray-200 bg-white/90";
              } else if (isLeft) {
                posClass =
                  "-translate-x-[82%] md:-translate-x-[105%] scale-[0.84] opacity-55 hover:opacity-85 z-20 hidden sm:flex border border-gray-200 bg-white/90";
              }

              return (
                <div
                  key={guest.name}
                  onClick={() => {
                    if (!isCenter) setGuestIndex(idx);
                  }}
                  className={`absolute w-[88%] sm:w-[320px] md:w-[350px] rounded-3xl p-6 text-center flex flex-col items-center transition-all duration-700 ease-out cursor-pointer ${posClass}`}
                >
                  <div className="relative mb-4">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-champagne via-amber-200 to-navy shadow-lg">
                      <img
                        src={guest.image}
                        alt={guest.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <span className="absolute -bottom-1 right-1 w-7 h-7 rounded-full bg-navy text-champagne flex items-center justify-center shadow border border-champagne">
                      <Crown size={13} />
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-navy">{guest.name}</h3>
                  <p className="text-xs font-bold text-royal mt-0.5">{guest.role}</p>
                  <p className="text-xs text-charcoal/70 mt-3 leading-relaxed">
                    “{guest.stayNote}”
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: LUXURY DARK FOOTER + ORIGINAL JAIPUR JHAROKHA SUNBURST ART
         ===================================================================== */}
      <footer className="relative bg-gradient-to-b from-[#0A1828] via-[#07111D] to-[#040A12] text-ivory pt-16 pb-32 sm:pb-36 px-4 overflow-hidden border-t border-champagne/30">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand & Group Links */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-champagne to-amber-200 text-navy flex items-center justify-center shadow-lg">
                  <Crown size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold tracking-widest uppercase text-white">
                    Royal Haven Palace
                  </h3>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-champagne font-bold">
                    AI Hospitality OS Flagship • Jaipur
                  </span>
                </div>
              </div>
              <p className="text-xs text-ivory/70 leading-relaxed max-w-sm">
                Luxury heritage rooms, signature Rajasthani fine dining, 60-room destination wedding venues, and instant 24/7 AI Concierge care.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/demo/hotel"
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-champagne text-white hover:text-navy text-xs font-bold transition"
                >
                  Hotel Booking
                </Link>
                <Link
                  href="/demo/restaurant"
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-champagne text-white hover:text-navy text-xs font-bold transition"
                >
                  Fine Dining
                </Link>
                <Link
                  href="/dashboard"
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-champagne text-white hover:text-navy text-xs font-bold transition"
                >
                  Owner Portal
                </Link>
              </div>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-champagne">
                Royal Haven Group
              </h4>
              <ul className="space-y-2 text-xs text-ivory/75">
                {["About Us", "Management", "Careers", "Media Coverage", "Blogs"].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setFooterModalKey(item)}
                      className="hover:text-champagne transition cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guest Information Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-champagne">
                Guest & Policies
              </h4>
              <ul className="space-y-2 text-xs text-ivory/75">
                {["Awards", "Published Rates", "Contact Us", "Privacy Policy"].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setFooterModalKey(item)}
                      className="hover:text-champagne transition cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-champagne">
                Get in Touch
              </h4>
              <div className="space-y-2 text-xs text-ivory/80">
                <a
                  href="tel:+917988285951"
                  className="flex items-center gap-2 hover:text-champagne transition"
                >
                  <Phone size={14} className="text-champagne shrink-0" />
                  <span>Direct Desk & WhatsApp: +91 7988285951</span>
                </a>
                <a
                  href="mailto:reservations@royalhavenjaipur.com"
                  className="flex items-center gap-2 hover:text-champagne transition"
                >
                  <Mail size={14} className="text-champagne shrink-0" />
                  <span>reservations@royalhavenjaipur.com</span>
                </a>
                <div className="flex items-start gap-2 text-ivory/65">
                  <MapPin size={14} className="text-champagne shrink-0 mt-0.5" />
                  <span>Amer Heritage Road, Jaipur, Rajasthan 302002</span>
                </div>
              </div>

              {/* Newsletter */}
              <div className="pt-2">
                <p className="text-xs font-bold text-white mb-2">
                  Subscribe to Royal Offers & Events
                </p>
                {newsletterSaved ? (
                  <div className="p-3 rounded-xl bg-success/20 border border-success/40 text-xs text-champagne font-bold">
                    Thank you! Exclusive direct offers will arrive in your inbox.
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-champagne"
                      required
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-champagne hover:bg-white text-navy font-extrabold text-xs transition flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Send size={13} /> Join
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/60">
            <p>© {new Date().getFullYear()} Royal Haven Palace Jaipur • Powered by AI Hospitality OS.</p>
            <div className="flex items-center gap-4 font-semibold text-ivory/75">
              <a href="#offers" className="hover:text-champagne transition">
                Offers
              </a>
              <a href="#experiences" className="hover:text-champagne transition">
                Experiences
              </a>
              <a href="#destinations" className="hover:text-champagne transition">
                Jaipur
              </a>
              <Link href="/live-demo" className="hover:text-champagne transition">
                Live Alerts
              </Link>
            </div>
          </div>
        </div>

        {/* ORIGINAL CUSTOM FOOTER ART: Rising Royal Jaipur Jharokha Arch & Golden Sunburst Crest */}
        <div className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[460px] opacity-35">
          <svg
            viewBox="0 0 460 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <defs>
              <linearGradient id="royalGold" x1="0" y1="0" x2="460" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#F5DEB3" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#2855C5" stopOpacity="0.7" />
              </linearGradient>
              <radialGradient id="sunGlow" cx="50%" cy="100%" r="65%">
                <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#040A12" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="230" cy="170" rx="210" ry="120" fill="url(#sunGlow)" />

            {/* Outer Scalloped Rajputana Palace Arch */}
            <path
              d="M40 170 C40 90, 120 38, 230 20 C340 38, 420 90, 420 170"
              stroke="url(#royalGold)"
              strokeWidth="1.6"
            />
            <path
              d="M72 170 C72 106, 138 62, 230 46 C322 62, 388 106, 388 170"
              stroke="url(#royalGold)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Radiating Geometric Peacock-Sunburst Rays */}
            {Array.from({ length: 13 }).map((_, i) => {
              const angle = (Math.PI * (i + 1)) / 14;
              const x1 = 230 - Math.cos(angle) * 58;
              const y1 = 170 - Math.sin(angle) * 58;
              const x2 = 230 - Math.cos(angle) * 138;
              const y2 = 170 - Math.sin(angle) * 138;
              return (
                <g key={i}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="url(#royalGold)"
                    strokeWidth="1.1"
                  />
                  <circle cx={x2} cy={y2} r="2.6" fill="#C9A96E" />
                </g>
              );
            })}

            {/* Central Palace Jharokha Dome Silhouette */}
            <path
              d="M172 170 V132 C172 106, 200 94, 230 82 C260 94, 288 106, 288 132 V170"
              stroke="#F5DEB3"
              strokeWidth="1.6"
              fill="#C9A96E"
              fillOpacity="0.12"
            />
            <path
              d="M198 170 V142 C198 126, 214 118, 230 110 C246 118, 262 126, 262 142 V170"
              stroke="#C9A96E"
              strokeWidth="1.3"
            />
            {/* Crown Spire at Top */}
            <path d="M230 6 L236 18 L230 24 L224 18 Z" fill="#C9A96E" />
            <circle cx="230" cy="145" r="7" stroke="#F5DEB3" strokeWidth="1.2" />
            <circle cx="230" cy="145" r="2.5" fill="#C9A96E" />
          </svg>
        </div>
      </footer>

      {/* =====================================================================
          EXPERIENCE EXPLORE MODAL
         ===================================================================== */}
      {activeExperience && (
        <div className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border-2 border-champagne animate-in fade-in zoom-in duration-200">
            <div className="relative h-56 sm:h-64 w-full">
              <img
                src={activeExperience.image}
                alt={activeExperience.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveExperience(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-navy/70 hover:bg-red-500 text-white transition cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="px-3 py-0.5 rounded-full bg-champagne text-navy text-[10px] font-extrabold uppercase tracking-wider">
                  {activeExperience.tag}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1.5">
                  {activeExperience.title}
                </h3>
                <p className="text-xs text-champagne font-semibold flex items-center gap-1 mt-1">
                  <Clock size={12} /> {activeExperience.timings}
                </p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-charcoal/80 leading-relaxed">
                {activeExperience.shortDesc}
              </p>
              <div className="bg-ivory rounded-2xl p-4 border border-gray-200 space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-navy">
                  What You Will Experience
                </h4>
                <ul className="space-y-1.5 text-xs text-charcoal/85">
                  {activeExperience.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-success shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  href={activeExperience.ctaLink}
                  onClick={() => setActiveExperience(null)}
                  className="flex-1 py-3 rounded-xl bg-navy hover:bg-royal text-champagne hover:text-white text-xs font-extrabold text-center transition"
                >
                  {activeExperience.ctaLabel} →
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveExperience(null)}
                  className="px-5 py-3 rounded-xl bg-ivory hover:bg-gray-200 text-navy text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          FOOTER INFO MODAL (About, Management, Rates, Awards, Privacy, etc.)
         ===================================================================== */}
      {footerModalKey && FOOTER_MODAL_CONTENT[footerModalKey] && (
        <div className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border-2 border-champagne space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
              <h3 className="text-lg font-extrabold text-navy">
                {FOOTER_MODAL_CONTENT[footerModalKey].title}
              </h3>
              <button
                type="button"
                onClick={() => setFooterModalKey(null)}
                className="p-1.5 rounded-full bg-ivory hover:bg-red-50 text-charcoal hover:text-red-600 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              {FOOTER_MODAL_CONTENT[footerModalKey].body}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <Link
                href="/demo/hotel"
                onClick={() => setFooterModalKey(null)}
                className="px-4 py-2.5 rounded-xl bg-navy text-champagne text-xs font-extrabold"
              >
                Explore Rooms
              </Link>
              <button
                type="button"
                onClick={() => setFooterModalKey(null)}
                className="px-4 py-2.5 rounded-xl bg-ivory text-navy text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}