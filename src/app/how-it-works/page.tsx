"use client";

import React from "react";
import Link from "next/link";
import {
  Search,
  Palette,
  Gift,
  CreditCard,
  Truck,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Search,
      title: "Browse & Choose",
      subtitle: "Step 1",
      desc: "Explore our collection of 24+ handcrafted wedding card designs. Filter by religion, theme, card type, or budget. Every design is crafted with love for Indian traditions.",
      tips: ["Use filters to find designs for your tradition", "Check ratings and reviews from other families", "Each card is fully customizable"],
    },
    {
      icon: Palette,
      title: "Customize Your Card",
      subtitle: "Step 2",
      desc: "Make the card truly yours. Add the couple's names, wedding date, venue, parents' names, and any special text. Watch the live preview update as you type.",
      tips: ["Live preview shows exactly how your card will look", "Add details for all ceremonies — Haldi, Mehendi, Sangeet, Reception", "Choose your quantity for the best pricing"],
    },
    {
      icon: Gift,
      title: "Get Free Demo",
      subtitle: "Step 3",
      desc: "Not sure yet? Request a free physical demo card delivered to your home. Touch and feel the quality, show it to your family, and decide with confidence.",
      tips: ["Completely free — no payment, no obligation", "Ships in 3-5 business days across India", "Perfect for family approval before the big order"],
    },
    {
      icon: CreditCard,
      title: "Place Your Order",
      subtitle: "Step 4",
      desc: "Happy with the demo? Place your final order. Choose your quantity, select from multiple secure payment options including UPI, Cards, Wallets, and Cash on Delivery.",
      tips: ["Bulk discounts: up to 25% off on 1000+ cards", "Free shipping on orders above ₹1,500", "Secure payments via Razorpay"],
    },
    {
      icon: Truck,
      title: "Delivered with Love",
      subtitle: "Step 5",
      desc: "Sit back and relax! Your beautifully crafted wedding cards are printed, quality-checked, and carefully packed. Delivered to your doorstep within 7-10 business days.",
      tips: ["Track your order in real-time", "Beautifully packaged to protect every card", "Delivered across India — metros to small towns"],
    },
  ];

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
            How It <span className="text-gold-400">Works</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From browsing to doorstep delivery, ordering your dream wedding cards is simple, fast, and completely hassle-free.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-gradient-to-b from-maroon-200 to-transparent dark:from-gold-800 hidden sm:block" />
              )}
              <div className="flex gap-6 sm:gap-8">
                <div className="shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-maroon-900 to-maroon-700 dark:from-gold-600 dark:to-gold-700 flex items-center justify-center shadow-lg">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider">{step.subtitle}</span>
                  <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mt-1 mb-3">{step.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{step.desc}</p>
                  <ul className="space-y-2">
                    {step.tips.map((tip, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center p-10 bg-gradient-to-br from-maroon-900 to-maroon-800 dark:from-gray-800 dark:to-gray-700 rounded-3xl">
          <h2 className="text-2xl font-heading font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-6">
            Browse our designs or request a free demo card to begin your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/gallery" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-maroon-950 font-bold rounded-full">
              Browse Designs <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/demo" className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/10 text-white font-bold rounded-full border border-white/20">
              <Gift className="w-4 h-4" /> Get Free Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
