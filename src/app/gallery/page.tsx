"use client";

import React, { useState, useMemo } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import CardPreview from "@/components/CardPreview";
import { cardDesigns } from "@/lib/data";
import {
  SortOption,
  Theme,
  Religion,
  CardType,
} from "@/lib/types";

const themes: Theme[] = [
  "Traditional Hindu", "Muslim", "Sikh", "Christian",
  "Modern Minimal", "Floral", "Royal", "Destination",
];
const religions: Religion[] = ["Hindu", "Muslim", "Sikh", "Christian", "Interfaith", "All"];
const cardTypes: CardType[] = ["Digital + Printed", "Only Printed", "Premium Handmade"];
const quantities = [100, 200, 500, 1000];

export default function GalleryPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([299, 1999]);
  const [selectedThemes, setSelectedThemes] = useState<Theme[]>([]);
  const [selectedReligions, setSelectedReligions] = useState<Religion[]>([]);
  const [selectedCardTypes, setSelectedCardTypes] = useState<CardType[]>([]);
  const [sort, setSort] = useState<SortOption>("popular");

  const toggleFilter = <T,>(arr: T[], item: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter((prev) => prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]);
  };

  const filtered = useMemo(() => {
    const result = cardDesigns.filter((d) => {
      if (d.basePrice < priceRange[0] || d.basePrice > priceRange[1]) return false;
      if (selectedThemes.length > 0 && !selectedThemes.includes(d.theme)) return false;
      if (selectedReligions.length > 0 && !selectedReligions.includes(d.religion)) return false;
      if (selectedCardTypes.length > 0 && !selectedCardTypes.includes(d.cardType)) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    return result;
  }, [priceRange, selectedThemes, selectedReligions, selectedCardTypes, sort]);

  const activeFilterCount =
    selectedThemes.length + selectedReligions.length + selectedCardTypes.length +
    (priceRange[0] !== 299 || priceRange[1] !== 1999 ? 1 : 0);

  const clearAll = () => {
    setPriceRange([299, 1999]);
    setSelectedThemes([]);
    setSelectedReligions([]);
    setSelectedCardTypes([]);
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Price */}
      <div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3 text-sm">
          Price Range
        </h3>
        <div className="space-y-2">
          <input
            type="range"
            min={299}
            max={1999}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-full accent-maroon-900 dark:accent-gold-500"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>&#8377;{priceRange[0]}</span>
            <span>&#8377;{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Card Type */}
      <div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3 text-sm">Card Type</h3>
        <div className="space-y-2">
          {cardTypes.map((ct) => (
            <label key={ct} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCardTypes.includes(ct)}
                onChange={() => toggleFilter(selectedCardTypes, ct, setSelectedCardTypes)}
                className="rounded border-gray-300 text-maroon-900 focus:ring-maroon-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-maroon-900 dark:group-hover:text-gold-400">
                {ct}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3 text-sm">Theme</h3>
        <div className="space-y-2">
          {themes.map((t) => (
            <label key={t} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedThemes.includes(t)}
                onChange={() => toggleFilter(selectedThemes, t, setSelectedThemes)}
                className="rounded border-gray-300 text-maroon-900 focus:ring-maroon-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-maroon-900 dark:group-hover:text-gold-400">
                {t}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Religion */}
      <div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3 text-sm">Religion / Culture</h3>
        <div className="space-y-2">
          {religions.map((r) => (
            <label key={r} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedReligions.includes(r)}
                onChange={() => toggleFilter(selectedReligions, r, setSelectedReligions)}
                className="rounded border-gray-300 text-maroon-900 focus:ring-maroon-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-maroon-900 dark:group-hover:text-gold-400">
                {r}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3 text-sm">Quantity</h3>
        <div className="flex flex-wrap gap-2">
          {quantities.map((q) => (
            <button
              key={q}
              className="px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-maroon-300 dark:hover:border-gold-600 hover:text-maroon-900 dark:hover:text-gold-400 transition-colors"
            >
              {q}{q === 1000 ? "+" : ""}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearAll}
          className="w-full py-2 text-sm text-maroon-900 dark:text-gold-400 border border-maroon-200 dark:border-gold-800 rounded-lg hover:bg-maroon-50 dark:hover:bg-gray-800 transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-3">
            Wedding Card <span className="text-gold-400">Design Gallery</span>
          </h1>
          <p className="text-gray-300 max-w-xl mx-auto">
            Explore {cardDesigns.length}+ beautiful marriage invitation designs for every Indian tradition.
            Each card is fully customizable and available with free demo delivery.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-maroon-900 text-white text-xs rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {filtered.length} designs found
            </span>
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28 bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </h2>
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Drawer */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setShowFilters(false)}>
              <div
                className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-gray-900 p-6 overflow-y-auto animate-fade-in"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-gray-900 dark:text-white">Filters</h2>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <FilterSidebar />
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                  No designs match your filters.
                </p>
                <button
                  onClick={clearAll}
                  className="px-6 py-2 bg-maroon-900 text-white rounded-full text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((design) => (
                  <CardPreview key={design.id} design={design} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
