import React, { useState, useEffect, useRef } from "react";
import { translations } from "./translations";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Waves,
  Sprout,
  Utensils,
  Flame,
  CloudRain,
  Smile,
  Compass,
  Trees,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Calendar,
  Users,
  Phone,
  MapPin,
  Check,
  Menu,
  X,
  Send,
  Clock,
  Heart,
  Shield,
  Award,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Building2,
  HeartHandshake,
  Gift,
  Mic,
  Trophy,
  CheckCircle2,
  UserCheck,
  Lightbulb,
  Target,
  PartyPopper,
  Play,
  Video,
  ShieldCheck,
  Home,
  Sun,
  LayoutGrid,
  Headphones,
} from "lucide-react";

// Inline Instagram Icon
const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// Official Logo Component
const Logo = ({
  className = "h-12 w-auto",
  imgClassName = "h-full w-auto object-contain",
  altText = "Bahar Picnic Point Logo",
}) => (
  <div
    className={`relative flex items-center justify-center rounded-xl bg-white/95 px-2 py-1 shadow-md border border-emerald-950/10 shrink-0 backdrop-blur-sm ${className}`}
  >
    <img src="/logo.png" alt={altText} className={imgClassName} />
  </div>
);

// Language Toggle Switch Component (EN / मराठी)
const LanguageToggle = ({ lang, setLang, isScrolled = false }) => (
  <button
    onClick={() => setLang(lang === "en" ? "mr" : "en")}
    className={`relative flex items-center p-1 rounded-full border transition-all duration-300 font-outfit text-xs font-semibold select-none shadow-sm ${
      isScrolled
        ? "bg-nature-forest/10 border-nature-forest/20 text-nature-forest hover:bg-nature-forest/20"
        : "bg-white/15 border-white/30 text-white hover:bg-white/25 backdrop-blur-md"
    }`}
    title={lang === "en" ? "Switch to Marathi (मराठी)" : "Switch to English"}
    aria-label="Toggle language"
  >
    <span
      className={`px-3 py-1 rounded-full transition-all duration-300 ${
        lang === "en"
          ? "bg-nature-forest text-white shadow-md font-bold"
          : isScrolled
            ? "text-nature-forest/80 hover:text-nature-forest"
            : "text-white/80 hover:text-white"
      }`}
    >
      EN
    </span>
    <span
      className={`px-3 py-1 rounded-full transition-all duration-300 ${
        lang === "mr"
          ? "bg-nature-gold text-nature-forest font-bold shadow-md"
          : isScrolled
            ? "text-nature-forest/80 hover:text-nature-forest"
            : "text-white/80 hover:text-white"
      }`}
    >
      मराठी
    </span>
  </button>
);

// Floating Leaf Particle Effect
const heroImage = "/newheroimage.png";

// Botanical Leaf Corner Component (Seamless 100% borderless blending for all sections)
const BotanicalCorner = ({
  position = "top-left",
  size = "w-48 h-48 sm:w-72 sm:h-72 lg:w-[380px] lg:h-[380px]",
  isDark = false,
  opacity = isDark ? "opacity-75" : "opacity-85 sm:opacity-90",
}) => {
  const getTransformClasses = () => {
    switch (position) {
      case "top-left":
        return "top-0 left-0";
      case "top-right":
        return "top-0 right-0 transform scale-x-[-1]";
      case "bottom-left":
        return "bottom-0 left-0 transform scale-y-[-1]";
      case "bottom-right":
        return "bottom-0 right-0";
      default:
        return "top-0 left-0";
    }
  };

  const getMaskStyle = () => {
    let origin = "0% 0%";
    if (position === "top-right") origin = "100% 0%";
    if (position === "bottom-left") origin = "0% 100%";
    if (position === "bottom-right") origin = "100% 100%";

    const maskVal = `radial-gradient(circle at ${origin}, rgba(0,0,0,1) 50%, rgba(0,0,0,0.85) 75%, rgba(0,0,0,0) 98%)`;
    return {
      WebkitMaskImage: maskVal,
      maskImage: maskVal,
    };
  };

  const imgSrc =
    position === "bottom-right"
      ? "/botanical_corner_br.png"
      : "/botanical_corner_tl.png";

  return (
    <div
      style={getMaskStyle()}
      className={`absolute pointer-events-none z-10 overflow-hidden ${getTransformClasses()} ${size} ${opacity} ${
        isDark
          ? "mix-blend-screen filter invert brightness-125 hue-rotate-180 saturate-150"
          : "mix-blend-multiply filter contrast-[140%] brightness-[108%] saturate-[1.1]"
      }`}
    >
      <img
        src={imgSrc}
        alt=""
        className="w-full h-full object-contain pointer-events-none select-none"
      />
    </div>
  );
};

// Shorthand aliases for seamless section decoration across light and dark sections
const LeafCornerTL = ({ isDark = false, className }) => (
  <BotanicalCorner position="top-left" isDark={isDark} size={className} />
);
const LeafCornerTR = ({ isDark = false, className }) => (
  <BotanicalCorner position="top-right" isDark={isDark} size={className} />
);
const LeafCornerBL = ({ isDark = false, className }) => (
  <BotanicalCorner position="bottom-left" isDark={isDark} size={className} />
);
const LeafCornerBR = ({ isDark = false, className }) => (
  <BotanicalCorner position="bottom-right" isDark={isDark} size={className} />
);
const BotanicalCornerTL = LeafCornerTL;
const BotanicalCornerBR = LeafCornerBR;

const LeafParticles = () => {
  const [particles] = useState(() =>
    Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 10,
      size: 15 + Math.random() * 20,
    })),
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="leaf-particle"
          style={{
            left: p.left,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-nature-lightgreen/30 w-full h-full"
          >
            <path d="M21 3C18 3 14 5 12 7C10 5 6 3 3 3C3 7 5 11 7 12C5 14 3 18 3 21C6 21 10 19 12 17C14 19 18 21 21 21C21 18 19 14 17 12C19 11 21 7 21 3Z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

// Animated Counter component
const AnimatedCounter = ({ value, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value.toString().replace(/,/g, ""));
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 24);

    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span
      ref={elementRef}
      className="font-sora font-extrabold text-nature-forest"
    >
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

// Base louvers images configuration
const louverImages = [
  "/ChatGPT Image Aug 7, 2026, 06_08_04 PM.png",
  "/ChatGPT Image Aug 8, 2026, 12_21_36 PM.png",
  "/ChatGPT Image Aug 7, 2026, 04_20_55 PM.png",
];

// Base trusted corporate & school clients
const baseTrustedClients = [
  {
    name: "Mahindra Logistics",
    category: "Corporate",
    color: "border-red-500/40 bg-red-500/10 text-red-700",
  },
  {
    name: "Rotary International",
    category: "NGO / Global",
    color: "border-amber-500/40 bg-amber-500/10 text-amber-800",
  },
  {
    name: "ABB",
    category: "Engineering / Corp",
    color: "border-red-600/40 bg-red-600/10 text-red-800",
  },
  {
    name: "Apollo Hospitals",
    category: "Healthcare",
    color: "border-cyan-500/40 bg-cyan-500/10 text-cyan-800",
  },
  {
    name: "Maharashtra Tourism",
    category: "Government",
    color: "border-orange-500/40 bg-orange-500/10 text-orange-800",
  },
  {
    name: "Podar Education Network",
    category: "Education",
    color: "border-purple-500/40 bg-purple-500/10 text-purple-800",
  },
  {
    name: "Bhonsala Military School",
    category: "Education",
    color: "border-emerald-600/40 bg-emerald-600/10 text-emerald-900",
  },
  {
    name: "PES Society",
    category: "Education",
    color: "border-blue-600/40 bg-blue-600/10 text-blue-900",
  },
  {
    name: "Sanskar Niketan",
    category: "Education / Culture",
    color: "border-amber-600/40 bg-amber-600/10 text-amber-900",
  },
  {
    key: "msedcl",
    nameEn: "MSEDCL (MahaDiscom)",
    nameMr: "महावितरण (MSEDCL)",
    category: "Govt / PSU",
    color: "border-sky-500/40 bg-sky-500/10 text-sky-800",
  },
  {
    name: "BSNL",
    category: "Telecom / PSU",
    color: "border-blue-500/40 bg-blue-500/10 text-blue-800",
  },
  {
    name: "Maharashtra Police",
    category: "Government",
    color: "border-indigo-600/40 bg-indigo-600/10 text-indigo-950",
  },
  {
    name: "HAL (Hindustan Aeronautics)",
    category: "Defense / PSU",
    color: "border-teal-600/40 bg-teal-600/10 text-teal-900",
  },
  {
    name: "GEMS English Medium School",
    category: "Education",
    color: "border-pink-500/40 bg-pink-500/10 text-pink-800",
  },
  {
    name: "National Health Mission",
    category: "Government",
    color: "border-green-600/40 bg-green-600/10 text-green-800",
  },
  {
    name: "Anand Niketan",
    category: "Education",
    color: "border-yellow-600/40 bg-yellow-600/10 text-yellow-900",
  },
  {
    name: "Synergy",
    category: "Corporate",
    color: "border-cyan-600/40 bg-cyan-600/10 text-cyan-900",
  },
  {
    name: "St. Mira's Ashtang Yoga",
    category: "Wellness",
    color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800",
  },
];

export default function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("bahar_lang") || "en",
  );

  useEffect(() => {
    localStorage.setItem("bahar_lang", lang);
  }, [lang]);

  const t = translations[lang] || translations.en;

  // Active louvers mapped based on selected language
  const activeLouvers = React.useMemo(() => {
    return t.hero.louvers.map((lov, idx) => ({
      id: idx,
      ...lov,
      image: louverImages[idx],
    }));
  }, [t]);

  // Active vision pillars
  const activeVisionPillars = React.useMemo(() => {
    const icons = [Compass, Utensils, UserCheck, Heart];
    return t.vision.pillars.map((p, idx) => ({
      ...p,
      icon: icons[idx],
    }));
  }, [t]);

  // Active special initiatives
  const activeSpecialInitiatives = React.useMemo(() => {
    const icons = [Flame, Heart, Utensils, Users, Award];
    return t.initiatives.items.map((item, idx) => ({
      ...item,
      icon: icons[idx],
    }));
  }, [t]);

  // Active activities
  const activeActivities = React.useMemo(() => {
    const baseActivities = [
      {
        id: "rain-dance",
        icon: CloudRain,
        color: "from-blue-500/20 to-teal-500/20",
        border: "hover:border-blue-400/50",
        image:
          "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=800&auto=format&fit=crop&q=80",
        categories: ["adventure-fun"],
      },
      {
        id: "swimming-pool",
        icon: Waves,
        color: "from-cyan-500/20 to-emerald-500/20",
        border: "hover:border-cyan-400/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.08 AM.jpeg",
        categories: ["relaxation", "family-kids"],
      },
      {
        id: "bullock-ride",
        icon: Compass,
        color: "from-amber-600/20 to-nature-earth/20",
        border: "hover:border-amber-500/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.04 AM.jpeg",
        categories: ["agrotourism", "family-kids"],
      },
      {
        id: "farming",
        icon: Sprout,
        color: "from-emerald-500/20 to-green-600/20",
        border: "hover:border-green-400/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.11 AM (1).jpeg",
        categories: ["agrotourism"],
      },
      {
        id: "organic-food",
        icon: Utensils,
        color: "from-orange/20 to-red-500/20",
        border: "hover:border-orange/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.03 AM.jpeg",
        categories: ["agrotourism", "relaxation"],
      },
      {
        id: "kids-play",
        icon: Smile,
        color: "from-pink-500/20 to-orange/20",
        border: "hover:border-pink-400/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.18 AM.jpeg",
        categories: ["family-kids"],
      },
      {
        id: "adventure",
        icon: Trees,
        color: "from-yellow-600/20 to-green-600/20",
        border: "hover:border-yellow-500/50",
        image: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.20 AM.jpeg",
        categories: ["adventure-fun"],
      },
      {
        id: "camping",
        icon: Flame,
        color: "from-red-600/20 to-amber-600/20",
        border: "hover:border-red-400/50",
        image: "/ChatGPT Image Aug 7, 2026, 04_20_55 PM.png",
        categories: ["adventure-fun", "relaxation"],
      },
    ];

    return baseActivities.map((act) => {
      const localized = t.activities.items[act.id] || {};
      return {
        ...act,
        title: localized.title || act.id,
        description: localized.description || "",
        tag: localized.tag || "",
        timing: localized.timing || "",
        bestFor: localized.bestFor || "",
        duration: localized.duration || "",
        details: {
          highlights: localized.highlights || [],
          whatToBring: localized.whatToBring || "",
          safety: localized.safety || "",
        },
      };
    });
  }, [t]);

  // Active thali items
  const activeThaliItems = React.useMemo(() => {
    const icons = [Sprout, Utensils, Flame, Heart];
    return t.dining.thaliItems.map((item, idx) => ({
      id: idx,
      ...item,
      icon: icons[idx],
    }));
  }, [t]);

  // Active testimonials
  const activeTestimonials = React.useMemo(() => {
    return [
      {
        quote: t.guestReviews.foundersQuote,
        author: lang === "mr" ? "प्रमाणित पर्यटक" : "Verified Visitor",
        role: lang === "mr" ? "कौटुंबिक सहल, नाशिक" : "Family Trip, Nashik",
        rating: 5,
        avatar:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
        tag: lang === "mr" ? "💖 ३ महिला संस्थापक" : "💖 3 Women Founders",
      },
      {
        quote: t.guestReviews.recQuote,
        author: lang === "mr" ? "ग्रुप सहल पाहुणे" : "Group Outing Guest",
        role: lang === "mr" ? "हुरडा पार्टी रसिक" : "Hurda Party Enthusiast",
        rating: 5,
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
        tag: lang === "mr" ? "🌾 हुरडा पार्टी विशेष" : "🌾 Hurda Party Special",
      },
      {
        quote: t.guestReviews.feastQuote,
        author: lang === "mr" ? "संजय देशपांडे" : "Sanjay Deshpande",
        role: lang === "mr" ? "नाशिक, महाराष्ट्र" : "Nashik, Maharashtra",
        rating: 5,
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
        tag: lang === "mr" ? "🌟 सर्वोत्कृष्ट अनुभव" : "🌟 Best Experience",
      },
      {
        quote:
          lang === "mr"
            ? "बहार पिकनिक पॉईंट आमच्या कुटुंबासाठी एक सुंदर स्वप्न ठरले! ग्रामीण शेतीचा अनुभव, चुलीवरचे जेवण आणि मुलांपासून आजोबांपर्यंत सर्वांचे मनोरंजन. जेवणासाठी तर पुन्हा पुन्हा यावेसे वाटते!"
            : "Bahar Picnic Point was an absolute dream for my family. The combination of high-end resort comfort and rustic village farming experiences kept both the kids and grandparents thoroughly entertained. The food alone is worth another trip!",
        author: lang === "mr" ? "अदिती देशमुख" : "Aditi Deshmukh",
        role:
          lang === "mr" ? "कौटुंबिक सहल, मुंबई" : "Family Vacationer, Mumbai",
        rating: 5,
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
        tag:
          lang === "mr"
            ? "👪 फॅमिली रिसॉर्ट पॅकेज"
            : "👪 Family Resort Package",
      },
    ];
  }, [t, lang]);

  // Gallery items localized
  const galleryItems = React.useMemo(() => {
    return [
      {
        src: "/hero_bg.png",
        title:
          lang === "mr"
            ? "डोंगरामागील सुवर्ण सूर्योदय"
            : "Cinematic Mountain Sunrise",
        categoryKey: "nature",
        category: t.gallery.tabs.nature,
        desc:
          lang === "mr"
            ? "रिसॉर्टला वेढलेल्या पश्चिम घाटावरील सोनेरी सूर्यकिरण."
            : "The golden hour sun rays breaking over the Western Ghats enclosing the resort.",
      },
      {
        src: "/pool.png",
        title: lang === "mr" ? "प्रीमियम स्विमिंग पूल" : "Premium Eco-Pool",
        categoryKey: "resort",
        category: t.gallery.tabs.resort,
        desc:
          lang === "mr"
            ? "सागवानी सन बेडने सजलेला स्वच्छ स्विमिंग पूल."
            : "A crystalline infinity-style pool bordered by rustic teakwood loungers.",
      },
      {
        src: "/food.png",
        title:
          lang === "mr"
            ? "अस्सल महाराष्ट्रीय मेजवानी"
            : "Traditional Maharashtrian Lunch",
        categoryKey: "food",
        category: t.gallery.tabs.food,
        desc:
          lang === "mr"
            ? "मातीच्या चुलीवर शिजवलेले पिठले भाकरी व ताज्या सेंद्रिय भाज्या."
            : "Authentic Chulha cooked Pithla Bhakri and organic vegetables served on brass platters.",
      },
      {
        src: "/ChatGPT Image Aug 7, 2026, 04_20_55 PM.png",
        title:
          lang === "mr"
            ? "चांदण्या रात्रीतील कॅम्पेनिंग"
            : "Starlit Glamping Sites",
        categoryKey: "resort",
        category: t.gallery.tabs.resort,
        desc:
          lang === "mr"
            ? "शेकोटी आणि चांदण्या रात्रीच्या सुंदर निवासासाठी सफारी टेंट्स."
            : "Premium safari-style canvas glamping tents set up for cozy fireside nights.",
      },
      {
        src: "/picnic.png",
        title:
          lang === "mr"
            ? "अविस्मरणीय कौटुंबिक सहल"
            : "Unforgettable Family Picnic",
        categoryKey: "guests",
        category: t.gallery.tabs.guests,
        desc:
          lang === "mr"
            ? "वड आणि आंब्याच्या झाडांच्या सावलीत कौटुंबिक चहा व फराळ."
            : "Families gathering under ancient banyan trees for afternoon high tea.",
      },
      {
        src: "/cottages.png",
        title:
          lang === "mr"
            ? "सुंदर कॉटेजेस व निवास"
            : "Luxury Countryside Cottages",
        categoryKey: "resort",
        category: t.gallery.tabs.resort,
        desc:
          lang === "mr"
            ? "लाकडी व दगडी बनावटीचे उबदार कॉटेजेस."
            : "Stone and timber cottages featuring cozy warm lighting and private sitouts.",
      },
      {
        src: "/bullock_cart.png",
        title:
          lang === "mr"
            ? "पारंपरिक बैलगाडी सफारी"
            : "Traditional Farming Trails",
        categoryKey: "activities",
        category: t.gallery.tabs.activities,
        desc:
          lang === "mr"
            ? "ऊस आणि भातशेतीच्या पांदणीतून बैलगाडी सफारी."
            : "A scenic cart ride carrying guests across organic sugarcane and paddy fields.",
      },
    ];
  }, [t, lang]);

  const [activeTabKey, setActiveTabKey] = useState("all");
  const [activeActivityTab, setActiveActivityTab] = useState("all");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLouver, setHoveredLouver] = useState(null);
  const [activeThaliItem, setActiveThaliItem] = useState(0);

  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    visitors: 2,
    package: "family",
  });

  // Scroll detection for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter gallery
  const filteredGallery = galleryItems.filter(
    (item) => activeTabKey === "all" || item.categoryKey === activeTabKey,
  );

  // Handle Form Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit Booking Form
  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert(
        lang === "mr"
          ? "कृपया बुकिंगसाठी सर्व आवश्यक माहिती भरा."
          : "Please fill all mandatory fields to plan your escape.",
      );
      return;
    }

    setBookingSuccess(true);
    setTimeout(() => {
      const packageTitle =
        formData.package === "day"
          ? t.packages.dayPicnic.title
          : formData.package === "family"
            ? t.packages.familyPackage.title
            : formData.package === "group"
              ? t.packages.groupBooking.title
              : t.packages.schoolTrip.title;

      const text =
        lang === "mr"
          ? `नमस्कार बहार पिकनिक पॉईंट! मला बुकिंग करायचे आहे.\n\n` +
            `• नाव: ${formData.name}\n` +
            `• फोन: ${formData.phone}\n` +
            `• तारीख: ${formData.date}\n` +
            `• निवडलेले पॅकेज: ${packageTitle}\n` +
            `• पाहुण्यांची संख्या: ${formData.visitors}\n\n` +
            `कृपया कन्फर्मेशन द्यावे.`
          : `Hello Bahar Picnic Point! I would like to book a luxury nature escape.\n\n` +
            `• Name: ${formData.name}\n` +
            `• Phone: ${formData.phone}\n` +
            `• Date of Arrival: ${formData.date}\n` +
            `• Package Selected: ${packageTitle}\n` +
            `• Number of Visitors: ${formData.visitors}\n\n` +
            `Please confirm availability.`;

      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/919834478065?text=${encodedText}`, "_blank");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-nature-sand selection:bg-nature-gold/30 selection:text-nature-forest antialiased font-poppins">
      {/* ----------------- STICKY NAVBAR ----------------- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 glass-navbar shadow-md"
            : "py-5 bg-gradient-to-b from-black/60 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <Logo
              altText={
                lang === "mr"
                  ? "बहार पिकनिक पॉईंट लोगो"
                  : "Bahar Picnic Point Logo"
              }
              className="h-11 w-auto transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span
                className={`font-sora font-extrabold tracking-wider leading-none text-xl ${isScrolled ? "text-nature-forest" : "text-white"}`}
              >
                BAHAR
              </span>
              <span
                className={`font-outfit font-medium text-xs tracking-widest ${isScrolled ? "text-nature-clay" : "text-nature-gold"}`}
              >
                {t.nav.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {[
              { label: t.nav.home, href: "#home" },
              { label: t.nav.about, href: "#about" },
              { label: t.nav.experiences, href: "#activities" },
              { label: t.nav.dining, href: "#dining" },
              { label: t.nav.gallery, href: "#gallery" },
              { label: t.nav.packages, href: "#packages" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`font-outfit font-medium text-xs md:text-sm tracking-wide transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-nature-gold after:transition-all hover:after:w-full ${
                  isScrolled
                    ? "text-nature-forest/90 hover:text-nature-forest"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Explore Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsMoreMenuOpen(true)}
              onMouseLeave={() => setIsMoreMenuOpen(false)}
            >
              <button
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`font-outfit font-medium text-xs md:text-sm tracking-wide transition-colors duration-300 flex items-center gap-1.5 py-1 ${
                  isScrolled
                    ? "text-nature-forest/90 hover:text-nature-forest"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <span>{t.nav.explore}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isMoreMenuOpen ? "rotate-180 text-nature-gold" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isMoreMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-64 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-nature-forest/10 shadow-2xl z-50 flex flex-col gap-1 text-nature-forest"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-nature-gold px-3 pt-1 pb-1">
                      {t.nav.moreMenu}
                    </span>
                    {[
                      {
                        label: t.nav.venuesStay,
                        href: "#services",
                        icon: Trees,
                      },
                      {
                        label: t.nav.specialEvents,
                        href: "#special-events",
                        icon: PartyPopper,
                      },
                      {
                        label: t.nav.schoolTrips,
                        href: "#school-trips",
                        icon: GraduationCap,
                      },
                      {
                        label: t.nav.womenEmpowerment,
                        href: "#empowerment",
                        icon: UserCheck,
                      },
                      {
                        label: t.nav.honors,
                        href: "#honors",
                        icon: Trophy,
                      },
                      {
                        label: t.nav.community,
                        href: "#community",
                        icon: HeartHandshake,
                      },
                      {
                        label: t.nav.trustedClients,
                        href: "#trusted-clients",
                        icon: Building2,
                      },
                      {
                        label: t.nav.guestReviews,
                        href: "#customer-experience",
                        icon: Star,
                      },
                    ].map((sub) => {
                      const SubIcon = sub.icon;
                      return (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setIsMoreMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium hover:bg-nature-forest hover:text-white transition-colors group/sub"
                        >
                          <SubIcon className="w-3.5 h-3.5 text-nature-gold group-hover/sub:text-nature-gold shrink-0" />
                          <span>{sub.label}</span>
                        </a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop Book Now Button & Language Toggle */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle
              lang={lang}
              setLang={setLang}
              isScrolled={isScrolled}
            />
            <a
              href="#contact"
              className={`font-outfit font-semibold px-6 py-2.5 rounded-full text-xs md:text-sm tracking-wide transition-all duration-300 ${
                isScrolled
                  ? "bg-nature-forest text-white hover:bg-nature-sage hover:shadow-lg shadow-nature-forest/10"
                  : "bg-white text-nature-forest hover:bg-nature-gold hover:text-white hover:shadow-lg shadow-white/10"
              }`}
            >
              {t.nav.bookNow}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X
                className={`w-7 h-7 ${isScrolled ? "text-nature-forest" : "text-white"}`}
              />
            ) : (
              <Menu
                className={`w-7 h-7 ${isScrolled ? "text-nature-forest" : "text-white"}`}
              />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-nature-sand border-b border-nature-beige/40 px-6 pb-6 pt-3 overflow-hidden flex flex-col gap-4 shadow-xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-nature-forest/10">
                <span className="text-xs font-bold text-nature-forest/80 uppercase tracking-wider">
                  {lang === "en" ? "Select Language" : "भाषा निवडा"}
                </span>
                <LanguageToggle
                  lang={lang}
                  setLang={setLang}
                  isScrolled={true}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-nature-clay">
                  Navigation
                </span>
                {[
                  { label: t.nav.home, href: "#home" },
                  { label: t.nav.about, href: "#about" },
                  { label: t.nav.experiences, href: "#activities" },
                  { label: t.nav.dining, href: "#dining" },
                  { label: t.nav.gallery, href: "#gallery" },
                  { label: t.nav.packages, href: "#packages" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-outfit font-medium text-sm text-nature-forest/90 hover:text-nature-gold py-1 border-b border-nature-beige/30"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-nature-beige/40">
                <span className="text-[10px] font-bold uppercase tracking-wider text-nature-gold">
                  {t.nav.explore}
                </span>
                {[
                  { label: t.nav.venuesStay, href: "#services" },
                  { label: t.nav.specialEvents, href: "#special-events" },
                  { label: t.nav.schoolTrips, href: "#school-trips" },
                  { label: t.nav.womenEmpowerment, href: "#empowerment" },
                  { label: t.nav.honors, href: "#honors" },
                  { label: t.nav.community, href: "#community" },
                  { label: t.nav.trustedClients, href: "#trusted-clients" },
                  { label: t.nav.guestReviews, href: "#customer-experience" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-outfit font-medium text-xs text-nature-forest/80 hover:text-nature-gold py-1"
                  >
                    • {item.label}
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center bg-nature-forest text-white font-outfit font-semibold py-3 rounded-full hover:bg-nature-sage transition-all mt-2 text-xs uppercase tracking-wider shadow-md"
              >
                {t.nav.bookNow}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ----------------- 1. HERO SECTION ----------------- */}
      <section
        id="home"
        className="relative h-screen w-full flex flex-col justify-end bg-nature-dark overflow-hidden"
      >
        <LeafParticles />

        <div className="absolute inset-0 flex flex-col lg:flex-row z-0">
          {activeLouvers.map((lov, idx) => {
            const isHovered = hoveredLouver === idx;
            const isAnyHovered = hoveredLouver !== null;
            const isActive = isHovered || (!isAnyHovered && idx === 1);

            return (
              <motion.div
                key={lov.id}
                onMouseEnter={() => setHoveredLouver(idx)}
                onMouseLeave={() => setHoveredLouver(null)}
                onClick={() => setHoveredLouver(idx)}
                animate={{
                  flex: isActive ? 2.5 : 0.8,
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 20,
                }}
                className="relative flex-1 h-full overflow-hidden cursor-pointer border-b lg:border-b-0 lg:border-r border-white/10 group"
              >
                <motion.div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms]"
                  style={{
                    backgroundImage: `url('${lov.image}')`,
                    transform: isActive ? "scale(1.08)" : "scale(1)",
                  }}
                />

                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-black/45"
                      : "bg-black/65 group-hover:bg-black/55"
                  }`}
                />

                <div
                  className={`hidden lg:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-center justify-center pointer-events-none transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="font-outfit font-bold text-xs uppercase tracking-[0.3em] text-white/50 whitespace-nowrap rotate-90 origin-center">
                    {lov.number ? `${lov.number} / ${lov.title}` : lov.title}
                  </span>
                </div>

                <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 lg:p-16 z-10 pt-28 lg:pt-36">
                  {lov.number || lov.label ? (
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : -10,
                      }}
                      className="flex items-center gap-3 text-nature-gold"
                    >
                      {lov.number && (
                        <span className="font-sora font-extrabold text-sm tracking-wider">
                          {lov.number}
                        </span>
                      )}
                      {lov.number && lov.label && (
                        <span className="w-8 h-0.5 bg-nature-gold" />
                      )}
                      {lov.label && (
                        <span className="font-outfit text-xs font-semibold uppercase tracking-widest">
                          {lov.label}
                        </span>
                      )}
                    </motion.div>
                  ) : (
                    <div />
                  )}

                  <div className="space-y-4 max-w-lg">
                    <motion.h2
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : 20,
                      }}
                      transition={{ delay: 0.1 }}
                      className="font-outfit text-3xl sm:text-5xl font-extrabold text-white leading-tight"
                    >
                      {lov.title}
                    </motion.h2>

                    <motion.p
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs sm:text-sm text-nature-sand/80 font-light font-poppins leading-relaxed"
                    >
                      {lov.desc}
                    </motion.p>
                  </div>

                  <div className="text-left text-white/30 text-xs font-poppins font-medium">
                    Bahar Picnic Point / Countryside Resort
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ----------------- 2. ABOUT & FOUNDERS STORY ----------------- */}
      <section
        id="about"
        data-section="founders"
        className="py-24 relative overflow-hidden bg-forest-glow"
      >
        <LeafCornerTL />
        <BotanicalCornerBR />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="col-span-8 overflow-hidden rounded-3xl aspect-[4/5] shadow-2xl border-4 border-white relative group"
                >
                  <img
                    src="/ChatGPT Image Aug 7, 2026, 04_53_42 PM.png"
                    alt="Bahar Picnic Point resort"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="bg-nature-gold text-nature-forest text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-1 inline-block">
                        Founders Journey
                      </span>
                      <h4 className="font-sora font-extrabold text-lg">
                        {t.about.foundersNames}
                      </h4>
                    </div>
                  </div>
                </motion.div>

                <div className="col-span-4 flex flex-col gap-4 justify-between">
                  <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="overflow-hidden rounded-3xl aspect-square shadow-xl border-4 border-white"
                  >
                    <img
                      src="/ChatGPT Image Aug 7, 2026, 06_05_22 PM.png"
                      alt="Family picnic memories"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="overflow-hidden rounded-3xl aspect-square shadow-xl border-4 border-white"
                  >
                    <img
                      src="/ChatGPT Image Aug 7, 2026, 06_08_04 PM.png"
                      alt="Bullock cart ride"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </motion.div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-2 bg-nature-forest text-white p-5 rounded-3xl shadow-2xl border-4 border-white max-w-xs z-20">
                <p className="font-outfit text-xs italic font-medium leading-snug text-nature-sand">
                  "{t.about.cardQuote}"
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.2em] block mb-2">
                  {t.about.tagline}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest leading-tight font-sora">
                  {t.about.subtitle}
                </h2>
              </div>

              <div className="p-6 rounded-2xl bg-white/80 border border-nature-gold/30 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-nature-gold/20 flex items-center justify-center text-nature-forest shrink-0 font-bold font-sora">
                    ३
                  </div>
                  <div>
                    <h3 className="font-sora font-extrabold text-lg text-nature-forest">
                      {t.about.foundersNames}
                    </h3>
                    <p className="text-xs text-nature-clay font-medium">
                      {t.about.foundersRole}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-poppins text-nature-forest/90 leading-relaxed font-medium">
                  "{t.about.quote}"
                </p>
              </div>

              <div className="space-y-4 text-nature-forest/80 font-poppins leading-relaxed text-justify text-sm">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>

              <div className="grid grid-cols-2 gap-8 border-t border-nature-beige/60 pt-8">
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="50000" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    {t.about.counter1Label}
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="20" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    {t.about.counter2Label}
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="45" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    {t.about.counter3Label}
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="100" suffix="%" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    {t.about.counter4Label}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 2B. OUR VISION SECTION ----------------- */}
      <section
        id="vision"
        className="py-24 bg-nature-mint/30 relative overflow-hidden"
      >
        <LeafCornerTR />
        <LeafCornerBL />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nature-forest/5 border border-nature-forest/10 mb-4">
              <Compass className="w-4 h-4 text-nature-gold" />
              <span className="font-outfit text-xs font-bold text-nature-forest uppercase tracking-widest">
                {t.vision.badge}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4 font-sora">
              {t.vision.title}
            </h2>
            <p className="text-nature-forest/85 font-semibold text-lg md:text-xl font-poppins">
              "{t.vision.subtitle}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activeVisionPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-3xl border border-white/60 shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-nature-forest to-nature-emerald text-white flex items-center justify-center shadow-md">
                      <IconComp className="w-7 h-7 text-nature-gold" />
                    </div>
                    <div>
                      <h3 className="font-sora font-extrabold text-xl text-nature-forest">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs text-nature-forest/75 font-poppins leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-nature-beige/50 flex items-center gap-2 text-[10px] font-bold text-nature-forest uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-nature-gold" />{" "}
                    {t.vision.commitment}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------- 2E. VENUES & SERVICES ----------------- */}
      <section
        id="services"
        className="py-24 bg-nature-mint/45 relative overflow-hidden"
      >
        <BotanicalCornerTL />
        <LeafCornerBR />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Venue Descriptions */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.25em] block">
                {t.venues.badge || "OUR EXCLUSIVE VENUES"}
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest font-sora leading-tight">
                {t.venues.title || "Staycation & Day Picnic Venues"}
              </h2>
              <p className="text-sm text-nature-forest/80 font-poppins leading-relaxed">
                {t.venues.subtitle ||
                  "Choose between private staycation villas or open-air rustic day picnic spaces - crafted for relaxation, celebration & connection."}
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 border border-nature-beige/80 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                    <Home className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-sm text-nature-forest">
                      {lang === "mr"
                        ? "खाजगी स्टेकेशन व्हिला"
                        : "Private Staycation Villas"}
                    </h4>
                    <p className="text-xs text-nature-forest/75 font-poppins mt-0.5">
                      {lang === "mr"
                        ? "निसर्गरम्य वातावरण आणि सर्व सोयींनी युक्त कौटुंबिक मुक्काम."
                        : "Comfortable stays with modern amenities and scenic countryside views."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 border border-nature-beige/80 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                    <Sun className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-sora font-bold text-sm text-nature-forest">
                      {lang === "mr"
                        ? "मोकळ्या हवेतील डे पिकनिक"
                        : "Open-Air Day Picnic Spaces"}
                    </h4>
                    <p className="text-xs text-nature-forest/75 font-poppins mt-0.5">
                      {lang === "mr"
                        ? "हिरवेगार लॉन, सावलीतील बैठका आणि मनसोक्त खेळ."
                        : "Shaded seating, vast lawns, and fun activities for the perfect day out."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-nature-forest hover:bg-nature-sage text-white font-outfit font-bold py-3.5 px-7 rounded-full transition-all shadow-lg text-xs tracking-wider uppercase"
                >
                  <span>
                    {lang === "mr" ? "सर्व स्थाने पहा" : "View All Venues"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Carousel Cards Slider */}
            <div className="lg:col-span-7 relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    tag: "STAYCATION",
                    tagColor: "bg-emerald-600 text-white",
                    title: "Anandvan Villa",
                    desc:
                      lang === "mr"
                        ? "शांत कौटुंबिक मुक्काम, खाजगी लॉन व शेकोटी."
                        : "Peaceful family stay with private lawn, bonfire & scenic views.",
                    img: "/baharimages/WhatsApp Image 2026-05-19 at 11.02.50 AM.jpeg",
                  },
                  {
                    tag: "DAY PICNIC",
                    tagColor: "bg-nature-forest text-white",
                    title: "Green Meadows",
                    desc:
                      lang === "mr"
                        ? "मोकळे हिरवेगार मैदान, खेळ व उत्सवांसाठी उत्तम."
                        : "Spacious open lawn for group games, celebrations & events.",
                    img: "/baharimages/WhatsApp Image 2026-05-19 at 11.03.16 AM.jpeg",
                  },
                  {
                    tag: "THEMED EXPERIENCE",
                    tagColor: "bg-teal-700 text-white",
                    title: "Bamboo Retreat",
                    desc:
                      lang === "mr"
                        ? "अद्वितीय बांबू वास्तुकला व सुंदर फोटो पॉईंट्स."
                        : "Unique bamboo setup with cozy ambience & photo points.",
                    img: "/baharimages/WhatsApp Image 2026-05-19 at 11.02.58 AM.jpeg",
                  },
                ].map((venue, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="rounded-[32px] overflow-hidden shadow-xl border border-white/60 bg-white flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="h-48 relative overflow-hidden">
                      <img
                        src={venue.img}
                        alt={venue.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div
                        className={`absolute top-4 left-4 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md ${venue.tagColor}`}
                      >
                        {venue.tag}
                      </div>
                    </div>
                    <div className="p-5 bg-nature-forest text-white flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-sora font-extrabold text-lg text-white">
                          {venue.title}
                        </h3>
                        <p className="text-xs text-nature-sand/80 font-poppins mt-1 line-clamp-2">
                          {venue.desc}
                        </p>
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-gold hover:text-white transition-colors pt-2 border-t border-white/10"
                      >
                        <span>
                          {lang === "mr"
                            ? "विस्तृत माहिती →"
                            : "View Details →"}
                        </span>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 2F. SPECIAL INITIATIVES SECTION ----------------- */}
      <section
        id="special-events"
        className="py-24 bg-nature-dark text-white relative overflow-hidden"
      >
        <LeafCornerTL isDark={true} />
        <LeafCornerBR isDark={true} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-emerald-950/80 border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Title & Subtitle */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.25em] block">
                    {lang === "mr"
                      ? "समाजासाठी विशेष उपक्रम"
                      : "MAKING A DIFFERENCE"}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-white font-sora leading-tight">
                    {lang === "mr"
                      ? "बहार विशेष उपक्रम"
                      : "Bahar Special Initiatives"}
                  </h2>
                  <p className="text-xs sm:text-sm text-nature-sand/80 font-poppins leading-relaxed">
                    {lang === "mr"
                      ? "परंपरांचा आदर, समुदाय सक्षमीकरण आणि वर्षभर अनमोल अनुभव."
                      : "We celebrate traditions, empower communities, and create meaningful experiences all year round."}
                  </p>
                </div>
                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-outfit font-bold py-3 px-6 rounded-full text-xs tracking-wider transition-all"
                  >
                    <span>
                      {lang === "mr"
                        ? "सर्व उपक्रम पहा"
                        : "Explore All Initiatives"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Middle Column: Impact So Far */}
              <div className="lg:col-span-3 bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col justify-between space-y-6">
                <span className="text-[10px] font-extrabold text-nature-gold uppercase tracking-widest block">
                  {lang === "mr" ? "आतापर्यंतचा प्रभाव" : "IMPACT SO FAR"}
                </span>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-nature-gold flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sora font-extrabold text-base text-white">
                        50,000+
                      </h4>
                      <p className="text-[10px] text-nature-sand/70 uppercase font-semibold">
                        {lang === "mr" ? "आनंदी पर्यटक" : "Happy Visitors"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-nature-gold flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sora font-extrabold text-base text-white">
                        45+
                      </h4>
                      <p className="text-[10px] text-nature-sand/70 uppercase font-semibold">
                        {lang === "mr" ? "शालेय सहली" : "School Picnics Hosted"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-nature-gold flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sora font-extrabold text-base text-white">
                        20+
                      </h4>
                      <p className="text-[10px] text-nature-sand/70 uppercase font-semibold">
                        {lang === "mr"
                          ? "आयोजित उपक्रम"
                          : "Activities Organized"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/10 text-nature-gold flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sora font-extrabold text-base text-white">
                        100%
                      </h4>
                      <p className="text-[10px] text-nature-sand/70 uppercase font-semibold">
                        {lang === "mr"
                          ? "महिला कर्मचारी वर्ग"
                          : "Women Managed Staff"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 4 Initiatives Cards */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Flame,
                    title:
                      lang === "mr"
                        ? "पारंपरिक हुरडा पार्टी"
                        : "Hurda Party Special",
                    desc:
                      lang === "mr"
                        ? "गोड ताजा हुरडा, शेकोटी आणि हिवाळी गावरान मेजवानी."
                        : "Enjoy sweet fresh Hurda, bonfire nights & rural winter vibes.",
                  },
                  {
                    icon: Heart,
                    title:
                      lang === "mr"
                        ? "महिला दिन विशेष"
                        : "Women's Day Celebrations",
                    desc:
                      lang === "mr"
                        ? "महिला भगिनींचा सन्मान, खेळ आणि विशेष कार्यक्रम."
                        : "Honoring rural women with games, gifts & special activities.",
                  },
                  {
                    icon: GraduationCap,
                    title:
                      lang === "mr"
                        ? "शालेय सहली व उपक्रम"
                        : "School Learning Tours",
                    desc:
                      lang === "mr"
                        ? "सेंद्रिय शेती, गोठा भेट आणि कृतीतून शिक्षण."
                        : "Educational farm visits, activity-based learning & nature education.",
                  },
                  {
                    icon: Sparkles,
                    title:
                      lang === "mr"
                        ? "सण व उत्सव सोहळा"
                        : "Festival Celebrations",
                    desc:
                      lang === "mr"
                        ? "पारंपरिक पद्धतीने सण व सांस्कृतिक कार्यक्रमांचा आनंद."
                        : "Celebrate festivals with traditions, food & cultural performances.",
                  },
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-nature-gold/40 p-5 rounded-3xl transition-all duration-300 flex flex-col justify-between space-y-3 group"
                    >
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-2xl bg-white/10 text-nature-gold flex items-center justify-center group-hover:scale-110 transition-transform">
                          <ItemIcon className="w-5 h-5" />
                        </div>
                        <h3 className="font-sora font-extrabold text-sm text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-nature-sand/70 font-poppins leading-relaxed line-clamp-3">
                          {item.desc}
                        </p>
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-gold hover:text-white transition-colors pt-2 border-t border-white/10"
                      >
                        <span>
                          {lang === "mr" ? "अधिक माहिती →" : "Learn More →"}
                        </span>
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 2G. SCHOOL TRIPS ----------------- */}
      <section
        id="school-trips"
        className="py-24 bg-nature-sand relative overflow-hidden"
      >
        <LeafCornerTR />
        <LeafCornerBL />
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-nature-forest to-nature-dark rounded-[40px] p-8 md:p-14 text-white shadow-2xl border-4 border-white relative overflow-hidden">
            <GraduationCap className="absolute -right-10 -bottom-10 w-80 h-80 text-white/5 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nature-gold/20 text-nature-gold border border-nature-gold/30 text-xs font-bold uppercase tracking-widest">
                  <GraduationCap className="w-4 h-4" /> {t.schoolTrips.badge}
                </span>

                <h2 className="font-sora font-extrabold text-3xl md:text-5xl leading-tight">
                  {t.schoolTrips.title}
                </h2>

                <p className="text-xl font-bold text-nature-gold font-outfit">
                  "{t.schoolTrips.subtitle}"
                </p>

                <p className="text-xs md:text-sm text-nature-sand/80 leading-relaxed font-poppins text-justify max-w-2xl">
                  {t.schoolTrips.desc}
                </p>

                <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
                  <span className="font-sora font-extrabold text-3xl text-nature-gold">
                    ४५+
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    {t.schoolTrips.counterText}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <a
                  href="#contact"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      package: "school",
                      visitors: 30,
                    }))
                  }
                  className="w-full text-center bg-nature-gold hover:bg-nature-sunlight text-nature-forest font-outfit font-extrabold py-4 rounded-2xl transition-all shadow-xl text-xs uppercase tracking-wider"
                >
                  {t.schoolTrips.bookBtn}
                </a>
                <p className="text-[10px] text-center text-nature-sand/60">
                  {t.schoolTrips.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 3. ACTIVITIES SECTION ----------------- */}
      <section
        id="activities"
        className="py-24 bg-[#f6f9f6] relative overflow-hidden"
      >
        <BotanicalCornerTL />
        <BotanicalCornerBR />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-100/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-100/30 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header matching user mockup */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 mb-4 shadow-sm">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span className="font-outfit text-xs font-extrabold uppercase tracking-widest">
                {lang === "mr" ? "मनोरंजन आणि खेळ" : "RECREATION & PLAY"}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-emerald-950 font-sora mb-3 leading-tight flex items-center justify-center gap-2">
              <span>{lang === "mr" ? "बहार विशेष कृषी पर्यटन उपक्रम" : "Curated Agrotourism Activities"}</span>
              <span className="text-emerald-600">🍃</span>
            </h2>
            <p className="text-emerald-900/75 font-poppins text-sm md:text-base leading-relaxed">
              {lang === "mr"
                ? "तुमच्या कुटुंबाला निसर्ग आणि ग्रामीण संस्कृतीशी जोडण्यासाठी डिझाइन केलेले खास उपक्रम."
                : "Explore a handpicked list of outdoor activities designed to reconnect your family with farm life and provide blissful relaxation."}
            </p>
          </div>

          {/* Filtering Tabs Row matching user mockup */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            {[
              { id: "all", label: lang === "mr" ? "सर्व उपक्रम" : "All Experiences", icon: LayoutGrid },
              { id: "agrotourism", label: lang === "mr" ? "कृषी पर्यटन" : "Agrotourism", icon: Sprout },
              { id: "adventure-fun", label: lang === "mr" ? "एडव्हेंचर व मज्जा" : "Adventure & Fun", icon: Sparkles },
              { id: "relaxation", label: lang === "mr" ? "रिलॅक्सेशन" : "Relaxation", icon: Waves },
              { id: "family-kids", label: lang === "mr" ? "फैमिली व किड्स" : "Family & Kids", icon: Users },
            ].map((tab) => {
              const isActive = activeActivityTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveActivityTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full font-outfit font-bold text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 border shadow-sm cursor-pointer ${
                    isActive
                      ? "bg-emerald-950 text-white border-emerald-950 shadow-lg scale-105"
                      : "bg-white text-emerald-900/80 hover:bg-emerald-50 border-emerald-900/10 hover:border-emerald-900/20"
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isActive ? "text-white" : "text-emerald-700"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid matching user mockup */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {activeActivities
                .filter(
                  (act) =>
                    activeActivityTab === "all" ||
                    act.categories.includes(activeActivityTab),
                )
                .map((act, idx) => {
                  const CardIcon = act.icon;
                  const tagBg =
                    act.tag === "Best Seller"
                      ? "bg-emerald-600"
                      : act.tag === "Eco Friendly"
                      ? "bg-emerald-600"
                      : act.tag === "Heritage"
                      ? "bg-emerald-800"
                      : "bg-teal-600";

                  const categoryLabel =
                    act.categories[0] === "adventure-fun"
                      ? "ADVENTURE & FUN"
                      : act.categories[0] === "relaxation"
                      ? "RELAXATION"
                      : "AGROTOURISM";

                  return (
                    <motion.div
                      layout
                      key={act.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="rounded-[28px] overflow-hidden bg-white shadow-xl border border-emerald-900/10 flex flex-col h-full hover:-translate-y-2.5 transition-all duration-500 group relative cursor-pointer"
                      onClick={() => setSelectedActivity(act)}
                    >
                      {/* Top Image Portion */}
                      <div className="h-64 sm:h-72 w-full relative overflow-hidden">
                        <img
                          src={act.image}
                          alt={act.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        {/* Top Left Glass Badge */}
                        <div className="absolute top-4 left-4 z-20">
                          <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold uppercase text-emerald-950 tracking-wider flex items-center gap-1.5 shadow-sm border border-white/60">
                            <CardIcon className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{categoryLabel}</span>
                          </div>
                        </div>

                        {/* Top Right Tag Badge */}
                        {act.tag && (
                          <div className="absolute top-4 right-4 z-20">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-md text-white ${tagBg}`}
                            >
                              {act.tag}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Bottom White Card Content */}
                      <div className="bg-[#fbfcfb] p-6 pt-7 rounded-t-[28px] -mt-6 relative z-10 flex-1 flex flex-col justify-between text-center border-t border-emerald-900/5">
                        {/* Floating Center Circular Icon */}
                        <div className="-mt-12 mx-auto w-12 h-12 rounded-full bg-white border-2 border-emerald-100 text-emerald-700 shadow-md flex items-center justify-center shrink-0">
                          <CardIcon className="w-6 h-6" />
                        </div>

                        {/* Title */}
                        <h3 className="font-sora font-extrabold text-xl text-emerald-950 mt-2 mb-2">
                          {act.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-emerald-900/75 font-poppins leading-relaxed mb-6 flex-1">
                          {act.description}
                        </p>

                        {/* Footer Pill Tags */}
                        <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between text-[11px] text-emerald-900/80 font-semibold">
                          <span className="flex items-center gap-1 bg-emerald-50/90 border border-emerald-100 px-2.5 py-1 rounded-full">
                            <Users className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{act.bestFor}</span>
                          </span>
                          <span className="flex items-center gap-1 bg-emerald-50/90 border border-emerald-100 px-2.5 py-1 rounded-full">
                            <Smile className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{lang === "mr" ? "सर्व वयोगट" : "All Ages"}</span>
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Horizontal Highlights Bar matching user mockup */}
          <div className="bg-white/95 backdrop-blur-xl rounded-full p-4 px-8 shadow-xl border border-emerald-900/10 max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 mt-12 text-xs font-bold text-emerald-950">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </div>
              <span>{lang === "mr" ? "अस्सल ग्रामीण अनुभव" : "Authentic Rural Experiences"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>{lang === "mr" ? "सुरक्षित व कौटुंबिक" : "Safe & Family Friendly"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <span>{lang === "mr" ? "सेंद्रिय व शाश्वत" : "Eco-conscious & Sustainable"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Heart className="w-4 h-4" />
              </div>
              <span>{lang === "mr" ? "अविस्मरणीय आठवणी" : "Memorable Getaways"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Headphones className="w-4 h-4" />
              </div>
              <span>{lang === "mr" ? "स्थानिक मार्गदर्शन" : "Guided by Local Experts"}</span>
            </div>
          </div>

          {/* Modal Overlay */}
          <AnimatePresence>
            {selectedActivity && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
                onClick={() => setSelectedActivity(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="bg-nature-sand border border-white/30 rounded-[36px] max-w-4xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] md:max-h-none md:h-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedActivity(null)}
                    className="absolute top-6 right-6 text-white hover:text-nature-gold p-2 bg-black/30 hover:bg-black/50 rounded-full transition-all duration-300 z-50 backdrop-blur-sm border border-white/10"
                    aria-label="Close details"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="w-full md:w-1/2 min-h-[250px] md:min-h-[500px] relative overflow-hidden flex flex-col justify-end">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${selectedActivity.image}')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nature-forest via-nature-forest/40 to-transparent z-10" />

                    <div className="relative z-20 p-8 text-white">
                      <span className="inline-block bg-nature-gold text-nature-forest text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full mb-3 shadow-md">
                        {selectedActivity.tag || "Activity"}
                      </span>
                      <h4 className="font-sora font-extrabold text-2xl leading-tight">
                        {selectedActivity.title}
                      </h4>
                    </div>
                  </div>

                  <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-between bg-white overflow-y-auto max-h-[60vh] md:max-h-[600px]">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-nature-mint text-nature-forest flex items-center justify-center shrink-0 shadow-sm">
                          {React.createElement(selectedActivity.icon, {
                            className: "w-6 h-6 text-nature-forest",
                          })}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-nature-gold uppercase tracking-wider block">
                            {t.activities.badge}
                          </span>
                          <span className="text-sm font-semibold text-nature-forest capitalize">
                            {selectedActivity.title}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-nature-forest/80 font-poppins leading-relaxed text-justify">
                        {selectedActivity.description}
                      </p>

                      <div>
                        <span className="font-outfit font-extrabold text-xs text-nature-forest uppercase tracking-widest mb-3 block">
                          {t.activities.modalHighlights}
                        </span>
                        <ul className="space-y-2">
                          {selectedActivity.details.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <Check className="w-4 h-4 text-nature-gold shrink-0 mt-0.5" />
                              <span className="text-xs text-nature-forest/90 font-poppins">
                                {h}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-nature-beige/40">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-nature-gold" />{" "}
                            {t.activities.modalTiming}
                          </span>
                          <span className="text-xs font-semibold text-nature-forest leading-tight">
                            {selectedActivity.timing}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-nature-gold" />{" "}
                            {t.activities.modalBestFor}
                          </span>
                          <span className="text-xs font-semibold text-nature-forest leading-tight">
                            {selectedActivity.bestFor}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 col-span-2">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-nature-gold" />{" "}
                            {t.activities.modalWhatToBring}
                          </span>
                          <span className="text-xs text-nature-forest/80 font-poppins leading-tight">
                            {selectedActivity.details.whatToBring}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 col-span-2">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5 text-nature-gold" />{" "}
                            {t.activities.modalSafety}
                          </span>
                          <span className="text-xs text-nature-forest/80 font-poppins leading-tight">
                            {selectedActivity.details.safety}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-nature-beige/40">
                      <button
                        onClick={() => {
                          setSelectedActivity(null);
                          const target = document.getElementById("contact");
                          if (target) {
                            target.scrollIntoView({ behavior: "smooth" });
                          }
                          setFormData((prev) => ({
                            ...prev,
                            package:
                              selectedActivity.id === "swimming-pool" ||
                              selectedActivity.id === "rain-dance"
                                ? "day"
                                : selectedActivity.id === "camping"
                                  ? "family"
                                  : prev.package,
                          }));
                        }}
                        className="w-full bg-nature-forest hover:bg-nature-sage text-white font-outfit font-extrabold py-3 rounded-full text-center transition-colors flex items-center justify-center gap-2 shadow-lg shadow-nature-forest/15"
                      >
                        <span>{t.activities.modalBookBtn}</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ----------------- 4. GALLERY SECTION ----------------- */}
      <section
        id="gallery"
        className="py-24 bg-nature-sand relative overflow-hidden"
      >
        <LeafCornerTR />
        <LeafCornerBL />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
              {t.gallery.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              {t.gallery.title}
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {Object.entries(t.gallery.tabs).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTabKey(key)}
                className={`px-6 py-2.5 rounded-full font-outfit font-semibold text-sm transition-all duration-300 ${
                  activeTabKey === key
                    ? "bg-nature-forest text-white shadow-lg shadow-nature-forest/10"
                    : "bg-nature-beige/40 text-nature-forest hover:bg-nature-beige/80"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence>
              {filteredGallery.map((item, idx) => (
                <motion.div
                  layout
                  key={item.src}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="break-inside-avoid relative overflow-hidden rounded-3xl cursor-pointer group shadow-md border-2 border-white mb-6"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full object-cover h-auto rounded-3xl transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-nature-gold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="font-outfit font-bold text-white text-lg leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-white/80 mt-1 font-light line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] lightbox-overlay flex items-center justify-center p-4 md:p-12"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-white hover:text-nature-gold p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 z-50"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative w-full max-w-5xl flex flex-col md:flex-row bg-nature-dark rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <div className="w-full md:w-2/3 h-[50vh] md:h-[70vh] bg-black/80 flex items-center justify-center relative">
                  <img
                    src={filteredGallery[lightboxIndex].src}
                    alt={filteredGallery[lightboxIndex].title}
                    className="max-w-full max-h-full object-contain"
                  />

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGallery.length) %
                          filteredGallery.length,
                      );
                    }}
                    className="absolute left-4 p-3 rounded-full bg-black/40 hover:bg-black/75 text-white hover:text-nature-gold transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredGallery.length,
                      );
                    }}
                    className="absolute right-4 p-3 rounded-full bg-black/40 hover:bg-black/75 text-white hover:text-nature-gold transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                <div className="w-full md:w-1/3 p-8 flex flex-col justify-between bg-nature-dark text-nature-sand">
                  <div>
                    <span className="inline-block bg-nature-forest text-nature-lightgreen text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                      {filteredGallery[lightboxIndex].category}
                    </span>
                    <h3 className="font-outfit font-extrabold text-2xl mb-4 leading-tight">
                      {filteredGallery[lightboxIndex].title}
                    </h3>
                    <p className="text-sm font-light text-nature-sand/75 leading-relaxed text-justify">
                      {filteredGallery[lightboxIndex].desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-nature-sand/50">
                    <span>Bahar Picnic Point</span>
                    <span className="font-semibold text-nature-gold">
                      {lightboxIndex + 1} / {filteredGallery.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ----------------- 5. WHY CHOOSE US ----------------- */}
      <section
        id="why-us"
        className="py-24 bg-gradient-to-b from-nature-sand/60 via-nature-mint/30 to-nature-sand/60 relative overflow-hidden"
      >
        <LeafCornerTL />
        <LeafCornerBR />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 font-outfit text-xs font-bold uppercase tracking-widest shadow-sm">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span>{t.whyUs.badge}</span>
              <Sprout className="w-4 h-4 text-emerald-600" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest font-sora tracking-tight leading-tight">
              {t.whyUs.title}
            </h2>
            <p className="text-nature-forest/75 font-poppins text-sm md:text-base max-w-2xl mx-auto">
              {t.whyUs.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {[
              {
                icon: Sprout,
                title: t.whyUs.f1Title,
                desc: t.whyUs.f1Desc,
              },
              {
                icon: Utensils,
                title: t.whyUs.f2Title,
                desc: t.whyUs.f2Desc,
              },
              {
                icon: UserCheck,
                title: t.whyUs.f3Title,
                desc: t.whyUs.f3Desc,
              },
              {
                icon: ShieldCheck,
                title: t.whyUs.f4Title,
                desc: t.whyUs.f4Desc,
              },
              {
                icon: Users,
                title: t.whyUs.f5Title,
                desc: t.whyUs.f5Desc,
              },
              {
                icon: HeartHandshake,
                title: t.whyUs.f6Title,
                desc: t.whyUs.f6Desc,
              },
            ].map((card, idx) => {
              const CardIcon = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-nature-beige/80 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between text-center space-y-4 group"
                >
                  <div className="space-y-3 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                      <CardIcon className="w-7 h-7" />
                    </div>
                    <h3 className="font-sora font-extrabold text-base text-nature-forest leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-nature-forest/75 font-poppins leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------- 6. SATVIK DINING ----------------- */}
      <section
        id="dining"
        className="py-24 bg-nature-dark text-nature-sand relative overflow-hidden"
      >
        <LeafCornerTL isDark={true} />
        <LeafCornerBR isDark={true} />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-nature-orange/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-nature-gold/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.2em] flex items-center gap-2">
                <Flame className="w-4 h-4 text-nature-orange animate-pulse" />{" "}
                {t.dining.badge}
              </span>
              <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                {t.dining.title}
              </h2>

              <p className="text-lg font-bold text-nature-gold font-sora">
                "{t.dining.quote1}"
              </p>

              <p className="text-sm text-nature-sand/70 font-light leading-relaxed text-justify">
                {t.dining.p1}
              </p>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-nature-gold font-sora text-sm font-semibold">
                "{t.dining.quote2}"
              </div>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: t.dining.h1Title,
                    desc: t.dining.h1Desc,
                  },
                  {
                    title: t.dining.h2Title,
                    desc: t.dining.h2Desc,
                  },
                  {
                    title: t.dining.h3Title,
                    desc: t.dining.h3Desc,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-nature-gold/10 flex items-center justify-center text-nature-gold shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-sm text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-nature-sand/65">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Thali Explorer */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div className="glass-card-dark p-6 sm:p-8 rounded-[32px] border border-white/10 shadow-2xl relative">
                <div className="absolute top-6 right-8 text-nature-gold flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider">
                  <Sparkles className="w-3 h-3 text-nature-gold" /> Menu
                </div>

                <h3 className="font-sora font-extrabold text-xl text-white mb-6">
                  {t.dining.thaliTitle}
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {activeThaliItems.map((item, idx) => {
                    const IconComp = item.icon;
                    const isSelected = activeThaliItem === idx;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveThaliItem(idx)}
                        className={`p-4 rounded-2xl border text-center transition-all focus:outline-none flex flex-col items-center justify-center gap-2 ${
                          isSelected
                            ? "bg-nature-gold text-nature-forest border-nature-gold shadow-lg shadow-nature-gold/10"
                            : "bg-white/5 text-nature-sand border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isSelected
                              ? "bg-nature-forest text-nature-gold"
                              : "bg-white/5 text-nature-gold"
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="font-outfit font-extrabold text-xs uppercase tracking-wider block">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeThaliItem}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <h4 className="font-sora font-extrabold text-lg text-white">
                        {activeThaliItems[activeThaliItem]?.name}
                      </h4>
                      <span className="text-[10px] font-bold text-nature-gold uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        {t.dining.thaliTag}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-nature-sand/85 font-light leading-relaxed">
                      {activeThaliItems[activeThaliItem]?.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                      <div>
                        <span className="text-[10px] text-nature-gold uppercase font-bold block mb-1">
                          {t.dining.prepMethod}
                        </span>
                        <span className="text-nature-sand/75">
                          {activeThaliItems[activeThaliItem]?.method}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-nature-gold uppercase font-bold block mb-1">
                          {t.dining.sourcing}
                        </span>
                        <span className="text-nature-sand/75">
                          {activeThaliItems[activeThaliItem]?.sourcing}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-nature-forest/30 border border-nature-forest/50 rounded-[24px]">
                <div className="text-left text-xs">
                  <span className="text-white font-bold block">
                    {t.dining.readyFeast}
                  </span>
                  <span className="text-nature-sand/65">
                    {t.dining.readyFeastDesc}
                  </span>
                </div>
                <a
                  href="#contact"
                  className="w-full sm:w-auto bg-nature-gold hover:bg-nature-sunlight text-nature-forest font-outfit font-bold px-6 py-3 rounded-xl transition-all duration-300 text-xs text-center tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <span>{t.dining.reserveTable}</span>
                  <ArrowRight className="w-4 h-4 text-nature-forest" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 6B. COMMUNITY OFFERS ----------------- */}
      <section
        id="community"
        className="py-24 bg-nature-mint/30 relative overflow-hidden"
      >
        <LeafCornerTL />
        <BotanicalCornerBR />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.2em] block mb-2">
              {t.community.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest font-sora mb-4">
              {t.community.title}
            </h2>
            <p className="text-nature-forest/75 font-light text-base">
              {t.community.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* OUR GIVES */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-[36px] border border-emerald-500/30 shadow-xl space-y-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                    <Gift className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-sora font-extrabold text-2xl text-nature-forest">
                      {t.community.givesTitle}
                    </h3>
                    <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider">
                      {t.community.givesSub}
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {t.community.givesList.map((give, idx) => (
                    <li
                      key={idx}
                      className="p-4 rounded-2xl bg-white border border-nature-beige/60 shadow-sm flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-sora font-bold text-xs text-nature-forest leading-relaxed">
                        {give}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-nature-beige">
                <span className="text-[10px] text-nature-clay uppercase font-bold tracking-wider">
                  {t.community.givesFooter}
                </span>
              </div>
            </motion.div>

            {/* OUR ASKS */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-[36px] border border-amber-500/30 shadow-xl space-y-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-nature-gold text-nature-forest flex items-center justify-center shadow-md font-bold">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-sora font-extrabold text-2xl text-nature-forest">
                      {t.community.asksTitle}
                    </h3>
                    <p className="text-xs text-nature-gold font-bold uppercase tracking-wider">
                      {t.community.asksSub}
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {t.community.asksList.map((ask, idx) => (
                    <li
                      key={idx}
                      className="p-4 rounded-2xl bg-white border border-nature-beige/60 shadow-sm flex items-start gap-3"
                    >
                      <Sparkles className="w-5 h-5 text-nature-gold shrink-0 mt-0.5" />
                      <span className="font-sora font-bold text-xs text-nature-forest leading-relaxed">
                        {ask}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-nature-beige">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-nature-forest hover:text-nature-gold transition-colors uppercase tracking-wider"
                >
                  <span>{t.community.asksFooter}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 5A. WOMEN EMPOWERMENT SECTION ----------------- */}
      <section
        id="empowerment"
        className="py-24 bg-nature-sand relative overflow-hidden"
      >
        <BotanicalCornerTL />
        <LeafCornerBR />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-700">
                <UserCheck className="w-4 h-4" />
                <span className="font-outfit text-xs font-bold uppercase tracking-widest">
                  {t.womenEmpowerment.badge}
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest font-sora leading-tight">
                {t.womenEmpowerment.title}
              </h2>

              <p className="text-lg font-semibold text-nature-gold font-outfit uppercase tracking-wider">
                "{t.womenEmpowerment.subtitle}"
              </p>

              <p className="text-sm text-nature-forest/80 font-poppins leading-relaxed text-justify">
                {t.womenEmpowerment.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {t.womenEmpowerment.points.map((pt, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white border border-nature-beige/60 shadow-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-nature-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-sora font-extrabold text-xs text-nature-forest">
                        {pt.title}
                      </h4>
                      <p className="text-[10px] text-nature-clay font-medium mt-0.5">
                        {pt.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[36px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] group">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.02.44 AM (1).jpeg"
                  alt="Women Empowerment at Bahar Picnic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nature-forest/90 via-nature-forest/30 to-transparent flex flex-col justify-end p-8 text-white">
                  <span className="bg-nature-gold text-nature-forest text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-2 self-start">
                    {t.womenEmpowerment.cardBadge}
                  </span>
                  <h3 className="font-sora font-extrabold text-2xl">
                    {t.womenEmpowerment.cardTitle}
                  </h3>
                  <p className="text-xs text-nature-sand/80 mt-1 font-poppins">
                    {t.womenEmpowerment.cardDesc}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 5B. TRUSTED CLIENTS & PARTNERS ----------------- */}
      <section
        id="trusted-clients"
        className="py-24 bg-nature-sand relative overflow-hidden border-t border-nature-beige/60"
      >
        <LeafCornerTR />
        <LeafCornerBL />
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.25em] block mb-2">
            {t.trustedClients.badge}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest font-sora">
            {t.trustedClients.title}
          </h2>
          <p className="text-nature-forest/75 text-sm max-w-xl mx-auto mt-2">
            {t.trustedClients.subtitle}
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {baseTrustedClients.map((client, idx) => {
              const displayName =
                client.key === "msedcl"
                  ? lang === "mr"
                    ? client.nameMr
                    : client.nameEn
                  : client.name;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  className={`p-4 rounded-2xl border ${client.color} shadow-sm flex flex-col items-center justify-center text-center gap-1.5 hover:scale-105 transition-transform duration-300 backdrop-blur-sm`}
                >
                  <Building2 className="w-5 h-5 opacity-70" />
                  <span className="font-outfit font-extrabold text-xs leading-tight">
                    {displayName}
                  </span>
                  <span className="text-[9px] opacity-75 uppercase font-medium">
                    {client.category}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------- 6. HONORS & GUIDANCE SECTION ----------------- */}
      <section
        id="honors"
        className="py-20 bg-white relative overflow-hidden border-t border-b border-nature-beige/40"
      >
        <LeafCornerTL />
        <LeafCornerBR />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 border-b border-nature-beige/50 pb-6">
            <div className="flex items-center gap-4">
              <Logo className="h-14 w-auto shadow-sm" />
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-nature-forest font-sora tracking-tight">
                  {t.honors.title}
                </h2>
                <p className="text-xs sm:text-sm text-nature-clay font-bold uppercase tracking-wider mt-1">
                  {t.honors.subtitle}
                </p>
              </div>
            </div>
            <div className="hidden md:block text-right">
              <span className="bg-nature-forest/10 text-nature-forest font-sora font-extrabold text-xs px-4 py-2 rounded-full border border-nature-forest/20">
                ★ {t.honors.badge}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl overflow-hidden border border-nature-beige/80 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-nature-beige/30 relative">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.01 AM.jpeg"
                  alt="Pandurang Taware Guidance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-nature-forest text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                  {t.honors.card1Badge}
                </div>
              </div>
              <div className="p-6 text-center bg-white flex-1 flex flex-col justify-center border-t border-nature-beige/40">
                <h3 className="font-sora font-bold text-base md:text-lg text-nature-forest leading-snug">
                  {t.honors.card1Title}
                </h3>
                <p className="text-xs text-nature-clay font-semibold mt-2">
                  {t.honors.card1Sub}
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white rounded-2xl overflow-hidden border border-nature-beige/80 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-nature-beige/30 relative">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.06 AM.jpeg"
                  alt="Rotary Club Nashik Award"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-nature-gold text-nature-forest text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                  {t.honors.card2Badge}
                </div>
              </div>
              <div className="p-6 text-center bg-white flex-1 flex flex-col justify-center border-t border-nature-beige/40">
                <h3 className="font-sora font-bold text-base md:text-lg text-nature-forest leading-snug">
                  {t.honors.card2Title}
                </h3>
                <p className="text-xs text-nature-clay font-semibold mt-2">
                  {t.honors.card2Sub}
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl overflow-hidden border border-nature-beige/80 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-nature-beige/30 relative">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.07 AM.jpeg"
                  alt="Simantini Manikrao Kokate Podcast"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-nature-earth text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                  {t.honors.card3Badge}
                </div>
              </div>
              <div className="p-6 text-center bg-white flex-1 flex flex-col justify-center border-t border-nature-beige/40">
                <h3 className="font-sora font-bold text-base md:text-lg text-nature-forest leading-snug">
                  {t.honors.card3Title}
                </h3>
                <p className="text-xs text-nature-clay font-semibold mt-2">
                  {t.honors.card3Sub}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 6D. CUSTOMER EXPERIENCE & REVIEWS SECTION ----------------- */}
      <section
        id="customer-experience"
        className="py-24 bg-[#f6f9f6] relative overflow-hidden"
      >
        <BotanicalCornerTL />
        <BotanicalCornerBR />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 mb-4 shadow-sm">
              <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span className="font-outfit text-xs font-extrabold uppercase tracking-widest">
                {lang === "mr" ? "पर्यटकांचे अभिप्राय व अनुभव" : "HAPPY VISITORS & REVIEWS"}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-emerald-950 font-sora mb-3 leading-tight flex items-center justify-center gap-2">
              <span>{lang === "mr" ? "पर्यटकांचे अविस्मरणीय अनुभव" : "Guest Experience & Reviews"}</span>
              <span className="text-amber-500">⭐</span>
            </h2>
            <p className="text-emerald-900/75 font-poppins text-sm md:text-base leading-relaxed">
              {lang === "mr"
                ? "पर्यटकांच्या चेहऱ्यावरील आनंद आणि त्यांचे मनोगत हीच आमची खरी कमाई आहे!"
                : "Guest smiles, heartwarming feedback, and cherished family memories are our true earnings!"}
            </p>

            {/* Overall Rating Pill */}
            <div className="mt-5 inline-flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full border border-emerald-900/10 shadow-md">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-sora font-extrabold text-emerald-950">
                4.9 / 5.0 Google Rating
              </span>
              <span className="text-xs text-emerald-800/60 font-medium">
                (50,000+ Happy Guests)
              </span>
            </div>
          </div>

          {/* Hero Feature Card: Founders Hospitality */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] overflow-hidden bg-white shadow-2xl border border-emerald-900/10 mb-14 grid grid-cols-1 lg:grid-cols-12 gap-0 group"
          >
            {/* Left Image Side */}
            <div className="lg:col-span-6 h-72 sm:h-96 lg:h-auto relative overflow-hidden">
              <img
                src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.19 AM.jpeg"
                alt="Three Founders Hospitality"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-emerald-950/90 text-white font-extrabold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md backdrop-blur-sm border border-white/20">
                  {lang === "mr" ? "संस्थापकांचे आदरातिथ्य" : "FOUNDERS' HOSPITALITY"}
                </span>
              </div>
            </div>

            {/* Right Content Side */}
            <div className="lg:col-span-6 bg-[#022c22] p-8 sm:p-12 text-white flex flex-col justify-between space-y-6 relative">
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-amber-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>

                <p className="font-poppins text-sm sm:text-base leading-relaxed text-emerald-100/90 italic">
                  "{t.guestReviews.foundersQuote}"
                </p>
              </div>

              <div className="pt-6 border-t border-emerald-800/60 flex items-center justify-between">
                <div>
                  <h4 className="font-sora font-extrabold text-base text-white">
                    {lang === "mr" ? "आनंद व कुटुंब" : "Anand & Family"}
                  </h4>
                  <p className="text-xs text-emerald-300/70 font-medium">
                    {lang === "mr" ? "कौटुंबिक सहल, नाशिक" : "Verified Family Visitor • Nashik"}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-800/50 border border-emerald-600/40 text-[10px] font-extrabold uppercase text-emerald-200 tracking-wider">
                  {lang === "mr" ? "१००% अस्सल अभिप्राय" : "100% Genuine Review"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-[28px] overflow-hidden bg-white shadow-xl border border-emerald-900/10 flex flex-col justify-between h-full hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="h-56 w-full relative overflow-hidden">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.16 AM.jpeg"
                  alt="Customer Group"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                  <span className="bg-emerald-950 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {lang === "mr" ? "हुरडा पार्टी व फॅमिली" : "FAMILY & HURDA PARTY"}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-[#fbfcfb] flex-1 flex flex-col justify-between space-y-4 border-t border-emerald-900/5">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-emerald-900/80 font-poppins leading-relaxed">
                    "{t.guestReviews.recQuote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs font-semibold text-emerald-950">
                  <span>{lang === "mr" ? "राहुल देशमुख" : "Rahul Deshmukh"}</span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {lang === "mr" ? "ग्रुप सहल" : "Group Outing"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-[28px] overflow-hidden bg-white shadow-xl border border-emerald-900/10 flex flex-col justify-between h-full hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="h-56 w-full relative overflow-hidden">
                <img
                  src="/baharimages/WhatsApp Image 2026-05-19 at 11.03.21 AM.jpeg"
                  alt="Maharashtrian Feast"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                  <span className="bg-emerald-950 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {lang === "mr" ? "सात्विक भोजन अनुभव" : "SATVIK FEAST"}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-[#fbfcfb] flex-1 flex flex-col justify-between space-y-4 border-t border-emerald-900/5">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-emerald-900/80 font-poppins leading-relaxed">
                    "{t.guestReviews.feastQuote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs font-semibold text-emerald-950">
                  <span>{lang === "mr" ? "संजय देशपांडे" : "Sanjay Deshpande"}</span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {lang === "mr" ? "नाशिक, महाराष्ट्र" : "Nashik, MH"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-[28px] overflow-hidden bg-white shadow-xl border border-emerald-900/10 flex flex-col justify-between h-full hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="h-56 w-full relative overflow-hidden">
                <img
                  src="/picnic.png"
                  alt="Family Picnic Day"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 z-20">
                  <span className="bg-emerald-950 text-white font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {lang === "mr" ? "कौटुंबिक आनंद" : "FAMILY & KIDS"}
                  </span>
                </div>
              </div>

              <div className="p-6 bg-[#fbfcfb] flex-1 flex flex-col justify-between space-y-4 border-t border-emerald-900/5">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-xs text-emerald-900/80 font-poppins leading-relaxed">
                    "{lang === "mr"
                      ? "बहार पिकनिक पॉईंट आमच्या कुटुंबासाठी एक सुंदर स्वप्न ठरले! ग्रामीण शेतीचा अनुभव, चुलीवरचे जेवण आणि मुलांपासून आजोबांपर्यंत सर्वांचे मनोरंजन."
                      : "Bahar Picnic Point was an absolute dream for our family and kids! The combination of resort comfort and rustic village farming kept everyone entertained."}"
                  </p>
                </div>

                <div className="pt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs font-semibold text-emerald-950">
                  <span>{lang === "mr" ? "अदिती देशमुख" : "Aditi Deshmukh"}</span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {lang === "mr" ? "मुंबई" : "Mumbai"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Continuous Testimonials Marquee Slider */}
          <div className="marquee-container py-4 mb-12">
            <div className="marquee-content">
              {activeTestimonials.map((tItem, idx) => (
                <div
                  key={`t1-${idx}`}
                  className="w-[360px] sm:w-[400px] shrink-0 bg-white p-7 rounded-[28px] border border-emerald-900/10 shadow-lg relative flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-outfit text-[10px] font-extrabold text-emerald-950 uppercase tracking-wider bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
                        {tItem.tag}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-900/5 rounded-full shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        <span className="text-[9px] font-bold font-outfit uppercase tracking-wider text-emerald-950">
                          {t.guestReviews.marqueeTag}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mb-4 text-amber-500">
                      {Array.from({ length: tItem.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-current"
                        />
                      ))}
                    </div>

                    <p className="text-xs font-poppins text-emerald-900/80 leading-relaxed italic mb-6">
                      "{tItem.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-emerald-900/10 pt-4 mt-auto">
                    <img
                      src={tItem.avatar}
                      alt={tItem.author}
                      className="w-10 h-10 rounded-full object-cover border-2 border-emerald-200"
                    />
                    <div>
                      <h4 className="font-outfit font-extrabold text-xs text-emerald-950">
                        {tItem.author}
                      </h4>
                      <p className="text-[10px] text-emerald-900/60 font-medium">
                        {tItem.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="marquee-content" aria-hidden="true">
              {activeTestimonials.map((tItem, idx) => (
                <div
                  key={`t2-${idx}`}
                  className="w-[360px] sm:w-[400px] shrink-0 bg-white p-7 rounded-[28px] border border-emerald-900/10 shadow-lg relative flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-outfit text-[10px] font-extrabold text-emerald-950 uppercase tracking-wider bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
                        {tItem.tag}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-900/5 rounded-full shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        <span className="text-[9px] font-bold font-outfit uppercase tracking-wider text-emerald-950">
                          {t.guestReviews.marqueeTag}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mb-4 text-amber-500">
                      {Array.from({ length: tItem.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-current"
                        />
                      ))}
                    </div>

                    <p className="text-xs font-poppins text-emerald-900/80 leading-relaxed italic mb-6">
                      "{tItem.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-emerald-900/10 pt-4 mt-auto">
                    <img
                      src={tItem.avatar}
                      alt={tItem.author}
                      className="w-10 h-10 rounded-full object-cover border-2 border-emerald-200"
                    />
                    <div>
                      <h4 className="font-outfit font-extrabold text-xs text-emerald-950">
                        {tItem.author}
                      </h4>
                      <p className="text-[10px] text-emerald-900/60 font-medium">
                        {tItem.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Floating Highlights Bar */}
          <div className="bg-white/95 backdrop-blur-xl rounded-full p-4 px-8 shadow-xl border border-emerald-900/10 max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 mt-8 text-xs font-bold text-emerald-950">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Star className="w-4 h-4 fill-current text-amber-500" />
              </div>
              <span>{lang === "mr" ? "४.९ गूगल रेटिंग" : "4.9 Google Rating"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Users className="w-4 h-4 text-emerald-700" />
              </div>
              <span>{lang === "mr" ? "५०,०००+ आनंदी पर्यटक" : "50,000+ Happy Guests"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              </div>
              <span>{lang === "mr" ? "१००% अस्सल अभिप्राय" : "100% Genuine Reviews"}</span>
            </div>
            <div className="w-px h-4 bg-emerald-900/15 hidden sm:block" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <HeartHandshake className="w-4 h-4 text-emerald-700" />
              </div>
              <span>{lang === "mr" ? "महिला नेतृत्व व आदरातिथ्य" : "Women-Led Hospitality"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 8. PRICING & PACKAGES ----------------- */}
      <section
        id="packages"
        className="py-24 bg-nature-mint/45 relative overflow-hidden"
      >
        <BotanicalCornerTL />
        <LeafCornerBR />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
              {t.packages.badge}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              {t.packages.title}
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              {t.packages.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {/* Card 1: Day Picnic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between border-2 border-transparent transition-all hover:-translate-y-1"
            >
              <div>
                <h3 className="font-outfit font-extrabold text-xl text-nature-forest mb-2">
                  {t.packages.dayPicnic.title}
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  {t.packages.dayPicnic.desc}
                </p>
                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  {lang === "mr"
                    ? "सर्व वयोगटांसाठी अमर्याद मनोरंजन व मेजवानी"
                    : "Unlimited activities & Maharashtrian feast included"}
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    lang === "mr"
                      ? "स्वागत नाश्ता व चहा"
                      : "Welcome Breakfast & Tea",
                    lang === "mr"
                      ? "अमर्याद चुलीवरचे भोजन"
                      : "Unlimited Maharashtrian Lunch",
                    lang === "mr"
                      ? "रेन डान्स व म्युझिक"
                      : "Rain Dance & Music access",
                    lang === "mr"
                      ? "स्विमिंग पूल (सुरक्षा लाईफगार्ड्ससह)"
                      : "Swimming Pool (with guards)",
                    lang === "mr"
                      ? "सेंद्रिय शेती मार्गदर्शित सफर"
                      : "Guided Farm Tour",
                    lang === "mr"
                      ? "पारंपरिक बैलगाडी सफारी"
                      : "Bullock Cart Rides",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-xs text-nature-forest/80 font-medium"
                    >
                      <Check className="w-4 h-4 text-nature-gold shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, package: "day" }));
                }}
                className="w-full text-center bg-nature-forest text-white font-outfit font-bold py-3 rounded-full hover:bg-nature-sage transition-all text-xs tracking-wider"
              >
                {t.packages.selectBtn}
              </a>
            </motion.div>

            {/* Card 2: Family Stay Package */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between border-2 border-nature-gold relative shadow-xl hover:-translate-y-1"
            >
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-nature-gold text-nature-forest font-outfit font-extrabold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full border-2 border-white shadow-md">
                ★ {t.packages.bestValue}
              </div>

              <div>
                <h3 className="font-outfit font-extrabold text-xl text-nature-forest mb-2">
                  {t.packages.familyPackage.title}
                </h3>
                <p className="text-xs text-nature-gold font-bold tracking-wide uppercase mb-6">
                  {t.packages.familyPackage.desc}
                </p>

                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  {t.packages.familyDetail}
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    lang === "mr"
                      ? "स्वतंत्र डे-रुम (सकाळी १० ते संध्याकाळी ६)"
                      : "Private Deluxe Day Room (10am-6pm)",
                    lang === "mr"
                      ? "४ जणांसाठी संपूर्ण दिवसाचे जेवण"
                      : "All Day meals for 4 members",
                    lang === "mr"
                      ? "स्वतंत्र शेती मार्गदर्शक"
                      : "Private Farm Guide",
                    lang === "mr"
                      ? "खाजगी बैलगाडी सफारी"
                      : "Exclusive Bullock Cart Ride",
                    lang === "mr"
                      ? "अमर्याद पूल व रेन डान्स"
                      : "Unlimited Pool & Rain Dance",
                    lang === "mr"
                      ? "सेंद्रिय ताज्या भाज्यांची भेट"
                      : "Take-home Organic Veggie Giftbox",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-xs text-nature-forest/80 font-medium"
                    >
                      <Check className="w-4 h-4 text-nature-gold shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, package: "family" }));
                }}
                className="w-full text-center bg-nature-gold text-nature-forest font-outfit font-bold py-3.5 rounded-full hover:bg-nature-sunlight transition-all text-xs tracking-wider"
              >
                {t.packages.selectBtn}
              </a>
            </motion.div>

            {/* Card 3: Group Booking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between border-2 border-transparent transition-all hover:-translate-y-1"
            >
              <div>
                <h3 className="font-outfit font-extrabold text-xl text-nature-forest mb-2">
                  {t.packages.groupBooking.title}
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  {t.packages.groupBooking.desc}
                </p>

                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  {t.packages.groupMin}
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    lang === "mr"
                      ? "कस्टम बुफे लंच मेनू"
                      : "Custom Buffet Lunch Menu",
                    lang === "mr"
                      ? "स्वतंत्र जेवणाची बैठक व्यवस्था"
                      : "Private Dining Pavilion",
                    lang === "mr"
                      ? "साहसी खेळ व स्पर्धा आयोजन"
                      : "Adventure Obstacle Course Coord.",
                    lang === "mr"
                      ? "टीम बिल्डिंग उपक्रम व मज्जा"
                      : "Team building fun activities",
                    lang === "mr"
                      ? "हाय-टी व गरमागरम भजी"
                      : "High Tea with Hot Bhajias",
                    lang === "mr"
                      ? "सीसीटीव्ही सुरक्षित पार्किंग"
                      : "CCTV monitored parking space",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-xs text-nature-forest/80 font-medium"
                    >
                      <Check className="w-4 h-4 text-nature-gold shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    package: "group",
                    visitors: 15,
                  }));
                }}
                className="w-full text-center bg-nature-forest text-white font-outfit font-bold py-3 rounded-full hover:bg-nature-sage transition-all text-xs tracking-wider"
              >
                {t.packages.selectBtn}
              </a>
            </motion.div>

            {/* Card 4: School Trip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between border-2 border-transparent transition-all hover:-translate-y-1"
            >
              <div>
                <h3 className="font-outfit font-extrabold text-xl text-nature-forest mb-2">
                  {t.packages.schoolTrip.title}
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  {t.packages.schoolTrip.desc}
                </p>

                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  {t.packages.schoolMin}
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    lang === "mr"
                      ? "मार्गदर्शित निसर्ग सफर"
                      : "Guided Nature & Herb Walk",
                    lang === "mr"
                      ? "गोठा व गायींचे दुग्ध दर्शन"
                      : "Cow Milking demonstration",
                    lang === "mr"
                      ? "वृक्षारोपण व शेती अनुभव"
                      : "Tree sapling planting activity",
                    lang === "mr"
                      ? "पौष्टिक विद्यार्थी जेवण व स्नॅक्स"
                      : "Healthy Kids lunch & snackbox",
                    lang === "mr"
                      ? "सुरक्षा रक्षक व मदतनीस"
                      : "Dedicated security supervisors",
                    lang === "mr"
                      ? "शिक्षक व कर्मचाऱ्यांसाठी मोफत प्रवेश"
                      : "Complimentary passes for teachers",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-xs text-nature-forest/80 font-medium"
                    >
                      <Check className="w-4 h-4 text-nature-gold shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    package: "school",
                    visitors: 30,
                  }));
                }}
                className="w-full text-center bg-nature-forest text-white font-outfit font-bold py-3 rounded-full hover:bg-nature-sage transition-all text-xs tracking-wider"
              >
                {t.packages.selectBtn}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 9. CONTACT & BOOKING SECTION ----------------- */}
      <section
        id="contact"
        className="py-24 bg-nature-sand relative overflow-hidden"
      >
        <LeafCornerTR />
        <LeafCornerBL />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-forest-glow rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-10">
              <div>
                <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
                  {t.booking.badge}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-6">
                  {t.booking.title}
                </h2>
                <p className="text-nature-forest/75 font-light leading-relaxed">
                  {t.booking.subtitle}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <MapPin className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      {t.booking.addressTitle}
                    </h4>
                    <p className="text-xs text-nature-forest/80 font-medium mt-0.5 leading-relaxed">
                      {t.booking.addressText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <Phone className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      {t.booking.phoneTitle}
                    </h4>
                    <p className="text-xs text-nature-forest/80 font-bold mt-0.5 font-sora">
                      +91 98344 78065 / +91 90280 16200 / +91 95958 66564
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <InstagramIcon className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      {t.booking.socialTitle}
                    </h4>
                    <a
                      href="https://instagram.com/bahar_picnic_point"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-pink-700 font-bold mt-0.5 block hover:underline"
                    >
                      @bahar_picnic_point
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <Clock className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      {t.booking.timingTitle}
                    </h4>
                    <p className="text-xs text-nature-forest/70 font-light mt-0.5">
                      {t.booking.timingText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-r from-nature-forest to-nature-dark text-white shadow-lg space-y-2 border border-nature-gold/30">
                <span className="text-[10px] font-bold text-nature-gold uppercase tracking-widest block">
                  {t.booking.thankYouTitle}
                </span>
                <p className="font-sora font-extrabold text-sm md:text-base text-nature-sand leading-snug">
                  "{t.booking.thankYouSlogan}"
                </p>
              </div>

              <div className="w-full h-64 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative bg-nature-beige flex items-center justify-center">
                <iframe
                  title="Bahar Picnic Point Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.243577771746!2d73.6668748!3d20.0401826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb63c0a46abf%3A0xcda6b0eeefdf8464!2sDhondegaon%2C%20Maharashtra%20422203!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-none absolute inset-0 opacity-90 hover:opacity-100 transition-opacity"
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Side: Interactive Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 w-full glass-card p-8 md:p-12 rounded-[36px] shadow-xl border border-white"
            >
              <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                {t.booking.title}
              </h3>
              <p className="text-xs text-nature-forest/60 font-light mb-8">
                {t.booking.subtitle}
              </p>

              <form onSubmit={handleSubmitBooking} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      {t.booking.form.nameLabel} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder={t.booking.form.namePlaceholder}
                      value={formData.name}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      {t.booking.form.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder={t.booking.form.phonePlaceholder}
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm"
                    />
                  </div>

                  {/* Date */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="date"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      {t.booking.form.dateLabel} *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm text-nature-forest/75"
                    />
                  </div>

                  {/* Package Selector */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="package"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      {t.booking.form.packageLabel} *
                    </label>
                    <select
                      id="package"
                      name="package"
                      value={formData.package}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm text-nature-forest/75 cursor-pointer"
                    >
                      <option value="day">{t.packages.dayPicnic.title}</option>
                      <option value="family">
                        {t.packages.familyPackage.title}
                      </option>
                      <option value="group">
                        {t.packages.groupBooking.title}
                      </option>
                      <option value="school">
                        {t.packages.schoolTrip.title}
                      </option>
                    </select>
                  </div>

                  {/* Visitors count */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label
                      htmlFor="visitors"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase flex justify-between"
                    >
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-nature-gold" />
                        <span>{t.booking.form.visitorsLabel} *</span>
                      </span>
                      <span className="text-nature-clay font-bold font-sora">
                        {formData.visitors}{" "}
                        {lang === "mr" ? "पाहुणे" : "Members"}
                      </span>
                    </label>
                    <input
                      type="range"
                      id="visitors"
                      name="visitors"
                      min="1"
                      max="100"
                      value={formData.visitors}
                      onChange={handleInputChange}
                      className="w-full accent-nature-gold cursor-pointer py-2"
                    />

                    {formData.package === "group" && formData.visitors < 15 && (
                      <span className="text-[10px] text-nature-orange font-medium">
                        {t.packages.groupWarning}
                      </span>
                    )}
                    {formData.package === "school" &&
                      formData.visitors < 30 && (
                        <span className="text-[10px] text-nature-orange font-medium">
                          {t.packages.schoolWarning}
                        </span>
                      )}
                  </div>
                </div>

                {/* Booking Note Box */}
                <div className="bg-nature-mint/80 border border-nature-lightgreen/30 p-4 rounded-2xl flex items-center gap-3 mt-6">
                  <Sparkles className="w-5 h-5 text-nature-gold shrink-0" />
                  <p className="text-xs text-nature-forest font-medium">
                    {t.booking.form.payAtSpotNote}
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-nature-emerald to-nature-forest hover:from-nature-forest hover:to-nature-emerald text-white font-outfit font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-emerald-900/10 hover:shadow-emerald-900/20"
                >
                  <Send className="w-5 h-5" />
                  <span>{t.booking.form.submitBtn}</span>
                </button>

                {bookingSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-nature-forest text-nature-sand rounded-xl text-center text-xs font-medium"
                  >
                    🎉 {t.booking.form.successTitle}
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 10. PREMIUM FOOTER ----------------- */}
      <footer className="bg-nature-dark text-nature-sand border-t border-white/5 py-16 relative overflow-hidden">
        <LeafCornerTL isDark={true} />
        <LeafCornerBR isDark={true} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-3">
                <Logo
                  altText={
                    lang === "mr"
                      ? "बहार पिकनिक पॉईंट लोगो"
                      : "Bahar Picnic Point Logo"
                  }
                  className="h-14 w-auto"
                />
                <div className="flex flex-col">
                  <span className="font-sora font-extrabold tracking-wider leading-none text-2xl text-white">
                    BAHAR
                  </span>
                  <span className="font-outfit font-medium text-xs tracking-widest text-nature-gold">
                    {t.nav.brandSub}
                  </span>
                </div>
              </a>
              <p className="text-xs text-nature-sand/70 leading-relaxed font-light text-justify">
                {t.footer.aboutText}
              </p>
              <div className="text-xs text-nature-sand/80 font-medium">
                📍 {t.booking.addressText}
              </div>
            </div>

            <div>
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                {t.footer.quickLinksTitle}
              </h4>
              <ul className="space-y-3">
                {[
                  { name: t.nav.home, href: "#home" },
                  { name: t.nav.about, href: "#about" },
                  { name: t.vision.title, href: "#vision" },
                  { name: t.nav.honors, href: "#honors" },
                  { name: t.nav.womenEmpowerment, href: "#empowerment" },
                  { name: t.nav.venuesStay, href: "#services" },
                  { name: t.nav.specialEvents, href: "#special-events" },
                  { name: t.nav.schoolTrips, href: "#school-trips" },
                  { name: t.nav.experiences, href: "#activities" },
                  { name: t.nav.dining, href: "#dining" },
                  { name: t.nav.packages, href: "#packages" },
                  { name: t.booking.title, href: "#contact" },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-xs text-nature-sand/85 hover:text-nature-gold font-medium transition-colors"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                {t.footer.contactSupportTitle}
              </h4>
              <ul className="space-y-3 text-xs text-nature-sand/85 font-medium">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-nature-gold shrink-0" />
                  <span>+91 98344 78065</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-nature-gold shrink-0" />
                  <span>+91 90280 16200</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-nature-gold shrink-0" />
                  <span>+91 95958 66564</span>
                </li>
                <li className="flex items-center gap-2 pt-2">
                  <InstagramIcon className="w-4 h-4 text-pink-500 shrink-0" />
                  <a
                    href="https://instagram.com/bahar_picnic_point"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-nature-gold"
                  >
                    @bahar_picnic_point
                  </a>
                </li>
                <li className="text-nature-sand/60 font-light mt-4">
                  {t.footer.corporateInquiry} <br />
                  <span className="text-nature-gold font-medium">
                    +91 98344 78065
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                {t.footer.experienceTitle}
              </h4>
              <p className="text-xs text-nature-sand/80 font-sora italic leading-relaxed">
                "{t.booking.thankYouSlogan}"
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-block bg-nature-gold hover:bg-nature-sunlight text-nature-forest px-6 py-2.5 rounded-xl text-xs font-bold font-outfit transition-colors uppercase tracking-wider"
                >
                  {t.nav.bookNow}
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-nature-sand/55 font-medium">
            <span>
              © {new Date().getFullYear()} {t.footer.rights}
            </span>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white">
                {t.footer.privacy}
              </a>
              <a href="#" className="hover:text-white">
                {t.footer.terms}
              </a>
              <a href="#" className="hover:text-white">
                {t.footer.refund}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
