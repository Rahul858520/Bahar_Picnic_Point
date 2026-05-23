import React, { useState, useEffect, useRef } from "react";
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
} from "lucide-react";

// Custom Logo Component matching the direction: leaf, sun, hills, farm field lines, minimal premium style
const Logo = ({ className = "w-10 h-10" }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Golden Sun */}
    <circle cx="60" cy="45" r="20" fill="#f59e0b" opacity="0.8" />

    {/* Farm field lines / soil ridges */}
    <path
      d="M40 95 L30 110"
      stroke="#8c6239"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M60 92 L60 112"
      stroke="#8c6239"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M80 95 L90 110"
      stroke="#8c6239"
      strokeWidth="4"
      strokeLinecap="round"
    />

    {/* Hills */}
    <path
      d="M15 95 C 35 65, 55 75, 75 95"
      stroke="#1e4620"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M50 95 C 70 70, 90 75, 105 95"
      stroke="#142d17"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />

    {/* Leaf Overlay */}
    <path
      d="M60 25 C75 25 85 45 60 70 C35 45 45 25 60 25 Z"
      fill="#80ad7b"
      fillRule="evenodd"
      opacity="0.92"
    />

    {/* Leaf center vein */}
    <path
      d="M60 28 L60 62"
      stroke="#142d17"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

// Floating Leaf Particle Effect in Hero
const LeafParticles = () => {
  // Use lazy state initialization to avoid synchronous state updates in useEffect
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

// Louvers configuration for the expanding louver grid hero
const louvers = [
  {
    id: 0,
    number: "01",
    title: "Sugarcane Trails",
    label: "Nostalgic Bullock Rides",
    image: "/bullock_cart.png",
    desc: "Journey through agricultural trails on a traditional village cart, tasting fresh organic sugarcane juice directly from the fields.",
    packageVal: "group",
    visitorsVal: 15,
  },
  {
    id: 1,
    number: "02",
    title: "Infinity Eco-Pool",
    label: "Crystalline Waters",
    image: "/pool.png",
    desc: "Take a dip in our sparkling, natural-filtered pool overlooking gorgeous mountain ridges and coconut plantations.",
    packageVal: "day",
    visitorsVal: 4,
  },
  {
    id: 2,
    number: "03",
    title: "Starlit Glamping",
    label: "Cozy Firesides & Bonfires",
    image: "/camping.png",
    desc: "Cozy up to a roaring night fire under stargazing skies, sharing stories and roasting treats with loved ones.",
    packageVal: "family",
    visitorsVal: 4,
  },
];

// Packages pricing mapping defined statically outside component to avoid useMemo dependencies warnings
const packagesInfo = {
  day: { name: "Day Picnic", adultPrice: 799, childPrice: 499, basePrice: 799 },
  family: {
    name: "Family Package",
    basePrice: 3499,
    includes: "2 Adults + 2 Kids",
  },
  group: { name: "Group Booking", basePrice: 699, minQty: 15 },
  school: { name: "School Trip", basePrice: 399, minQty: 30 },
};

// Traditional Maharashtrian Chulha Thali Items
const thaliItems = [
  {
    id: 0,
    name: "Pithla Bhakri",
    sourcing: "Stone-ground sorghum from local village mills",
    method: "Clay griddle hand-patting over woodfire",
    desc: "Rustic, hot millet flatbread paired with a rich, seasoned gram flour curry, laced with mustard seeds, green chilies, garlic, and freshly chopped coriander.",
    icon: Sprout,
  },
  {
    id: 1,
    name: "Bharli Vangi",
    sourcing: "Harvested at 6 AM from our resort farm patch",
    method: "Slow wood-fire brass pot simmer",
    desc: "Baby eggplants stuffed with a traditional roasted peanut, coconut, sesame seed, and village kala-masala dry paste, yielding a rich, caramelized gravy.",
    icon: Utensils,
  },
  {
    id: 2,
    name: "Thecha & Solkadhi",
    sourcing: "Fresh green chilies & organic coastal kokum",
    method: "Stone-crushed mortar preparation",
    desc: "A fiery green chili-garlic paste paired with a cooling pink drink made of fresh coconut milk and digestive kokum extract.",
    icon: Flame,
  },
  {
    id: 3,
    name: "Earthen Pot Curd",
    sourcing: "Fresh whole milk from our resort dairy cows",
    method: "Naturally set in porous red clay pots",
    desc: "Thick, creamy yogurt with a natural earthen aroma and mild sweet acidity, perfect for balancing rustic spices.",
    icon: Heart,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [activeActivityTab, setActiveActivityTab] = useState("all");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  // Calculate estimated total price
  const estimatedPrice = React.useMemo(() => {
    const qty = Number(formData.visitors) || 1;
    if (formData.package === "day") {
      return qty * packagesInfo.day.adultPrice;
    } else if (formData.package === "family") {
      const packsNeeded = Math.ceil(qty / 4);
      return packsNeeded * packagesInfo.family.basePrice;
    } else if (formData.package === "group") {
      return qty * packagesInfo.group.basePrice;
    } else if (formData.package === "school") {
      return qty * packagesInfo.school.basePrice;
    }
    return 0;
  }, [formData.package, formData.visitors]);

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

  // Activities Data
  const activities = [
    {
      id: "rain-dance",
      title: "Rain Dance",
      description:
        "Groove to high-energy beats as cool refreshing water showers down on our curated natural open-air dance arena.",
      icon: CloudRain,
      color: "from-blue-500/20 to-teal-500/20",
      border: "hover:border-blue-400/50",
      image: "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?w=800&auto=format&fit=crop&q=80",
      categories: ["adventure-fun"],
      tag: "Best Seller",
      timing: "12:00 PM - 2:00 PM",
      bestFor: "Groups & Families",
      duration: "2 Hours",
      details: {
        highlights: [
          "State-of-the-art surround sound system with popular beats",
          "Freshly-filtered cool well water showers",
          "Spacious non-slip safety-coated floor structure",
          "Adjacent to changing rooms and clean shower cabins"
        ],
        whatToBring: "Extra pair of clothes, swimwear, waterproof phone pouch",
        safety: "Fully supervised by life guards; children under 8 require parental supervision."
      }
    },
    {
      id: "swimming-pool",
      title: "Swimming Pool",
      description:
        "Take a dip in our sparkling, natural-filtered pool overlooking gorgeous mountain ridges and coconut plantations.",
      icon: Waves,
      color: "from-cyan-500/20 to-emerald-500/20",
      border: "hover:border-cyan-400/50",
      image: "/pool.png",
      categories: ["relaxation", "family-kids"],
      tag: "Eco Friendly",
      timing: "8:00 AM - 7:00 PM",
      bestFor: "Everyone",
      duration: "Unlimited",
      details: {
        highlights: [
          "Natural-filtered chlorine-free sparkling water",
          "Breathtaking views of the Western Ghats range",
          "Separate shallow kids pool zone (1.5 ft depth)",
          "Comfortable poolside loungers made of teakwood"
        ],
        whatToBring: "Appropriate nylon swimwear, towels, sunblock",
        safety: "Life jackets available on request. Always supervised by certified lifeguards."
      }
    },
    {
      id: "bullock-ride",
      title: "Bullock Cart Ride",
      description:
        "Take a slow, nostalgic journey through agricultural trails on a beautifully adorned, traditional village cart.",
      icon: Compass,
      color: "from-amber-600/20 to-nature-earth/20",
      border: "hover:border-amber-500/50",
      image: "/bullock_cart.png",
      categories: ["agrotourism", "family-kids"],
      tag: "Heritage",
      timing: "9:00 AM - 11:30 AM, 4:00 PM - 6:00 PM",
      bestFor: "Families & Kids",
      duration: "30 Mins",
      details: {
        highlights: [
          "Authentic decorated wooden bullock carts",
          "Scenic paths cutting through sugarcane & paddy fields",
          "Friendly guides sharing tales of ancestral farming",
          "Great photography spots with the mountain backdrop"
        ],
        whatToBring: "Camera, sun hat, comfortable footwear",
        safety: "Slow-paced and extremely safe. Gentle, well-trained bullocks."
      }
    },
    {
      id: "farming",
      title: "Farming Experience",
      description:
        "Get your hands in the soil! Learn direct sapling planting, vegetable harvesting, and visit our dairy farm.",
      icon: Sprout,
      color: "from-emerald-500/20 to-green-600/20",
      border: "hover:border-green-400/50",
      image: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=800&auto=format&fit=crop&q=80",
      categories: ["agrotourism"],
      tag: "Educational",
      timing: "8:00 AM - 11:00 AM, 3:30 PM - 5:30 PM",
      bestFor: "Kids & Curious Adults",
      duration: "1.5 Hours",
      details: {
        highlights: [
          "Hands-on organic sowing and crop harvesting",
          "Guided tour of our automated cow milking dairy shed",
          "Learn about vermicomposting and sustainable farm loops",
          "Take home a self-potted herb sapling as a souvenir"
        ],
        whatToBring: "Comfortable shoes that can get dirty, sun hat, water bottle",
        safety: "Sanitized tools provided. Hand washing stations widely available."
      }
    },
    {
      id: "organic-food",
      title: "Organic Food",
      description:
        "Savor traditional Maharashtrian Chulha recipes made with ingredients harvested directly from our fields.",
      icon: Utensils,
      color: "from-orange/20 to-red-500/20",
      border: "hover:border-orange/50",
      image: "/food.png",
      categories: ["agrotourism", "relaxation"],
      tag: "Farm to Table",
      timing: "1:00 PM - 3:30 PM (Lunch), 8:00 PM - 10:30 PM (Dinner)",
      bestFor: "Food Lovers",
      duration: "Self-paced",
      details: {
        highlights: [
          "100% organic ingredients sourced from our own fields",
          "Slow-cooked in clay pots on traditional firewood Chulhas",
          "Freshly squeezed sugarcane juice and sweet buttermilk",
          "Authentic sit-down dining experience in a rustic pavilion"
        ],
        whatToBring: "A healthy appetite!",
        safety: "Highest hygiene standards. Clean drinking mineral water served."
      }
    },
    {
      id: "kids-play",
      title: "Kids Play Area",
      description:
        "A completely safe, soft-turfed lawn outfitted with swings, treehouses, and creative nature-bound playgrounds.",
      icon: Smile,
      color: "from-pink-500/20 to-orange/20",
      border: "hover:border-pink-400/50",
      image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&auto=format&fit=crop&q=80",
      categories: ["family-kids"],
      tag: "Kids Favorite",
      timing: "Sunrise to Sunset",
      bestFor: "Kids (Under 12)",
      duration: "Unlimited",
      details: {
        highlights: [
          "Lush premium lawn turf minimizing scratch risks",
          "Rustic wooden treehouses with observation decks",
          "Classic tyre swings, slides, and balance logs",
          "Shaded seating benches for parents to watch comfortably"
        ],
        whatToBring: "Hat, sports shoes, water bottle",
        safety: "Fenced area away from vehicle zones. Soft sand/grass padding."
      }
    },
    {
      id: "adventure",
      title: "Adventure Games",
      description:
        "Challenge your family with low-rope balance beams, zip-lines, archery targets, and group obstacles.",
      icon: Trees,
      color: "from-yellow-600/20 to-green-600/20",
      border: "hover:border-yellow-500/50",
      image: "https://images.unsplash.com/photo-1470246973918-29a93221c455?w=800&auto=format&fit=crop&q=80",
      categories: ["adventure-fun"],
      tag: "Thrilling",
      timing: "9:30 AM - 1:00 PM, 3:00 PM - 6:00 PM",
      bestFor: "Groups & Teenagers",
      duration: "1-2 Hours",
      details: {
        highlights: [
          "Low-ropes course perfect for build-up confidence",
          "Mini zipline flying over lush organic green hedges",
          "Archery range with professional soft-tip arrows",
          "Fun team building tug-of-war and sack races"
        ],
        whatToBring: "Sturdy closed-toe sports shoes, comfortable trousers",
        safety: "Helmets and safety harnesses provided. Certified guides supervise all events."
      }
    },
    {
      id: "camping",
      title: "Bonfire & Camping",
      description:
        "Cozy up to a roaring night fire under stargazing skies, sharing stories and roasting treats with loved ones.",
      icon: Flame,
      color: "from-red-600/20 to-amber-600/20",
      border: "hover:border-red-400/50",
      image: "/camping.png",
      categories: ["adventure-fun", "relaxation"],
      tag: "Cozy Night",
      timing: "7:00 PM - 10:00 PM",
      bestFor: "Families & Couples",
      duration: "3 Hours",
      details: {
        highlights: [
          "Roaring bonfire in a dedicated stone fire pit",
          "Acoustic music sessions and group storytelling circles",
          "Complimentary marshmallows and sweet corn for roasting",
          "Premium safari-style camping tents set up adjacent"
        ],
        whatToBring: "Jacket/shawl for cool night air, camera",
        safety: "Fire barriers installed. Fire extinguishers and water sources kept ready."
      }
    },
  ];

  // Gallery Images Data
  const galleryItems = [
    {
      src: "/hero_bg.png",
      title: "Cinematic Mountain Sunrise",
      category: "Nature",
      desc: "The golden hour sun rays breaking over the Western Ghats enclosing the resort.",
    },
    {
      src: "/pool.png",
      title: "Premium Eco-Pool",
      category: "Resort",
      desc: "A crystalline infinity-style pool bordered by rustic teakwood loungers.",
    },
    {
      src: "/food.png",
      title: "Traditional Maharashtrian Lunch",
      category: "Food",
      desc: "Authentic Chulha cooked Pithla Bhakri and organic vegetables served on brass platters.",
    },
    {
      src: "/camping.png",
      title: "Starlit Glamping Sites",
      category: "Cottages",
      desc: "Premium safari-style canvas glamping tents set up for cozy fireside nights.",
    },
    {
      src: "/picnic.png",
      title: "Unforgettable Family Picnic",
      category: "Picnic",
      desc: "Families gathering under ancient banyan trees for afternoon high tea.",
    },
    {
      src: "/cottages.png",
      title: "Luxury Countryside Cottages",
      category: "Cottages",
      desc: "Stone and timber cottages featuring cozy warm lighting and private sitouts.",
    },
    {
      src: "/bullock_cart.png",
      title: "Traditional Farming Trails",
      category: "Farming",
      desc: "A scenic cart ride carrying guests across organic sugarcane and paddy fields.",
    },
  ];

  // Filter gallery
  const filteredGallery = galleryItems.filter(
    (item) => activeTab === "All" || item.category === activeTab,
  );

  // Testimonials Carousel Data
  const testimonials = [
    {
      quote:
        "Bahar Picnic Point was an absolute dream for my family. The combination of high-end resort comfort and rustic village farming experiences kept both the kids and grandparents thoroughly entertained. The food alone is worth another trip!",
      author: "Aditi Deshmukh",
      role: "Family Vacationer, Mumbai",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
      tag: "👪 Family Resort Package",
    },
    {
      quote:
        "As a corporate team, we wanted a weekend getaway that feels natural but premium. The adventure games, pool, and incredible Maharashtrian hospitality made this our best outing yet. Highly recommended for group bookings!",
      author: "Rajesh Kulkarni",
      role: "HR Director, Pune Tech Labs",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      tag: "💼 Corporate Group Escape",
    },
    {
      quote:
        "Sleeping under the stars in their glamping tents, hearing the bonfire crackle, and waking up to milk cows at sunrise was magical. It's a luxury countryside retreat that respects local farming culture beautifully.",
      author: "Ananya Sen",
      role: "Travel Blogger, Bangalore",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
      tag: "⛺ Luxury Starlit Glamping",
    },
    {
      quote:
        "The wood-fired Chulha meals and organic sugarcane trails took me back to my childhood. It's rare to find an agrotourism resort that offers high-end service alongside genuine farming heritage.",
      author: "Vikram Malhotra",
      role: "Weekend Traveler, Delhi",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      tag: "🌾 Rustic Farm Experience",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Autoplay Testimonial Carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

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
      alert("Please fill all mandatory fields to plan your escape.");
      return;
    }

    setBookingSuccess(true);
    setTimeout(() => {
      // Trigger WhatsApp API Redirect
      const packageLabel = packagesInfo[formData.package].name;
      const text =
        `Hello Bahar Picnic Point! I would like to book a luxury nature escape.\n\n` +
        `• Name: ${formData.name}\n` +
        `• Phone: ${formData.phone}\n` +
        `• Date of Arrival: ${formData.date}\n` +
        `• Package Selected: ${packageLabel}\n` +
        `• Number of Visitors: ${formData.visitors}\n` +
        `• Estimated Cost: ₹${estimatedPrice.toLocaleString()}\n\n` +
        `Please confirm availability.`;
      const encodedText = encodeURIComponent(text);
      window.open(`https://wa.me/919876543210?text=${encodedText}`, "_blank");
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
            <Logo className="w-12 h-12 transition-transform duration-500 group-hover:rotate-12" />
            <div className="flex flex-col">
              <span
                className={`font-sora font-extrabold tracking-wider leading-none text-xl ${isScrolled ? "text-nature-forest" : "text-white"}`}
              >
                BAHAR
              </span>
              <span
                className={`font-outfit font-medium text-xs tracking-widest ${isScrolled ? "text-nature-clay" : "text-nature-gold"}`}
              >
                PICNIC POINT
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              "Home",
              "About",
              "Activities",
              "Gallery",
              "Why Us",
              "Dining",
              "Packages",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className={`font-outfit font-medium text-sm transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-nature-gold after:transition-all hover:after:w-full ${
                  isScrolled
                    ? "text-nature-forest/90 hover:text-nature-forest"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop Book Now Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className={`font-outfit font-semibold px-6 py-2.5 rounded-full text-sm tracking-wide transition-all duration-300 ${
                isScrolled
                  ? "bg-nature-forest text-white hover:bg-nature-sage hover:shadow-lg shadow-nature-forest/10"
                  : "bg-white text-nature-forest hover:bg-nature-gold hover:text-white hover:shadow-lg shadow-white/10"
              }`}
            >
              Book Your Escape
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
              className="lg:hidden bg-nature-sand border-b border-nature-beige/40 px-6 pb-6 pt-2 overflow-hidden flex flex-col gap-4 shadow-xl"
            >
              {[
                "Home",
                "About",
                "Activities",
                "Gallery",
                "Why Us",
                "Dining",
                "Packages",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-outfit font-medium text-base text-nature-forest/90 hover:text-nature-gold py-2 border-b border-nature-beige/30"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center bg-nature-forest text-white font-outfit font-semibold py-3 rounded-full hover:bg-nature-sage transition-all mt-2"
              >
                Book Your Escape
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ----------------- 1. HERO SECTION (REDESIGNED: INTERACTIVE EXPANDING LOUVERS) ----------------- */}
      <section
        id="home"
        className="relative h-screen w-full flex flex-col justify-end bg-nature-dark overflow-hidden"
      >
        {/* Floating leaves */}
        <LeafParticles />

        {/* Louvers Container */}
        <div className="absolute inset-0 flex flex-col lg:flex-row z-0">
          {louvers.map((lov, idx) => {
            const isHovered = hoveredLouver === idx;
            const isAnyHovered = hoveredLouver !== null;
            // Default center louver (1) as active when nothing is hovered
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
                {/* Background Louver Image with Ken Burns Zoom */}
                <motion.div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms]"
                  style={{
                    backgroundImage: `url('${lov.image}')`,
                    transform: isActive ? "scale(1.08)" : "scale(1)",
                  }}
                />

                {/* Dark Overlays */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-black/45"
                      : "bg-black/65 group-hover:bg-black/55"
                  }`}
                />

                {/* Vertical Divider Label (Shown on desktop when NOT active) */}
                <div
                  className={`hidden lg:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-center justify-center pointer-events-none transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="font-outfit font-bold text-xs uppercase tracking-[0.3em] text-white/50 whitespace-nowrap rotate-90 origin-center">
                    {lov.number} / {lov.title}
                  </span>
                </div>

                {/* Louver Content (Shown when active/hovered) */}
                <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 lg:p-16 z-10 pt-28 lg:pt-36">
                  {/* Top line - Chapter Title */}
                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : -10,
                    }}
                    className="flex items-center gap-3 text-nature-gold"
                  >
                    <span className="font-sora font-extrabold text-sm tracking-wider">
                      {lov.number}
                    </span>
                    <span className="w-8 h-0.5 bg-nature-gold" />
                    <span className="font-outfit text-xs font-semibold uppercase tracking-widest">
                      {lov.label}
                    </span>
                  </motion.div>

                  {/* Mid Content - Description and Header */}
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

                    {/* Quick select trigger button */}
                    <motion.div
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : 10,
                      }}
                      transition={{ delay: 0.3 }}
                      className="pt-2"
                    >
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFormData((prev) => ({
                            ...prev,
                            package: lov.packageVal,
                            visitors: lov.visitorsVal,
                          }));
                        }}
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white font-outfit text-xs font-semibold px-5 py-2.5 rounded-full backdrop-blur-sm transition-all"
                      >
                        <span>Select Chapter Experience</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </a>
                    </motion.div>
                  </div>

                  {/* Bottom Counter block */}
                  <div className="text-left text-white/30 text-xs font-poppins font-medium">
                    Bahar Picnic Point / Countryside Resort
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Quick Booking Widget centered at the bottom */}
        <div className="relative z-20 w-full px-6 pb-8 lg:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-4xl mx-auto glass-card-dark p-6 rounded-[28px] border border-white/10 shadow-2xl space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Select Date */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-nature-gold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Date of Arrival
                </span>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-nature-gold w-full cursor-pointer"
                />
              </div>

              {/* Select Package */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-nature-gold flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" /> Selected Escape
                </span>
                <select
                  value={formData.package}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      package: e.target.value,
                    }))
                  }
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-nature-gold w-full cursor-pointer appearance-none"
                >
                  <option className="bg-nature-forest text-white" value="day">
                    Day Picnic
                  </option>
                  <option
                    className="bg-nature-forest text-white"
                    value="family"
                  >
                    Family Stay
                  </option>
                  <option className="bg-nature-forest text-white" value="group">
                    Group Outing
                  </option>
                  <option
                    className="bg-nature-forest text-white"
                    value="school"
                  >
                    School Trip
                  </option>
                </select>
              </div>

              {/* Number of Visitors */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-nature-gold flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> Guests Count
                </span>
                <select
                  value={formData.visitors}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      visitors: Number(e.target.value),
                    }))
                  }
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-nature-gold w-full cursor-pointer"
                >
                  {[2, 4, 8, 15, 30, 50].map((num) => (
                    <option
                      key={num}
                      className="bg-nature-forest text-white"
                      value={num}
                    >
                      {num} Guests
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-white/5">
              <div className="text-left">
                <span className="text-[10px] text-nature-sand/55 block">
                  Estimated Price
                </span>
                <span className="font-sora font-extrabold text-white text-lg">
                  ₹{estimatedPrice.toLocaleString()}
                </span>
              </div>

              <a
                href="#contact"
                className="w-full sm:w-auto bg-gradient-to-r from-nature-gold to-nature-orange text-nature-forest font-outfit font-bold px-6 py-3 rounded-xl transition-all duration-300 text-center text-xs tracking-wider shadow-lg shadow-nature-gold/15 flex items-center justify-center gap-2"
              >
                <span>Book This Escape</span>
                <ArrowRight className="w-3.5 h-3.5 text-nature-forest" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ----------------- 2. ABOUT SECTION ----------------- */}
      <section
        id="about"
        className="py-24 relative overflow-hidden bg-forest-glow"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Collage Panel */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4">
                {/* Large Main Collage Image */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="col-span-8 overflow-hidden rounded-3xl aspect-[4/5] shadow-2xl border-4 border-white"
                >
                  <img
                    src="/pool.png"
                    alt="Eco pool and cottages"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>

                {/* Second Collage Image (Slightly Offset) */}
                <div className="col-span-4 flex flex-col gap-4 justify-between">
                  <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="overflow-hidden rounded-3xl aspect-square shadow-xl border-4 border-white"
                  >
                    <img
                      src="/picnic.png"
                      alt="Family picnic"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </motion.div>

                  {/* Third Collage Image (Small Overlapping) */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="overflow-hidden rounded-3xl aspect-square shadow-xl border-4 border-white"
                  >
                    <img
                      src="/bullock_cart.png"
                      alt="Bullock cart ride"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Decorative Circle badge */}
              <div className="absolute -bottom-6 -right-6 bg-nature-gold text-white w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-lg border-4 border-white z-20">
                <span className="font-outfit font-extrabold text-2xl leading-none">
                  100%
                </span>
                <span className="font-poppins text-[10px] tracking-wider uppercase font-semibold mt-1">
                  Organic
                </span>
              </div>
            </div>

            {/* Right Details Panel */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
                Our Story
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-6 leading-tight">
                Where Luxury Comfort <br />
                Meets Rustic Roots
              </h2>

              <div className="space-y-4 text-nature-forest/80 font-poppins leading-relaxed mb-10 text-justify">
                <p>
                  Bahar Picnic Point was founded on the philosophy that true
                  luxury lies in simplicity. Nestled at the foothills of
                  mountains and surrounded by acres of fertile farmland, our
                  resort offers a refined escape from the frenetic pace of city
                  life.
                </p>
                <p>
                  Here, we bring you closer to nature. You can walk through our
                  organic vegetable farms, learn ancestral agricultural
                  techniques, and enjoy hand-cooked Maharashtrian meals, all
                  while having access to premium facilities like our pristine
                  eco-pool, private cottages, and curated events.
                </p>
              </div>

              {/* Counters Grid */}
              <div className="grid grid-cols-2 gap-8 border-t border-nature-beige/60 pt-8">
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="15000" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    Happy Visitors
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="20" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    Activities Included
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="45" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    Acres of Greenery
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-extrabold text-nature-forest flex items-center">
                    <AnimatedCounter value="4500" suffix="+" />
                  </h4>
                  <p className="text-xs uppercase font-semibold text-nature-clay tracking-wider mt-1">
                    Families Welcomed
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 3. ACTIVITIES SECTION ----------------- */}
      <section id="activities" className="py-24 bg-nature-mint/45 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-forest-glow rounded-full blur-[100px] pointer-events-none opacity-40" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-sun-glow rounded-full blur-[100px] pointer-events-none opacity-30" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nature-forest/5 border border-nature-forest/10 mb-4">
              <Sprout className="w-4 h-4 text-nature-gold animate-bounce" />
              <span className="font-outfit text-xs font-bold text-nature-forest uppercase tracking-widest">
                Recreation & Play
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              Curated Agrotourism Activities
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              Explore a handpicked list of outdoor activities designed to
              reconnect your family with farm life and provide blissful
              relaxation.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {[
              { id: "all", label: "All Experiences" },
              { id: "agrotourism", label: "Agrotourism" },
              { id: "adventure-fun", label: "Adventure & Fun" },
              { id: "relaxation", label: "Relaxation" },
              { id: "family-kids", label: "Family & Kids" },
            ].map((tab) => {
              const isActive = activeActivityTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveActivityTab(tab.id)}
                  className="px-6 py-2.5 rounded-full font-outfit font-semibold text-sm transition-colors duration-300 relative overflow-hidden focus:outline-none"
                  style={{
                    color: isActive ? "#ffffff" : "#142d17"
                  }}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive ? (
                    <motion.div
                      layoutId="activeActivityTabBg"
                      className="absolute inset-0 bg-nature-forest z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-nature-beige/45 hover:bg-nature-beige/80 z-0 transition-colors" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {activities
                .filter(
                  (act) =>
                    activeActivityTab === "all" ||
                    act.categories.includes(activeActivityTab)
                )
                .map((act, idx) => {
                  const IconComp = act.icon;
                  return (
                    <motion.div
                      layout
                      key={act.id}
                      initial={{ opacity: 0, scale: 0.9, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      exit={{ opacity: 0, scale: 0.9, y: 30 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      className="relative h-[440px] rounded-[32px] overflow-hidden group shadow-lg border border-nature-beige/40 flex flex-col justify-end"
                    >
                      {/* Background Image with Zoom */}
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                        style={{ backgroundImage: `url('${act.image}')` }}
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-nature-forest via-nature-forest/45 to-transparent transition-opacity duration-500 opacity-80 group-hover:opacity-90 z-10" />

                      {/* Top Floating Badges */}
                      <div className="absolute top-5 left-5 z-20">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold tracking-wide uppercase">
                          <IconComp className="w-3.5 h-3.5 text-nature-gold" />
                          <span>
                            {act.categories[0].replace('-', ' ')}
                          </span>
                        </div>
                      </div>

                      {act.tag && (
                        <div className="absolute top-5 right-5 z-20">
                          <span className="bg-nature-gold text-nature-forest text-[10px] font-extrabold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md">
                            {act.tag}
                          </span>
                        </div>
                      )}

                      {/* Sliding Frosted Glass Info Panel */}
                      <div className="relative z-20 w-full p-4">
                        <div className="glass-card-dark backdrop-blur-xl border border-white/10 rounded-[24px] p-5 transform translate-y-[84px] group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col gap-3">
                          {/* Header */}
                          <div>
                            <span className="text-[10px] text-nature-gold font-bold uppercase tracking-widest block mb-1">
                              Best For: {act.bestFor}
                            </span>
                            <h3 className="font-outfit font-extrabold text-xl text-white">
                              {act.title}
                            </h3>
                          </div>

                          {/* Description */}
                          <p className="text-xs text-nature-sand/80 font-poppins leading-relaxed line-clamp-2">
                            {act.description}
                          </p>

                          {/* Hidden Content Revealed on Hover */}
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 pt-3 border-t border-white/10 flex flex-col gap-4">
                            {/* Quick Stats */}
                            <div className="flex items-center justify-between text-[11px] text-nature-sand/70 font-medium">
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-nature-gold" /> {act.duration}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-nature-gold" /> {act.timing.split(',')[0]}
                              </span>
                            </div>

                            {/* CTA Button */}
                            <button
                              onClick={() => setSelectedActivity(act)}
                              className="w-full bg-nature-gold hover:bg-nature-sunlight text-nature-forest font-outfit font-bold py-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-nature-gold/10"
                            >
                              <span>Discover Experience</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </motion.div>

          {/* Activity Details Modal Overlay */}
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
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedActivity(null)}
                    className="absolute top-6 right-6 text-white hover:text-nature-gold p-2 bg-black/30 hover:bg-black/50 rounded-full transition-all duration-300 z-50 backdrop-blur-sm border border-white/10"
                    aria-label="Close details"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  {/* Left Column - Image Panel */}
                  <div className="w-full md:w-1/2 min-h-[250px] md:min-h-[500px] relative overflow-hidden flex flex-col justify-end">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${selectedActivity.image}')` }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-nature-forest via-nature-forest/40 to-transparent z-10" />

                    {/* Info Overlay */}
                    <div className="relative z-20 p-8 text-white">
                      <span className="inline-block bg-nature-gold text-nature-forest text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full mb-3 shadow-md">
                        {selectedActivity.tag || "Activity"}
                      </span>
                      <h4 className="font-sora font-extrabold text-2xl leading-tight">
                        {selectedActivity.title}
                      </h4>
                      <p className="text-xs text-nature-sand/70 mt-1 uppercase tracking-widest font-medium">
                        Bahar Picnic Point Experience
                      </p>
                    </div>
                  </div>

                  {/* Right Column - Content Panel */}
                  <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-between bg-white overflow-y-auto max-h-[60vh] md:max-h-[600px]">
                    <div className="space-y-6">
                      {/* Category Info */}
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-nature-mint text-nature-forest flex items-center justify-center shrink-0 shadow-sm">
                          {React.createElement(selectedActivity.icon, {
                            className: "w-6 h-6 text-nature-forest"
                          })}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-nature-gold uppercase tracking-wider block">
                            Featured Activity
                          </span>
                          <span className="text-sm font-semibold text-nature-forest capitalize">
                            {selectedActivity.categories[0].replace('-', ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-nature-forest/80 font-poppins leading-relaxed text-justify">
                        {selectedActivity.description}
                      </p>

                      {/* Highlights */}
                      <div>
                        <span className="font-outfit font-extrabold text-xs text-nature-forest uppercase tracking-widest mb-3 block">
                          Activity Highlights
                        </span>
                        <ul className="space-y-2">
                          {selectedActivity.details.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <Check className="w-4 h-4 text-nature-gold shrink-0 mt-0.5" />
                              <span className="text-xs text-nature-forest/90 font-poppins">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Detail Grid */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-nature-beige/40">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-nature-gold" /> Timings
                          </span>
                          <span className="text-xs font-semibold text-nature-forest leading-tight">
                            {selectedActivity.timing}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-nature-gold" /> Best For
                          </span>
                          <span className="text-xs font-semibold text-nature-forest leading-tight">
                            {selectedActivity.bestFor}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 col-span-2">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-nature-gold" /> What to Bring
                          </span>
                          <span className="text-xs text-nature-forest/80 font-poppins leading-tight">
                            {selectedActivity.details.whatToBring}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 col-span-2">
                          <span className="text-[10px] font-bold text-nature-clay uppercase tracking-wider flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5 text-nature-gold" /> Safety
                          </span>
                          <span className="text-xs text-nature-forest/80 font-poppins leading-tight">
                            {selectedActivity.details.safety}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action CTA */}
                    <div className="pt-6 mt-6 border-t border-nature-beige/40">
                      <button
                        onClick={() => {
                          setSelectedActivity(null);
                          // Scroll to contact form
                          const target = document.getElementById("contact");
                          if (target) {
                            target.scrollIntoView({ behavior: "smooth" });
                          }
                          
                          // Pre-fill booking values if relevant
                          setFormData(prev => ({
                            ...prev,
                            package: selectedActivity.id === "swimming-pool" || selectedActivity.id === "rain-dance" ? "day" : 
                                     selectedActivity.id === "camping" ? "family" : prev.package
                          }));
                        }}
                        className="w-full bg-nature-forest hover:bg-nature-sage text-white font-outfit font-extrabold py-3 rounded-full text-center transition-colors flex items-center justify-center gap-2 shadow-lg shadow-nature-forest/15"
                      >
                        <span>Book Experience Now</span>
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

      {/* ----------------- 4. EXPERIENCE GALLERY ----------------- */}
      <section id="gallery" className="py-24 bg-nature-sand">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
              Resort Life
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              Capturing Nature's Moments
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              Browse through a visual diary of scenic views, organic harvests,
              and cozy cottages at Bahar Picnic Point.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {[
              "All",
              "Nature",
              "Resort",
              "Farming",
              "Food",
              "Cottages",
              "Picnic",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full font-outfit font-semibold text-sm transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-nature-forest text-white shadow-lg shadow-nature-forest/10"
                    : "bg-nature-beige/40 text-nature-forest hover:bg-nature-beige/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Pinterest-Style Masonry Grid */}
          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence>
              {filteredGallery.map((item, idx) => (
                <motion.div
                  layout
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="break-inside-avoid relative overflow-hidden rounded-3xl cursor-pointer group shadow-md border-2 border-white"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full object-cover h-auto rounded-3xl transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-xs font-semibold text-nature-gold uppercase tracking-wider mb-1">
                      {item.category}
                    </span>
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

        {/* Lightbox Modal Overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] lightbox-overlay flex items-center justify-center p-4 md:p-12"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-white hover:text-nature-gold p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 z-50"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative w-full max-w-5xl flex flex-col md:flex-row bg-nature-dark rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                {/* Image Section */}
                <div className="w-full md:w-2/3 h-[50vh] md:h-[70vh] bg-black/50 flex items-center justify-center relative">
                  <img
                    src={filteredGallery[lightboxIndex].src}
                    alt={filteredGallery[lightboxIndex].title}
                    className="max-w-full max-h-full object-contain"
                  />

                  {/* Left Navigation */}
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
                  {/* Right Navigation */}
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

                {/* Details Section */}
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
                    <span>Explore Bahar Picnic Point</span>
                    <span className="font-semibold text-nature-gold">
                      Gallery {lightboxIndex + 1} / {filteredGallery.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ----------------- 5. WHY CHOOSE US SECTION ----------------- */}
      <section
        id="why-us"
        className="py-24 bg-nature-mint/35 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
              Our Core Pillars
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              Why Bahar Picnic Point?
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              We stand apart from conventional vacation resorts by embedding
              authentic hospitality and eco-friendly standards in everything we
              offer.
            </p>
          </div>

          {/* Alternating Feature Layout */}
          <div className="space-y-16">
            {/* Feature 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5 order-2 lg:order-1"
              >
                <div className="flex gap-4 items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      Pure Nature & Serenity
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      Surrounded by pristine reserves and sprawling hills, our
                      property guarantees absolute silence, clean fresh air, and
                      deep relaxation far from industrial pollutants.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start pt-6 border-t border-nature-beige/40">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      Family Friendly Atmosphere
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      Our facilities are meticulously designed to be inclusive.
                      We provide toddlers with safe soft grass play lawns,
                      seniors with shady benches, and youngsters with adventure
                      parks.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-3xl shadow-xl aspect-[16/9]"
              >
                <img
                  src="/picnic.png"
                  alt="Nature and Family at Bahar Picnic"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>

            {/* Feature 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 overflow-hidden rounded-3xl shadow-xl aspect-[16/9]"
              >
                <img
                  src="/food.png"
                  alt="Organic Fresh Food"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5"
              >
                <div className="flex gap-4 items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      100% Organic & Fresh Food
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      Every meal served comes from our neighboring farm. We use
                      organic farming practices, and we prepare food with
                      traditional cold-press oils and fire stoves.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start pt-6 border-t border-nature-beige/40">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      Safe & Protected Environment
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      With 24/7 security guards, CCTV setups, lifeguards at the
                      pool, and detailed safety protocols at all adventure
                      games, we keep your family safe and protected.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Feature 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5 order-2 lg:order-1"
              >
                <div className="flex gap-4 items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      Ideal Weekend Destination
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      Conveniently located within a 2-hour drive from main metro
                      cities, Bahar Picnic Point is the easiest and most premium
                      retreat to recharge your batteries.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start pt-6 border-t border-nature-beige/40">
                  <div className="w-12 h-12 rounded-xl bg-nature-forest text-white flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-extrabold text-2xl text-nature-forest mb-2">
                      Relaxing Countryside Atmosphere
                    </h3>
                    <p className="text-sm text-nature-forest/75 leading-relaxed text-justify">
                      Unwind on our open terraces, nap under Mango groves, or
                      enjoy birds singing at sunset. We offer peace that heals
                      and relaxes your mind and body.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-3xl shadow-xl aspect-[16/9]"
              >
                <img
                  src="/cottages.png"
                  alt="Relaxing Countryside atmosphere"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 6. FOOD EXPERIENCE SECTION (UPGRADED) ----------------- */}
      <section id="dining" className="py-24 bg-[#0a0d0a] text-nature-sand relative overflow-hidden">
        {/* Glow and Ember Effects */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-nature-orange/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-nature-gold/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Narrative (5 columns) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.2em] flex items-center gap-2">
                <Flame className="w-4 h-4 text-nature-orange animate-pulse" /> Royal Culinary Heritage
              </span>
              <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                Authentic Countryside <br />
                <span className="text-nature-gold">Chulha Kitchen</span>
              </h2>
              <p className="text-sm text-nature-sand/70 font-light leading-relaxed text-justify">
                Step into a sensory journey where recipes passed down through generations are slow-cooked in brass pots over seasoned mango wood fires. We use stone-ground spices and organic ingredients harvested directly from our fields.
              </p>

              {/* Sourcing Highlights */}
              <div className="space-y-4 pt-4">
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-nature-gold/10 flex items-center justify-center text-nature-gold shrink-0">
                    <Sprout className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-white">100% Organic Sourcing</h4>
                    <p className="text-xs text-nature-sand/65">Vegetables, grain, and cold-pressed oils sourced fresh daily from our backyard farm.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-nature-gold/10 flex items-center justify-center text-nature-gold shrink-0">
                    <Flame className="w-5 h-5 text-nature-orange" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-white">Chulha Wood-Fire Slow Cook</h4>
                    <p className="text-xs text-nature-sand/65">Mango and babul wood firewood impart a rich, authentic smoky aroma to the curry gravies.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-nature-gold/10 flex items-center justify-center text-nature-gold shrink-0">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-white">Earthen Pot Setting</h4>
                    <p className="text-xs text-nature-sand/65">Cultured whole-milk curd set in traditional red clay vessels, offering natural minerals.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right side: Thali Explorer (7 columns) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div className="glass-card-dark p-6 sm:p-8 rounded-[32px] border border-white/10 shadow-2xl relative">
                <div className="absolute top-6 right-8 text-nature-gold flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider">
                  <Sparkles className="w-3 h-3 text-nature-gold" /> Interactive Menu
                </div>
                
                <h3 className="font-sora font-extrabold text-xl text-white mb-6">
                  Explore The Heritage Thali
                </h3>

                {/* Thali visual grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {thaliItems.map((item, idx) => {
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
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? "bg-nature-forest text-nature-gold" : "bg-white/5 text-nature-gold"
                        }`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="font-outfit font-extrabold text-xs uppercase tracking-wider block">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected dish details container */}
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
                        {thaliItems[activeThaliItem].name}
                      </h4>
                      <span className="text-[10px] font-bold text-nature-gold uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                        Cooked in Clay/Brass
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-nature-sand/85 font-light leading-relaxed">
                      {thaliItems[activeThaliItem].desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                      <div>
                        <span className="text-[10px] text-nature-gold uppercase font-bold block mb-1">
                          Preparation Method
                        </span>
                        <span className="text-nature-sand/75">{thaliItems[activeThaliItem].method}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-nature-gold uppercase font-bold block mb-1">
                          Sourcing
                        </span>
                        <span className="text-nature-sand/75">{thaliItems[activeThaliItem].sourcing}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Booking Trigger CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-[#142d17]/30 border border-[#142d17]/50 rounded-[24px]">
                <div className="text-left text-xs">
                  <span className="text-white font-bold block">Ready for the Feast?</span>
                  <span className="text-nature-sand/65">Book our Day Picnic package to enjoy unlimited Chulha meals.</span>
                </div>
                <a
                  href="#contact"
                  className="w-full sm:w-auto bg-nature-gold hover:bg-nature-sunlight text-nature-forest font-outfit font-bold px-6 py-3 rounded-xl transition-all duration-300 text-xs text-center tracking-wider uppercase flex items-center justify-center gap-2"
                >
                  <span>Reserve Table</span>
                  <ArrowRight className="w-4 h-4 text-nature-forest" />
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ----------------- 7. TESTIMONIALS (UPGRADED MULTI-CARD MARQUEE) ----------------- */}
      <section
        id="testimonials"
        className="py-28 bg-[#faf8f5] relative overflow-hidden"
      >
        {/* Subtle Decorative Elements */}
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-nature-gold/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/2" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-nature-emerald/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="font-outfit text-xs font-bold text-nature-gold uppercase tracking-[0.25em] flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 animate-pulse text-nature-gold" /> Happy Families
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-nature-forest leading-tight font-sora">
              Stories of Pure Rejuvenation
            </h2>
            <p className="text-nature-forest/75 font-light text-sm md:text-base max-w-xl mx-auto mt-3">
              Read authentic feedback from families, couples, and corporate groups who spent their weekends at our agrotourism haven. Hover over cards to pause scrolling.
            </p>
          </div>

          {/* Infinite Marquee Row */}
          <div className="marquee-container py-4">
            {/* First Track */}
            <div className="marquee-content">
              {testimonials.map((t, idx) => (
                <div
                  key={`t1-${idx}`}
                  className="w-[380px] sm:w-[420px] shrink-0 bg-white/80 backdrop-blur-xl p-8 rounded-[36px] border border-white/90 shadow-[0_20px_40px_rgba(20,45,23,0.03)] relative flex flex-col justify-between hover:shadow-[0_32px_64px_rgba(20,45,23,0.06)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    {/* Top Row: Tag & verified badge */}
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-outfit text-[9px] font-bold text-nature-clay uppercase tracking-widest bg-nature-beige/40 px-3.5 py-1 rounded-full">
                        {t.tag}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-nature-forest/5 border border-nature-forest/10 rounded-full shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#12a149]" />
                        <span className="text-[8px] font-bold font-outfit uppercase tracking-wider text-nature-forest">
                          Verified Visit
                        </span>
                      </div>
                    </div>

                    {/* Rating stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-nature-gold text-nature-gold"
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <p className="text-sm md:text-base font-light text-nature-forest/90 leading-relaxed italic mb-8 font-poppins text-justify">
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Author Info with Double Ring Avatar */}
                  <div className="flex items-center gap-3.5 border-t border-nature-beige/30 pt-6 mt-auto">
                    <div className="relative p-0.5 rounded-full border border-nature-gold/30">
                      <img
                        src={t.avatar}
                        alt={t.author}
                        className="w-11 h-11 rounded-full object-cover border-2 border-nature-gold"
                      />
                    </div>
                    <div>
                      <h4 className="font-outfit font-extrabold text-sm text-nature-forest">
                        {t.author}
                      </h4>
                      <p className="text-[10px] text-nature-clay font-medium">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Duplicated Track for Seamless Loop */}
            <div className="marquee-content" aria-hidden="true">
              {testimonials.map((t, idx) => (
                <div
                  key={`t2-${idx}`}
                  className="w-[380px] sm:w-[420px] shrink-0 bg-white/80 backdrop-blur-xl p-8 rounded-[36px] border border-white/90 shadow-[0_20px_40px_rgba(20,45,23,0.03)] relative flex flex-col justify-between hover:shadow-[0_32px_64px_rgba(20,45,23,0.06)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    {/* Top Row: Tag & verified badge */}
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-outfit text-[9px] font-bold text-nature-clay uppercase tracking-widest bg-nature-beige/40 px-3.5 py-1 rounded-full">
                        {t.tag}
                      </span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-nature-forest/5 border border-nature-forest/10 rounded-full shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#12a149]" />
                        <span className="text-[8px] font-bold font-outfit uppercase tracking-wider text-nature-forest">
                          Verified Visit
                        </span>
                      </div>
                    </div>

                    {/* Rating stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-nature-gold text-nature-gold"
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <p className="text-sm md:text-base font-light text-nature-forest/90 leading-relaxed italic mb-8 font-poppins text-justify">
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Author Info with Double Ring Avatar */}
                  <div className="flex items-center gap-3.5 border-t border-nature-beige/30 pt-6 mt-auto">
                    <div className="relative p-0.5 rounded-full border border-nature-gold/30">
                      <img
                        src={t.avatar}
                        alt={t.author}
                        className="w-11 h-11 rounded-full object-cover border-2 border-nature-gold"
                      />
                    </div>
                    <div>
                      <h4 className="font-outfit font-extrabold text-sm text-nature-forest">
                        {t.author}
                      </h4>
                      <p className="text-[10px] text-nature-clay font-medium">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- 8. PRICING & PACKAGES ----------------- */}
      <section id="packages" className="py-24 bg-nature-mint/45 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
              Transparent Rates
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-4">
              All-Inclusive Day & Stay Packages
            </h2>
            <p className="text-nature-forest/75 font-light text-base md:text-lg">
              Pick a package that perfectly fits your group's size and retreat
              plans. No hidden costs.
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
                  Day Picnic
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  Full Day Retreat
                </p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-nature-forest">
                    ₹799
                  </span>
                  <span className="text-xs text-nature-forest/60 ml-2 font-medium">
                    / adult
                  </span>
                </div>
                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  Children (5-10 yrs): ₹499
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Welcome Breakfast & Tea",
                    "Unlimited Maharashtrian Lunch",
                    "Rain Dance & Music access",
                    "Swimming Pool (with guards)",
                    "Guided Farm Tour",
                    "Bullock Cart Rides",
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
                Select Package
              </a>
            </motion.div>

            {/* Card 2: Family Stay Package - POPULAR */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between border-2 border-nature-gold relative shadow-xl hover:-translate-y-1"
            >
              {/* Most Popular Ribbon */}
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-nature-gold text-nature-forest font-outfit font-extrabold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full border-2 border-white shadow-md">
                ★ Best Value
              </div>

              <div>
                <h3 className="font-outfit font-extrabold text-xl text-nature-forest mb-2">
                  Family Package
                </h3>
                <p className="text-xs text-nature-gold font-bold tracking-wide uppercase mb-6">
                  Complete Day Use Room
                </p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-nature-forest">
                    ₹3,499
                  </span>
                  <span className="text-xs text-nature-forest/60 ml-2 font-medium">
                    / 4 members
                  </span>
                </div>
                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  2 Adults + 2 Kids (Under 12 yrs)
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Private Deluxe Day Room (10am-6pm)",
                    "All Day meals for 4 members",
                    "Private Farm Guide",
                    "Exclusive Bullock Cart Ride",
                    "Unlimited Pool & Rain Dance",
                    "Take-home Organic Veggie Giftbox",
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
                Select Package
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
                  Group Booking
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  Perfect for Office / Friends
                </p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-nature-forest">
                    ₹699
                  </span>
                  <span className="text-xs text-nature-forest/60 ml-2 font-medium">
                    / person
                  </span>
                </div>
                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  Minimum booking: 15 guests
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Custom Buffet Lunch Menu",
                    "Private Dining Pavilion",
                    "Adventure Obstacle Course Coord.",
                    "Team building fun activities",
                    "High Tea with Hot Bhajias",
                    "CCTV monitored parking space",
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
                Select Package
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
                  School Trip
                </h3>
                <p className="text-xs text-nature-clay font-medium tracking-wide uppercase mb-6">
                  Educational Excursion
                </p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-nature-forest">
                    ₹399
                  </span>
                  <span className="text-xs text-nature-forest/60 ml-2 font-medium">
                    / student
                  </span>
                </div>
                <div className="text-xs text-nature-forest/70 font-semibold mb-6">
                  Minimum booking: 30 students
                </div>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Guided Nature & Herb Walk",
                    "Cow Milking demonstration",
                    "Tree sapling planting activity",
                    "Healthy Kids lunch & snackbox",
                    "Dedicated security supervisors",
                    "Complimentary passes for teachers",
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
                Select Package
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
        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-forest-glow rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Side: Details and Map */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <span className="font-outfit text-sm font-bold text-nature-gold uppercase tracking-widest block mb-3">
                  Reach Out
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-nature-forest mb-6">
                  Plan Your Trip
                </h2>
                <p className="text-nature-forest/75 font-light leading-relaxed">
                  Have questions about custom packages, stays, or dietary
                  requests? Call us directly or drop by. We are available all
                  week.
                </p>
              </div>

              {/* Contact Information List */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <MapPin className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      Location
                    </h4>
                    <p className="text-xs text-nature-forest/70 font-light mt-0.5">
                      Bahar Picnic Point, Mountain Foothill Road, Pune-412105
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <Phone className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      Phone & WhatsApp
                    </h4>
                    <p className="text-xs text-nature-forest/70 font-light mt-0.5">
                      +91 98765 43210 / +91 98765 43211
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-nature-beige flex items-center justify-center text-nature-forest shadow-sm shrink-0">
                    <Clock className="w-5 h-5 text-nature-gold" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-nature-forest">
                      Resort Timings
                    </h4>
                    <p className="text-xs text-nature-forest/70 font-light mt-0.5">
                      Day picnic: 9:00 AM - 6:00 PM | Camping check-in: 4:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Styled Mock Google Map Iframe */}
              <div className="w-full h-64 rounded-3xl overflow-hidden shadow-lg border-4 border-white relative bg-nature-beige flex items-center justify-center">
                <iframe
                  title="Bahar Picnic Point Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.0436034177!2d73.7898031!3d18.5204303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43807d928c0!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-none absolute inset-0 opacity-85 hover:opacity-100 transition-opacity"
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
                Book Your Nature Escape
              </h3>
              <p className="text-xs text-nature-forest/60 font-light mb-8">
                Calculate your total, fill details, and book instantly via
                WhatsApp.
              </p>

              <form onSubmit={handleSubmitBooking} className="space-y-6">
                {/* Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm"
                    />
                  </div>

                  {/* Date Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="date"
                      className="font-outfit text-xs font-semibold text-nature-forest tracking-wider uppercase"
                    >
                      Arrival Date *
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
                      Select Package *
                    </label>
                    <select
                      id="package"
                      name="package"
                      value={formData.package}
                      onChange={handleInputChange}
                      className="glass-input px-5 py-3.5 rounded-2xl text-sm text-nature-forest/75 cursor-pointer"
                    >
                      <option value="day">Day Picnic (₹799 / adult)</option>
                      <option value="family">
                        Family Stay Package (₹3,499)
                      </option>
                      <option value="group">Group Booking (₹699 / head)</option>
                      <option value="school">School Trip (₹399 / head)</option>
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
                        <span>Total Visitors *</span>
                      </span>
                      <span className="text-nature-clay font-bold font-sora">
                        {formData.visitors} Members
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

                    {/* Minimum warnings helper */}
                    {formData.package === "group" && formData.visitors < 15 && (
                      <span className="text-[10px] text-nature-orange font-medium">
                        ⚠️ Note: Group rates require a minimum of 15 members.
                      </span>
                    )}
                    {formData.package === "school" &&
                      formData.visitors < 30 && (
                        <span className="text-[10px] text-nature-orange font-medium">
                          ⚠️ Note: School excursions require a minimum of 30
                          students.
                        </span>
                      )}
                  </div>
                </div>

                {/* Estimate Cost Box */}
                <div className="bg-nature-mint/80 border border-nature-lightgreen/30 p-5 rounded-2xl flex items-center justify-between mt-6">
                  <div>
                    <h5 className="font-outfit text-xs font-bold text-nature-forest uppercase tracking-wider">
                      Estimated Total
                    </h5>
                    <p className="text-[10px] text-nature-clay mt-0.5">
                      Calculated based on standard rates
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-sora font-extrabold text-2xl text-nature-forest">
                      ₹{estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#12a149] to-[#0d7936] hover:from-[#0d7936] hover:to-[#12a149] text-white font-outfit font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-green-600/10 hover:shadow-green-600/20"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Booking Request via WhatsApp</span>
                </button>

                {bookingSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-nature-forest text-nature-sand rounded-xl text-center text-xs font-medium"
                  >
                    🎉 Request prepared! Opening WhatsApp Web / Mobile...
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------- 10. PREMIUM FOOTER ----------------- */}
      <footer className="bg-nature-dark text-nature-sand border-t border-white/5 py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Column 1: Logo & Brand */}
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-3">
                <Logo className="w-14 h-14" />
                <div className="flex flex-col">
                  <span className="font-sora font-extrabold tracking-wider leading-none text-2xl text-white">
                    BAHAR
                  </span>
                  <span className="font-outfit font-medium text-xs tracking-widest text-nature-gold">
                    PICNIC POINT
                  </span>
                </div>
              </a>
              <p className="text-xs text-nature-sand/70 leading-relaxed font-light text-justify">
                A premium countryside resort and agrotourism destination where
                guests experience authentic Maharashtrian culture, organic food,
                and total nature rejuvenation.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  "Home",
                  "About",
                  "Activities",
                  "Gallery",
                  "Why Us",
                  "Dining",
                  "Packages",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "-")}`}
                      className="text-xs text-nature-sand/85 hover:text-nature-gold font-medium transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & Support */}
            <div>
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                Direct Support
              </h4>
              <ul className="space-y-3 text-xs text-nature-sand/85 font-medium">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-nature-gold" />
                  <span>+91 98765 43210</span>
                </li>
                <li>WhatsApp Support available 24/7</li>
                <li className="text-nature-sand/60 font-light mt-4">
                  For corporate, school or wedding inquiries: <br />
                  <span className="text-nature-gold font-medium">
                    events@baharpicnic.com
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="space-y-4">
              <h4 className="font-outfit font-bold text-sm text-white uppercase tracking-wider mb-6">
                Stay Connected
              </h4>
              <p className="text-xs text-nature-sand/70 font-light">
                Subscribe to get notifications on farming harvest festivals and
                exclusive family deals.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-nature-gold w-full"
                />
                <button className="bg-nature-gold hover:bg-nature-sunlight text-nature-forest px-4 rounded-xl text-xs font-bold font-outfit transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Bottom copyright */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-nature-sand/55 font-medium">
            <span>
              © {new Date().getFullYear()} Bahar Picnic Point. All Rights
              Reserved. Designed for premium agrotourism.
            </span>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
