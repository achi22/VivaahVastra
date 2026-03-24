"use client";

import React, { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Star,
  Gift,
  ShoppingCart,
  Minus,
  Plus,
  Check,
  ChevronRight,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { cardDesigns, calculatePrice } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { CardCustomization } from "@/lib/types";
import CardPreview from "@/components/CardPreview";

export default function ProductDetailPage() {
  const params = useParams();
  const design = cardDesigns.find((d) => d.slug === params.slug);
  const { addToCart } = useCart();

  const [showBack, setShowBack] = useState(false);
  const [quantity, setQuantity] = useState(100);
  const [addedToCart, setAddedToCart] = useState(false);
  const [customization, setCustomization] = useState<CardCustomization>({
    groomName: "",
    brideName: "",
    weddingDate: "",
    venue: "",
    groomParents: "",
    brideParents: "",
    additionalText: "",
  });

  const pricing = useMemo(
    () => (design ? calculatePrice(design.basePrice, quantity) : { perCard: 0, total: 0 }),
    [design, quantity]
  );

  if (!design) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4">Design Not Found</h1>
          <Link href="/gallery" className="text-maroon-900 dark:text-gold-400 underline">Browse All Designs</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(design, quantity, customization);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const gradient = `linear-gradient(135deg, ${design.colors[0]} 0%, ${design.colors[1]} 100%)`;
  const gradientBack = `linear-gradient(315deg, ${design.colors[1]} 0%, ${design.colors[0]} 100%)`;

  const relatedDesigns = cardDesigns
    .filter((d) => d.id !== design.id && (d.religion === design.religion || d.theme === design.theme))
    .slice(0, 4);

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-white dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-maroon-900 dark:hover:text-gold-400">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/gallery" className="hover:text-maroon-900 dark:hover:text-gold-400">Designs</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-900 dark:text-white">{design.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Card Preview */}
          <div>
            <div className="sticky top-28">
              {/* Main Preview */}
              <div
                className="w-full aspect-[3/4] rounded-2xl flex flex-col items-center justify-center p-8 text-center relative overflow-hidden shadow-2xl cursor-pointer"
                style={{ background: showBack ? gradientBack : gradient }}
                onClick={() => setShowBack(!showBack)}
              >
                <div className="absolute inset-0 opacity-10">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.5" />
                    <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" />
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                      <line key={angle} x1="100" y1="20" x2="100" y2="180" stroke="white" strokeWidth="0.3" transform={`rotate(${angle} 100 100)`} />
                    ))}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                      <ellipse key={`e-${angle}`} cx="100" cy="50" rx="15" ry="30" fill="none" stroke="white" strokeWidth="0.4" transform={`rotate(${angle} 100 100)`} />
                    ))}
                  </svg>
                </div>
                <div className="absolute inset-4 border border-white/20 rounded-xl" />
                <div className="absolute inset-6 border border-white/10 rounded-xl" />

                {!showBack ? (
                  <div className="relative z-10 space-y-3">
                    <div className="text-white/70 text-xs uppercase tracking-[4px]">
                      {design.religion === "Muslim" ? "Bismillah hir Rahman ir Rahim" : design.religion === "Sikh" ? "Ik Onkar Satnam" : design.religion === "Christian" ? "With God&apos;s Blessings" : "|| Shree Ganeshaya Namah ||"}
                    </div>
                    <div className="text-white/60 text-2xl">&#10058;</div>
                    <div className="text-white font-heading text-3xl lg:text-4xl font-bold">
                      {customization.groomName || "Groom"}<br />
                      <span className="text-lg font-normal text-white/70">&amp;</span><br />
                      {customization.brideName || "Bride"}
                    </div>
                    <div className="w-20 h-px bg-white/40 mx-auto" />
                    <div className="text-white/70 text-sm">
                      {customization.weddingDate || "Wedding Date"}
                    </div>
                    <div className="text-white/50 text-xs">
                      {customization.venue || "Wedding Venue"}
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 space-y-4">
                    <div className="text-white/60 text-xs uppercase tracking-[3px]">With Best Compliments From</div>
                    <div className="text-white/90 text-sm leading-relaxed">
                      <p className="font-semibold">{customization.groomParents || "Groom&apos;s Parents"}</p>
                      <p className="text-white/50 text-xs mt-1">Parents of the Groom</p>
                    </div>
                    <div className="w-12 h-px bg-white/30 mx-auto" />
                    <div className="text-white/90 text-sm leading-relaxed">
                      <p className="font-semibold">{customization.brideParents || "Bride&apos;s Parents"}</p>
                      <p className="text-white/50 text-xs mt-1">Parents of the Bride</p>
                    </div>
                    <div className="w-12 h-px bg-white/30 mx-auto" />
                    <div className="text-white/60 text-xs">{customization.additionalText || "Your families cordially invite you..."}</div>
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-500 mt-3">Click to flip card &middot; {showBack ? "Back" : "Front"} view</p>

              {/* Mini thumbnails */}
              <div className="flex gap-3 mt-4 justify-center">
                <button
                  onClick={() => setShowBack(false)}
                  className={`w-16 h-20 rounded-lg border-2 transition-colors ${!showBack ? "border-maroon-900 dark:border-gold-500" : "border-gray-200 dark:border-gray-700"}`}
                  style={{ background: gradient }}
                />
                <button
                  onClick={() => setShowBack(true)}
                  className={`w-16 h-20 rounded-lg border-2 transition-colors ${showBack ? "border-maroon-900 dark:border-gold-500" : "border-gray-200 dark:border-gray-700"}`}
                  style={{ background: gradientBack }}
                />
              </div>
            </div>
          </div>

          {/* Right — Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-maroon-100 dark:bg-maroon-900/30 text-maroon-900 dark:text-gold-400 text-xs font-medium rounded-full">{design.theme}</span>
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full">{design.cardType}</span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-2">{design.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(design.rating) ? "text-gold-500 fill-gold-500" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{design.rating} ({design.reviewCount} reviews)</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{design.description}</p>
            </div>

            {/* Pricing */}
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-end gap-3 mb-4">
                <span className="text-3xl font-bold text-maroon-900 dark:text-gold-400">&#8377;{pricing.perCard}</span>
                <span className="text-gray-500 text-sm mb-1">per card</span>
                {quantity >= 200 && (
                  <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                    {quantity >= 1000 ? "25%" : quantity >= 500 ? "15%" : "5%"} off
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity</label>
                <div className="flex items-center gap-2">
                  {[100, 200, 500, 1000].map((q) => (
                    <button
                      key={q}
                      onClick={() => setQuantity(q)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        quantity === q
                          ? "bg-maroon-900 dark:bg-gold-600 text-white"
                          : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-maroon-300 dark:hover:border-gold-600"
                      }`}
                    >
                      {q}{q === 1000 ? "+" : ""}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <button onClick={() => setQuantity(Math.max(50, quantity - 50))} className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(50, parseInt(e.target.value) || 50))}
                    className="w-24 text-center py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <button onClick={() => setQuantity(quantity + 50)} className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200 dark:border-gray-700 mt-3">
                  <span className="text-gray-500">Total ({quantity} cards)</span>
                  <span className="font-bold text-gray-900 dark:text-white text-lg">&#8377;{pricing.total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            {/* Customization */}
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-4">Customize Your Card (Live Preview)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "groomName", label: "Groom's Name", placeholder: "e.g. Rahul Sharma" },
                  { key: "brideName", label: "Bride's Name", placeholder: "e.g. Priya Verma" },
                  { key: "weddingDate", label: "Wedding Date", placeholder: "e.g. 15th December 2026", },
                  { key: "venue", label: "Venue", placeholder: "e.g. Grand Palace, Jaipur" },
                  { key: "groomParents", label: "Groom's Parents", placeholder: "e.g. Mr. & Mrs. Rajesh Sharma" },
                  { key: "brideParents", label: "Bride's Parents", placeholder: "e.g. Mr. & Mrs. Sunil Verma" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 block">{field.label}</label>
                    <input
                      type="text"
                      placeholder={field.placeholder}
                      value={customization[field.key as keyof CardCustomization]}
                      onChange={(e) => setCustomization({ ...customization, [field.key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600 focus:border-transparent"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 block">Additional Message</label>
                  <textarea
                    placeholder="Any additional text you'd like on the card..."
                    value={customization.additionalText}
                    onChange={(e) => setCustomization({ ...customization, additionalText: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-lg transition-all ${
                  addedToCart
                    ? "bg-green-500 text-white"
                    : "bg-gradient-to-r from-maroon-900 to-maroon-800 dark:from-gold-600 dark:to-gold-700 text-white hover:from-maroon-800 hover:to-maroon-700 dark:hover:from-gold-500 dark:hover:to-gold-600 shadow-lg"
                }`}
              >
                {addedToCart ? <><Check className="w-5 h-5" /> Added to Cart!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
              </button>
              <Link
                href={`/demo?design=${design.slug}`}
                className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-maroon-900 dark:border-gold-500 text-maroon-900 dark:text-gold-400 rounded-full font-bold hover:bg-maroon-50 dark:hover:bg-gray-900 transition-colors"
              >
                <Gift className="w-5 h-5" /> Get Free Demo
              </Link>
            </div>

            <div className="flex gap-4 justify-center">
              <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-maroon-900 dark:hover:text-gold-400 transition-colors">
                <Heart className="w-4 h-4" /> Wishlist
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-maroon-900 dark:hover:text-gold-400 transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/30">
              {[
                { icon: Truck, text: "Free Shipping on 1500+" },
                { icon: Shield, text: "Secure Payments" },
                { icon: RotateCcw, text: "Easy Returns" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1">
                  <item.icon className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-[10px] text-green-700 dark:text-green-400">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {relatedDesigns.length > 0 && (
          <div className="mt-16 lg:mt-24">
            <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedDesigns.map((d) => (
                <CardPreview key={d.id} design={d} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
