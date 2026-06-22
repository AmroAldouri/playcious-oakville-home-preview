"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Users,
  Car,
  Gamepad2,
  Mountain,
  Baby,
  Zap,
  Clock,
  Gift,
  Star,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

// Types
interface PartyPackage {
  id: number;
  name: string;
  price: string;
  duration: string;
  guests: string;
  features: string[];
  accent: string;
  buttonColor: string;
  image: string;
}

interface Attraction {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  accent: string;
  image: string;
}

// Data
const attractions: Attraction[] = [
  {
    icon: <Users className="w-8 h-8" />,
    title: "Soft Play Paradise",
    description: "Multi-level play structures, giant slides, ball pits, and cushioned climbing for endless imaginative adventures.",
    color: "bg-[#facc15]",
    accent: "text-[#1e293b]",
    image: "/images/soft-play-jungle-gym.png",
  },
  {
    icon: <Car className="w-8 h-8" />,
    title: "Bumper Cars & Laser Tag",
    description: "High-energy bumper car arena combined with an exciting multi-level laser tag battlefield. Perfect for all ages!",
    color: "bg-[#3b82f6]",
    accent: "text-white",
    image: "/images/bumper-cars.png",
  },
  {
    icon: <Gamepad2 className="w-8 h-8" />,
    title: "Arcade Games",
    description: "Classic and modern arcade favorites. Win tickets and redeem amazing prizes at our prize counter.",
    color: "bg-[#a855f7]",
    accent: "text-white",
    image: "/images/arcade.png",
  },
  {
    icon: <Mountain className="w-8 h-8" />,
    title: "Climbing & Adventure",
    description: "Challenging rock walls, rope courses, and exciting obstacle elements that build confidence and strength.",
    color: "bg-[#22c55e]",
    accent: "text-white",
    image: "/images/climbing.png",
  },
  {
    icon: <Baby className="w-8 h-8" />,
    title: "Toddler Town",
    description: "A safe, sensory-rich zone designed especially for little ones ages 0-4 with soft floors and gentle play.",
    color: "bg-[#f43f5e]",
    accent: "text-white",
    image: "/images/toddler-area.png",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Ninja Obstacle Course",
    description: "Twisting tunnels, rope obstacles, and fast-paced ninja challenges that kids cannot get enough of.",
    color: "bg-[#eab308]",
    accent: "text-[#1e293b]",
    image: "/images/ninja-course.png",
  },
];

const partyPackages: PartyPackage[] = [
  {
    id: 1,
    name: "Classic Bash",
    price: "$299",
    duration: "90 minutes",
    guests: "Up to 10 kids",
    features: [
      "Private party room (1 hr)",
      "Unlimited play time",
      "Party host included",
      "Basic decorations",
      "Juice boxes & water",
    ],
    accent: "border-[#facc15]",
    buttonColor: "btn-yellow",
    image: "/images/ball-pit-birthday.png",
  },
  {
    id: 2,
    name: "Deluxe Party",
    price: "$449",
    duration: "2 hours",
    guests: "Up to 15 kids",
    features: [
      "Premium private room (1.5 hr)",
      "Dedicated party host",
      "Themed decorations",
      "Pizza & drinks for kids",
      "Goodie bags for guests",
      "Reserved play area",
    ],
    accent: "border-[#3b82f6] ring-2 ring-[#3b82f6]/20",
    buttonColor: "btn-blue",
    image: "/images/party-room-encanto.png",
  },
  {
    id: 3,
    name: "Ultimate Celebration",
    price: "$649",
    duration: "2.5 hours",
    guests: "Up to 20 kids",
    features: [
      "VIP party suite (2 hr)",
      "Professional host + assistant",
      "Custom theme & decor",
      "Full catered food spread",
      "Premium goodie bags",
      "Laser tag or bumper cars add-on",
      "Photo booth session",
    ],
    accent: "border-[#a855f7]",
    buttonColor: "btn-purple",
    image: "/images/soft-play-jungle-gym.png",
  },
];

const galleryImages = [
  { id: 1, src: "/images/soft-play-jungle-gym.png", alt: "Multi-level soft play paradise" },
  { id: 2, src: "/images/bumper-cars.png", alt: "Kids racing bumper cars" },
  { id: 3, src: "/images/animal-bumper-cars.png", alt: "Animal-themed bumper cars" },
  { id: 4, src: "/images/arcade.png", alt: "Modern arcade games" },
  { id: 5, src: "/images/climbing.png", alt: "Climbing structures and rock walls" },
  { id: 6, src: "/images/toddler-area.png", alt: "Toddler interactive play zone" },
  { id: 7, src: "/images/ninja-course.png", alt: "Ninja obstacle course" },
  { id: 8, src: "/images/ball-blaster.png", alt: "Ball blaster arena" },
  { id: 9, src: "/images/ball-pit-birthday.png", alt: "Birthday celebration in the ball pit" },
  { id: 10, src: "/images/party-room-encanto.png", alt: "Themed birthday party room" },
  { id: 11, src: "/images/bumper-car-single.png", alt: "Futuristic bumper car rides" },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardHover = {
  scale: 1.015,
  transition: { duration: 0.2, ease: "easeOut" as const },
};

export default function PlayciousOakville() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PartyPackage | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMenuOpen(false);
  };

  const handleBookPackage = (pkg: PartyPackage) => {
    setSelectedPackage(pkg);
    setIsMenuOpen(false);
    // Pre-fill some data
    setFormData((prev) => ({
      ...prev,
      guests: pkg.guests.replace(/\D/g, ""),
    }));
  };

  const closeModal = () => {
    setSelectedPackage(null);
    // Reset form after close animation
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        guests: "",
        message: "",
      });
    }, 300);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking success
    alert(
      `Thank you, ${formData.name.split(" ")[0]}! 🎉\n\nWe've received your request for the ${selectedPackage?.name}.\nWe'll contact you within 1 hour to confirm.`
    );
    closeModal();
  };

  const navLinks = [
    { label: "Parties", id: "parties" },
    { label: "Activities", id: "activities" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen bg-[#fffef5] text-[#1e293b] overflow-x-hidden">
      {/* ========== STICKY NAVBAR ========== */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#facc15] via-[#3b82f6] to-[#a855f7] flex items-center justify-center shadow-md group-active:scale-95 transition-transform">
              <span className="text-white font-black text-2xl tracking-tighter">P</span>
            </div>
            <div>
              <div className="font-bold text-2xl tracking-tighter">Playcious</div>
              <div className="text-[10px] text-slate-500 -mt-1.5 font-medium">OAKVILLE</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-9 text-sm">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="nav-link"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Book Button + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection("parties")}
              className="btn-primary btn-yellow hidden sm:flex text-base px-6 py-2.5"
            >
              Book a Party
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full hover:bg-slate-100 active:bg-slate-200 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-white"
            >
              <div className="px-6 py-8 flex flex-col gap-6 text-lg">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-left py-1 font-medium text-slate-700 active:text-black"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("parties")}
                  className="btn-primary btn-yellow mt-4 w-full justify-center"
                >
                  Book a Party
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-16 pb-12 overflow-hidden bg-[#0f172a]">
        <Image
          src="/images/soft-play-jungle-gym.png"
          alt="Playcious Oakville indoor playground"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/75 to-[#0f172a]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_0.8px,transparent_1px)] bg-[length:5px_5px]" />
        
        {/* Colorful gradient blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#facc15] opacity-20 blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-[#3b82f6] opacity-20 blur-[120px]" />
        <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#a855f7] opacity-10 blur-[90px]" />

        {/* Floating decorative shapes */}
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] left-[12%] w-16 h-16 rounded-2xl bg-[#facc15] opacity-70 hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[22%] right-[15%] w-12 h-12 rounded-full bg-[#22c55e] opacity-60 hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[38%] right-[22%] w-8 h-8 rounded-xl bg-white/70 hidden lg:block"
        />

        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur border border-white/20">
            <Star className="w-4 h-4 text-[#facc15]" /> Voted #1 Family Fun in Oakville
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.92] mb-6">
            Unlimited Indoor<br />Fun in Oakville!
          </h1>

          <p className="max-w-[620px] mx-auto text-xl md:text-2xl text-white/80 font-light tracking-tight mb-10">
            Where kids play harder, laugh louder, and create memories that last a lifetime.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection("parties")}
              className="btn-primary btn-yellow group w-full sm:w-auto text-xl px-10 py-4 flex items-center gap-3"
            >
              Book Your Party
              <ArrowRight className="group-hover:translate-x-0.5 transition" />
            </button>
            <button
              onClick={() => scrollToSection("activities")}
              className="btn-primary btn-outline w-full sm:w-auto text-xl px-10 py-4 border-white/80 hover:border-white"
            >
              Explore Activities
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-white/60 text-sm">
            <div>✓ Open 7 days</div>
            <div>✓ Ages 0–12</div>
            <div>✓ Climate controlled</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
        </motion.div>
      </section>

      {/* ========== INTRO / ABOUT ========== */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-block mb-3">
              <span className="accent-bar" />
            </div>
            <h2 className="section-title mb-6">Play. Celebrate. Repeat.</h2>
            <p className="text-xl text-[#475569] leading-relaxed">
              Playcious Oakville is the premier indoor playground destination in the heart of Oakville.
              With over 12,000 sq ft of safe, clean, high-energy play space, we bring families together for
              epic adventures, unforgettable birthday parties, and non-stop fun.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                { number: "12K+", label: "sq ft of fun" },
                { number: "50K+", label: "happy visitors" },
                { number: "1000+", label: "epic parties" },
                { number: "4.9", label: "Google rating" },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl py-5 px-4 border border-slate-100">
                  <div className="font-bold text-3xl tracking-tighter text-[#1e293b]">{stat.number}</div>
                  <div className="text-sm text-[#475569] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/ball-blaster.png"
              alt="Ball blaster arena at Playcious Oakville"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* ========== ATTRACTIONS GRID ========== */}
      <section id="activities" className="bg-white py-16 md:py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="accent-bar mb-4" />
              <h2 className="section-title">Our Attractions</h2>
            </div>
            <p className="max-w-md text-lg text-[#475569]">
              Six incredible zones of active, imaginative play designed for every age and energy level.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {attractions.map((attraction, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={cardHover}
                className="attraction-card group border border-slate-100 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={attraction.image}
                    alt={attraction.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  <div className={`absolute top-4 left-4 p-3 rounded-2xl ${attraction.color} ${attraction.accent} shadow-lg`}>
                    {attraction.icon}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="font-bold text-2xl tracking-tight mb-3">{attraction.title}</h3>
                  <p className="text-[#475569] leading-relaxed flex-1">{attraction.description}</p>
                  <div className="mt-6 inline-flex items-center text-sm font-semibold text-[#1e293b] group-hover:gap-2 gap-1 transition-all">
                    Discover more <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========== PARTY PACKAGES HIGHLIGHT ========== */}
      <section id="parties" className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
          <span className="accent-bar mb-4" />
          <h2 className="section-title mb-4">Birthday Party Packages</h2>
          <p className="text-xl text-[#475569] max-w-lg mx-auto">
            Choose the perfect celebration. All packages include unlimited play and dedicated staff support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {partyPackages.map((pkg, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.2 }}
              className={`party-card flex flex-col border-2 ${pkg.accent} rounded-3xl overflow-hidden`}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={`${pkg.name} at Playcious Oakville`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-8 pb-6">
                <div className="uppercase tracking-[3px] text-xs font-semibold text-[#475569] mb-1">
                  Most Popular Choice
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black tracking-[-3px]">{pkg.price}</span>
                </div>
                <div className="font-bold text-3xl tracking-tight mt-1 mb-1">{pkg.name}</div>
                <div className="flex items-center gap-4 text-sm text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" /> {pkg.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4" /> {pkg.guests}
                  </span>
                </div>
              </div>

              <div className="px-8 flex-1">
                <ul className="space-y-3.5">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px]">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 pt-7 mt-auto">
                <button
                  onClick={() => handleBookPackage(pkg)}
                  className={`btn-primary w-full text-lg ${pkg.buttonColor} flex items-center justify-center gap-2`}
                >
                  Select {pkg.name.split(" ")[0]} Package
                  <Gift className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-9 text-sm text-[#475569]">
          All parties include socks for every guest. Custom packages and weekday discounts available.
        </div>
      </section>

      {/* ========== GALLERY TEASER ========== */}
      <section id="gallery" className="bg-white py-16 md:py-20 border-y">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-y-4 mb-9">
            <div>
              <span className="accent-bar" />
              <h2 className="section-title mt-3">See the Fun in Action</h2>
            </div>
            <button
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-2 font-semibold text-lg self-start md:self-auto hover:gap-3 transition-all"
            >
              Plan your visit <ArrowRight />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div key={img.id} className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-slate-100">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="gallery-img group-hover:scale-110 object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/50" />
                <div className="absolute bottom-5 left-6 right-6 text-white text-lg font-semibold tracking-tight drop-shadow">
                  {img.alt}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT / FINAL CTA ========== */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <span className="accent-bar" />
          <h2 className="section-title mt-4 mb-4">Ready to make some magic?</h2>
          <p className="text-xl text-[#475569]">
            Call us or fill out the form and we will get back to you within the hour to lock in your date.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
          <a
            href="tel:905-555-0199"
            className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-slate-100 hover:border-[#facc15] group transition-colors"
          >
            <div className="rounded-xl bg-[#facc15] p-3 text-[#1e293b] group-hover:scale-110 transition">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="font-semibold">Call us</div>
              <div className="text-[#475569]">(905) 555-0199</div>
            </div>
          </a>

          <a
            href="mailto:hello@playciousoakville.ca"
            className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-slate-100 hover:border-[#3b82f6] group transition-colors"
          >
            <div className="rounded-xl bg-[#3b82f6] p-3 text-white group-hover:scale-110 transition">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="font-semibold">Email us</div>
              <div className="text-[#475569]">hello@playciousoakville.ca</div>
            </div>
          </a>

          <div className="flex items-center gap-4 bg-white rounded-2xl p-6 border border-slate-100">
            <div className="rounded-xl bg-[#a855f7] p-3 text-white">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="font-semibold">Visit us</div>
              <div className="text-[#475569]">2455 Wyecroft Rd, Oakville</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection("parties")}
          className="mt-10 btn-primary btn-yellow text-xl px-14 py-4"
        >
          Book Your Party Today
        </button>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[#0f172a] text-white/90 pt-14 pb-9">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-y-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#facc15] via-[#3b82f6] to-[#a855f7] flex items-center justify-center">
                <span className="text-white font-black text-xl tracking-tighter">P</span>
              </div>
              <div className="font-bold text-2xl tracking-tighter text-white">Playcious Oakville</div>
            </div>
            <p className="max-w-sm text-white/60 text-[15px]">
              The favorite place in Oakville for high-energy indoor play, epic birthday parties, and family memories.
            </p>
          </div>

          <div className="md:col-span-3 text-sm">
            <div className="font-semibold text-white mb-4 tracking-widest text-xs">EXPLORE</div>
            <div className="space-y-2.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 text-sm">
            <div className="font-semibold text-white mb-4 tracking-widest text-xs">VISIT US</div>
            <div className="space-y-1 text-white/70">
              <div>2455 Wyecroft Road</div>
              <div>Oakville, ON L6L 6P4</div>
              <div className="pt-2">
                <a href="tel:905-555-0199" className="hover:text-white transition">(905) 555-0199</a>
              </div>
              <a href="mailto:hello@playciousoakville.ca" className="hover:text-white transition">
                hello@playciousoakville.ca
              </a>
            </div>

            <div className="mt-6 text-xs text-white/50">
              Open daily • 9:30am – 7:00pm<br />
              Last entry 5:30pm
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 text-center text-xs text-white/50 max-w-7xl mx-auto px-6">
          © {new Date().getFullYear()} Playcious Oakville. Made with ❤️ for families who love to play.
        </div>
      </footer>

      {/* ========== BOOKING MODAL ========== */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.18 }}
              className="w-full max-w-[520px] rounded-3xl bg-white overflow-hidden shadow-2xl"
            >
              <div className="p-8 pb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm font-semibold text-[#facc15]">YOU ARE BOOKING</div>
                    <div className="text-3xl font-bold tracking-tight">{selectedPackage.name}</div>
                  </div>
                  <button onClick={closeModal} className="p-2 -mr-2 text-slate-400 hover:text-slate-600">
                    <X size={22} />
                  </button>
                </div>
                <div className="text-4xl font-black tracking-[-2px] mt-1 text-[#1e293b]">
                  {selectedPackage.price}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 pt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">PARENT / GUARDIAN</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Alex Rivera"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg placeholder:text-slate-400 focus:border-[#facc15] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">PHONE</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(905) 555-1234"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg placeholder:text-slate-400 focus:border-[#facc15] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">EMAIL</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@email.com"
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg placeholder:text-slate-400 focus:border-[#facc15] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">PREFERRED DATE</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg focus:border-[#facc15] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">NUMBER OF GUESTS</label>
                  <input
                    type="text"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    placeholder="12"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-lg placeholder:text-slate-400 focus:border-[#facc15] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold tracking-widest text-slate-500 block mb-1.5">ANYTHING ELSE?</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="We would love a unicorn theme if possible!"
                    className="w-full resize-y rounded-2xl border border-slate-200 px-4 py-3 text-lg placeholder:text-slate-400 focus:border-[#facc15] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full text-xl py-4 mt-2 btn-yellow"
                >
                  Request This Date
                </button>

                <p className="text-center text-xs text-slate-500 pt-1">
                  We will text or email you within 60 minutes to confirm availability.
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
