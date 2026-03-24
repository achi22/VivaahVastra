"use client";

import React, { useState } from "react";
import {
  Search,
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
} from "lucide-react";

export default function TrackOrderPage() {
  const [trackingId, setTrackingId] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) setSearched(true);
  };

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
            Track Your <span className="text-gold-400">Order</span>
          </h1>
          <p className="text-gray-300">Enter your order or demo tracking ID to see the latest status.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-3 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Enter tracking ID (e.g. VV-DEMO-ABC123)"
              value={trackingId}
              onChange={(e) => { setTrackingId(e.target.value); setSearched(false); }}
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600"
            />
          </div>
          <button type="submit" className="px-6 py-3.5 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-xl hover:bg-maroon-800 dark:hover:bg-gold-500 transition-colors">
            Track
          </button>
        </form>

        {/* Result */}
        {searched && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 lg:p-8 border border-gray-100 dark:border-gray-800 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-gray-500">Tracking ID</p>
                <p className="font-mono font-bold text-maroon-900 dark:text-gold-400">{trackingId.toUpperCase()}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-full">
                In Transit
              </span>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {[
                { icon: CheckCircle, status: "Order Confirmed", date: "March 20, 2026 — 10:30 AM", desc: "Your order has been confirmed and is being prepared.", done: true },
                { icon: Package, status: "Printing & Quality Check", date: "March 21, 2026 — 2:15 PM", desc: "Your cards are being printed with premium quality materials.", done: true },
                { icon: Truck, status: "Shipped", date: "March 22, 2026 — 11:00 AM", desc: "Your package has been handed over to the courier partner.", done: true },
                { icon: MapPin, status: "In Transit", date: "March 24, 2026", desc: "Your package is on its way to your city.", done: false, current: true },
                { icon: CheckCircle, status: "Delivered", date: "Expected: March 26-28, 2026", desc: "Estimated delivery at your doorstep.", done: false },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.done ? "bg-green-100 dark:bg-green-900/30" : step.current ? "bg-blue-100 dark:bg-blue-900/30 ring-2 ring-blue-400 ring-offset-2 dark:ring-offset-gray-900" : "bg-gray-100 dark:bg-gray-800"
                    }`}>
                      <step.icon className={`w-4 h-4 ${step.done ? "text-green-600" : step.current ? "text-blue-600" : "text-gray-400"}`} />
                    </div>
                    {i < 4 && <div className={`w-0.5 flex-1 mt-1 ${step.done ? "bg-green-200 dark:bg-green-900" : "bg-gray-200 dark:bg-gray-800"}`} />}
                  </div>
                  <div className="pb-6">
                    <p className={`font-medium text-sm ${step.done || step.current ? "text-gray-900 dark:text-white" : "text-gray-400"}`}>{step.status}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{step.date}</p>
                    <p className="text-xs text-gray-400 mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm text-gray-500 dark:text-gray-400 flex items-start gap-2">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <p>Need help? WhatsApp us at +91 98765 43210 or email hello@vivaahvastra.in with your tracking ID.</p>
            </div>
          </div>
        )}

        {!searched && (
          <div className="text-center py-12 text-gray-400">
            <Truck className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Enter your tracking ID above to see order status</p>
          </div>
        )}
      </div>
    </div>
  );
}
