"use client";

import React from "react";
import Link from "next/link";
import { Heart, Users, Award, Truck, Star, Gift } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-white dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
            Our <span className="text-gold-400">Story</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Born from love for Indian traditions and a passion for beautiful craftsmanship, VivaahVastra brings the soul of Indian weddings to every invitation card we create.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose dark:prose-invert max-w-none">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4">
                A Wedding Card is More Than Paper
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                In Indian culture, a wedding invitation — the <em>Shaadi ka card</em> — is the first impression of a family&apos;s celebration. It carries the warmth of a family&apos;s love, the pride of their traditions, and the joy of two souls coming together.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                At VivaahVastra, we understand that every Vivaah (marriage) is unique. Whether it&apos;s a vibrant Hindu wedding with Haldi and Mehendi ceremonies, an elegant Muslim Nikkah, a sacred Sikh Anand Karaj, or a blessed Christian matrimony — we craft invitations that honor your traditions while reflecting your personal style.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Founded by a team of designers and wedding enthusiasts from across India, VivaahVastra was born from a simple belief: <strong className="text-maroon-900 dark:text-gold-400">every Indian family deserves beautiful, affordable, and hassle-free wedding invitations.</strong>
              </p>
            </div>
            <div className="bg-gradient-to-br from-maroon-900 to-maroon-800 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">🪔</div>
              <p className="text-gold-400 font-heading text-xl italic">
                &ldquo;Vivaaham Mangalam&rdquo;
              </p>
              <p className="text-gray-300 text-sm mt-2">May every marriage be blessed</p>
            </div>
          </div>

          {/* Values */}
          <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-8 text-center">
            What We <span className="text-maroon-900 dark:text-gold-400">Stand For</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Heart, title: "Family First", desc: "We treat every order as if it were for our own family's wedding. Personal attention, care, and quality in every card." },
              { icon: Users, title: "All Traditions Welcome", desc: "Hindu, Muslim, Sikh, Christian, Interfaith — we celebrate every Indian tradition with equal love and respect." },
              { icon: Award, title: "Premium Quality", desc: "From 300 GSM card stock to gold foil stamping, we use only the finest materials for your special occasion." },
              { icon: Truck, title: "Pan-India Delivery", desc: "From metros to small towns, we deliver across India. Because celebrations happen everywhere." },
              { icon: Star, title: "Customer Happiness", desc: "5000+ happy families and counting. Our reviews speak louder than our words." },
              { icon: Gift, title: "Free Demo Promise", desc: "We're so confident in our quality that we send you a free demo card before you place your order." },
            ].map((value, i) => (
              <div key={i} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
                <value.icon className="w-8 h-8 text-maroon-900 dark:text-gold-400 mb-3" />
                <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{value.desc}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { num: "5,000+", label: "Happy Families" },
              { num: "24+", label: "Unique Designs" },
              { num: "500+", label: "Cities Delivered" },
              { num: "4.8/5", label: "Average Rating" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-maroon-50 dark:bg-maroon-900/10 rounded-xl">
                <div className="text-3xl font-bold text-maroon-900 dark:text-gold-400 font-heading">{stat.num}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4">
              Let Us Be Part of Your Celebration
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Browse our designs, get a free demo, and experience the VivaahVastra difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/gallery" className="px-8 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full">
                Browse Designs
              </Link>
              <Link href="/demo" className="px-8 py-3 border-2 border-maroon-900 dark:border-gold-500 text-maroon-900 dark:text-gold-400 font-medium rounded-full">
                Get Free Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
