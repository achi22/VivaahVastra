"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Eye, Gift } from "lucide-react";
import { CardDesign } from "@/lib/types";

function CardThumbnail({ design, side }: { design: CardDesign; side: "front" | "back" }) {
  const gradient =
    side === "front"
      ? `linear-gradient(135deg, ${design.colors[0]} 0%, ${design.colors[1]} 100%)`
      : `linear-gradient(315deg, ${design.colors[1]} 0%, ${design.colors[0]} 100%)`;

  return (
    <div
      className="w-full aspect-[3/4] rounded-lg flex flex-col items-center justify-center p-4 text-center relative overflow-hidden"
      style={{ background: gradient }}
    >
      {/* Decorative mandala pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="white" strokeWidth="0.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <line
              key={angle}
              x1="100"
              y1="20"
              x2="100"
              y2="180"
              stroke="white"
              strokeWidth="0.3"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={`e-${angle}`}
              cx="100"
              cy="50"
              rx="15"
              ry="30"
              fill="none"
              stroke="white"
              strokeWidth="0.4"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </svg>
      </div>
      {/* Border */}
      <div className="absolute inset-2 border border-white/20 rounded-lg" />
      <div className="absolute inset-3 border border-white/10 rounded-lg" />

      {side === "front" ? (
        <>
          <div className="text-white/80 text-[10px] uppercase tracking-[3px] mb-1 relative z-10">
            {design.religion === "Muslim" ? "Bismillah" : design.religion === "Sikh" ? "Ik Onkar" : design.religion === "Christian" ? "With God&apos;s Blessings" : "Shubh Vivah"}
          </div>
          <div className="text-white text-xs font-heading mb-2 relative z-10 opacity-80">
            &#10058;
          </div>
          <div className="text-white font-heading text-base sm:text-lg font-bold relative z-10">
            {design.name}
          </div>
          <div className="w-12 h-px bg-white/40 my-2 relative z-10" />
          <div className="text-white/70 text-[10px] relative z-10">
            Marriage Invitation
          </div>
        </>
      ) : (
        <>
          <div className="text-white/60 text-[10px] uppercase tracking-[2px] mb-2 relative z-10">
            With Best Compliments
          </div>
          <div className="text-white/80 text-xs relative z-10 leading-relaxed">
            <p>Mr. & Mrs. Sharma</p>
            <p className="text-white/50 text-[10px] mt-1">request the pleasure of your company</p>
          </div>
          <div className="w-8 h-px bg-white/30 my-2 relative z-10" />
          <div className="text-white/50 text-[9px] relative z-10">{design.theme}</div>
        </>
      )}
    </div>
  );
}

export default function CardPreview({ design }: { design: CardDesign }) {
  const [showBack, setShowBack] = useState(false);

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
      {/* Card Image */}
      <div
        className="relative cursor-pointer"
        onMouseEnter={() => setShowBack(true)}
        onMouseLeave={() => setShowBack(false)}
      >
        <div className="p-3">
          <CardThumbnail design={design} side={showBack ? "back" : "front"} />
        </div>

        {/* Badges */}
        <div className="absolute top-5 left-5 flex flex-col gap-1.5">
          {design.isNew && (
            <span className="px-2 py-0.5 bg-saffron-400 text-white text-[10px] font-bold rounded-full uppercase">
              New
            </span>
          )}
          {design.isPopular && (
            <span className="px-2 py-0.5 bg-maroon-900 text-white text-[10px] font-bold rounded-full uppercase">
              Popular
            </span>
          )}
        </div>

        {design.freeDemoAvailable && (
          <div className="absolute top-5 right-5">
            <span className="flex items-center gap-1 px-2 py-0.5 bg-green-500 text-white text-[10px] font-bold rounded-full">
              <Gift className="w-3 h-3" /> Free Demo
            </span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-3 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Link
            href={`/product/${design.slug}`}
            className="flex items-center gap-2 px-4 py-2 bg-white text-maroon-900 rounded-full text-sm font-medium hover:bg-gold-400 transition-colors"
          >
            <Eye className="w-4 h-4" /> View Details
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < Math.floor(design.rating)
                  ? "text-gold-500 fill-gold-500"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-[10px] text-gray-500 ml-1">({design.reviewCount})</span>
        </div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-sm mb-0.5">
          {design.name}
        </h3>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-2">
          {design.theme} &middot; {design.cardType}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-maroon-900 dark:text-gold-400">
              &#8377;{design.basePrice}
            </span>
            <span className="text-[10px] text-gray-500 ml-1">per card</span>
          </div>
          <Link
            href={`/product/${design.slug}`}
            className="px-3 py-1.5 bg-maroon-900 dark:bg-gold-600 text-white text-xs font-medium rounded-full hover:bg-maroon-800 dark:hover:bg-gold-500 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
