"use client";

import React from "react";
import Link from "next/link";
import {
  Gift,
  Truck,
  Palette,
  Users,
  Star,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Shield,
  Clock,
} from "lucide-react";
import CardPreview from "@/components/CardPreview";
import { cardDesigns, testimonials } from "@/lib/data";

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-maroon-950 via-maroon-900 to-maroon-950 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 800 800" className="w-full h-full">
          <circle cx="400" cy="400" r="350" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="300" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="250" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="200" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="400" cy="400" r="150" fill="none" stroke="white" strokeWidth="0.3" />
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <line key={a} x1="400" y1="50" x2="400" y2="750" stroke="white" strokeWidth="0.3" transform={`rotate(${a} 400 400)`} />
          ))}
        </svg>
      </div>

      {/* Gold accent top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Trusted by 5,000+ Indian Families</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Beautiful{" "}
              <span className="text-gold-400">Marriage Invitations</span>
              {" "}for Your Special Day
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
              Handcrafted wedding cards for every Indian tradition — Hindu, Muslim,
              Sikh, Christian & more. Customize, preview, and get delivered to your doorstep.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-maroon-950 font-bold rounded-full hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg shadow-gold-500/25 text-lg"
              >
                Browse Designs <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/20 text-lg"
              >
                <Gift className="w-5 h-5" /> Get Free Demo Card
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Gift, text: "Free Demo Before Order" },
                { icon: Truck, text: "Home Delivery Across India" },
                { icon: Palette, text: "100% Customizable" },
                { icon: Users, text: "Trusted by 5000+ Families" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1.5 p-3 bg-white/5 rounded-xl border border-white/10"
                >
                  <badge.icon className="w-5 h-5 text-gold-400" />
                  <span className="text-[11px] text-gray-300 text-center leading-tight">
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating Cards */}
          <div className="hidden lg:flex items-center justify-center relative h-[600px]">
            <div className="absolute top-8 left-8 w-56 animate-float">
              <div
                className="w-full aspect-[3/4] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border-2 border-white/10"
                style={{ background: "linear-gradient(135deg, #800020 0%, #D4AF37 100%)" }}
              >
                <div className="text-white/70 text-[10px] uppercase tracking-[3px] mb-2">Shubh Vivah</div>
                <div className="text-white font-heading text-xl font-bold">Royal Rajputana</div>
                <div className="w-16 h-px bg-white/40 my-3" />
                <div className="text-white/60 text-xs">Marriage Invitation</div>
              </div>
            </div>
            <div className="absolute top-24 right-4 w-52 animate-float-delayed">
              <div
                className="w-full aspect-[3/4] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border-2 border-white/10"
                style={{ background: "linear-gradient(135deg, #006D6F 0%, #D4AF37 100%)" }}
              >
                <div className="text-white/70 text-[10px] uppercase tracking-[3px] mb-2">Ik Onkar</div>
                <div className="text-white font-heading text-lg font-bold">Golden Khanda</div>
                <div className="w-16 h-px bg-white/40 my-3" />
                <div className="text-white/60 text-xs">Anand Karaj</div>
              </div>
            </div>
            <div className="absolute bottom-8 left-24 w-48 animate-float" style={{ animationDelay: "1s" }}>
              <div
                className="w-full aspect-[3/4] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border-2 border-white/10"
                style={{ background: "linear-gradient(135deg, #4A0E2E 0%, #E8C547 100%)" }}
              >
                <div className="text-white/70 text-[10px] uppercase tracking-[3px] mb-2">Floral</div>
                <div className="text-white font-heading text-lg font-bold">Mehndi Magic</div>
                <div className="w-16 h-px bg-white/40 my-3" />
                <div className="text-white/60 text-xs">Henna Artistry</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="text-xs">Scroll to explore</span>
        <ChevronRight className="w-4 h-4 rotate-90" />
      </div>
    </section>
  );
}

function FeaturedDesigns() {
  const featured = cardDesigns.filter((d) => d.isPopular).slice(0, 8);
  return (
    <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            Most Loved <span className="text-maroon-900 dark:text-gold-400">Wedding Card Designs</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our most popular marriage invitation designs, chosen by thousands of happy Indian families for their special celebrations.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((design) => (
            <CardPreview key={design.id} design={design} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-8 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full hover:bg-maroon-800 dark:hover:bg-gold-500 transition-all shadow-lg"
          >
            View All Designs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HowItWorksPreview() {
  const steps = [
    { num: "01", title: "Browse Designs", desc: "Explore 24+ handcrafted invitation designs for every Indian tradition and wedding theme.", icon: Sparkles },
    { num: "02", title: "Customize Your Card", desc: "Add names, dates, venue, and family details. See a live preview of your personalized card.", icon: Palette },
    { num: "03", title: "Get Free Demo", desc: "Request a free physical demo card delivered to your home before placing the final order.", icon: Gift },
    { num: "04", title: "Place Your Order", desc: "Choose your quantity, pay securely via UPI/Card/COD, and relax while we craft your cards.", icon: Shield },
    { num: "05", title: "Delivered to Your Door", desc: "Beautifully packed wedding cards delivered across India within 7-10 business days.", icon: Truck },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            How It <span className="text-maroon-900 dark:text-gold-400">Works</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            From choosing your design to doorstep delivery — it&apos;s simple, fast, and hassle-free.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-gold-300 dark:hover:border-gold-700 transition-colors group">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-maroon-900 to-maroon-700 dark:from-gold-600 dark:to-gold-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <step.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-xs text-gold-600 dark:text-gold-400 font-bold mb-1">{step.num}</div>
              <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{step.desc}</p>
              {i < steps.length - 1 && (
                <ChevronRight className="hidden lg:block absolute top-1/2 -right-5 w-4 h-4 text-gray-300 dark:text-gray-600" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const categories = [
    { name: "Hindu Wedding", emoji: "🪔", count: 10, },
    { name: "Muslim Wedding", emoji: "🌙", count: 4, },
    { name: "Sikh Wedding", emoji: "☬", count: 3, },
    { name: "Christian Wedding", emoji: "✝", count: 2, },
    { name: "Royal & Premium", emoji: "👑", count: 4, },
    { name: "Destination Wedding", emoji: "🏖", count: 2, },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-maroon-950 to-maroon-900 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
            Cards for Every <span className="text-gold-400">Indian Tradition</span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto">
            Whether it&apos;s a grand Shaadi, an elegant Nikkah, a blessed Anand Karaj, or a holy Matrimony — we have the perfect card.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.name} href="/gallery" className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center">
              <div className="text-4xl mb-3">{cat.emoji}</div>
              <h3 className="font-heading font-semibold text-white text-sm mb-1 group-hover:text-gold-400 transition-colors">{cat.name}</h3>
              <p className="text-xs text-gray-400">{cat.count}+ designs</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-4">
            What <span className="text-maroon-900 dark:text-gold-400">Happy Families</span> Say
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Real stories from real Indian families who trusted us with their wedding invitations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-4 h-4 ${j < t.rating ? "text-gold-500 fill-gold-500" : "text-gray-300"}`} />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-heading font-semibold text-gray-900 dark:text-white text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FreeDemoCTA() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 lg:p-16 rounded-3xl bg-gradient-to-br from-maroon-900 via-maroon-800 to-maroon-900 dark:from-gray-800 dark:to-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-500/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm mb-6">
              <Gift className="w-4 h-4" />
              <span>Absolutely Free — No Obligation</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-4">See It Before You Believe It!</h2>
            <p className="text-gray-300 mb-8 max-w-lg mx-auto">
              Get a beautifully printed demo card delivered to your home at &#8377;0. Touch, feel, and show your family before ordering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-maroon-950 font-bold rounded-full hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg text-lg">
                <Gift className="w-5 h-5" /> Get Free Demo Card
              </Link>
              <Link href="/gallery" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/20 text-lg">
                Browse All Designs
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
              <Clock className="w-3 h-3" /> Ships in 3-5 business days across India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedDesigns />
      <CategoriesSection />
      <HowItWorksPreview />
      <TestimonialsSection />
      <FreeDemoCTA />
    </>
  );
}
