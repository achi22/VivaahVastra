"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Gift,
  Check,
  Truck,
  Package,
  MapPin,
  Heart,
} from "lucide-react";
import { cardDesigns, indianStates } from "@/lib/data";

const steps = ["Choose Design", "Wedding Details", "Shipping Address", "Confirmation"];

export default function DemoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <DemoPageContent />
    </Suspense>
  );
}

function DemoPageContent() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("design") || "";

  const [step, setStep] = useState(preselected ? 1 : 0);
  const [selectedDesign, setSelectedDesign] = useState(preselected);
  const [details, setDetails] = useState({
    groomName: "",
    brideName: "",
    weddingDate: "",
    venue: "",
    groomParents: "",
    brideParents: "",
  });
  const [shipping, setShipping] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const canProceed = () => {
    if (step === 0) return !!selectedDesign;
    if (step === 1) return !!(details.groomName && details.brideName && details.weddingDate);
    if (step === 2) return !!(shipping.fullName && shipping.phone && shipping.address && shipping.city && shipping.state && shipping.pincode);
    return true;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setStep(3);
  };

  const selectedCard = cardDesigns.find((d) => d.slug === selectedDesign);

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-10 lg:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 border border-gold-500/20 rounded-full text-gold-400 text-sm mb-4">
            <Gift className="w-4 h-4" /> Absolutely Free — Zero Cost
          </div>
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-3">
            Get Your <span className="text-gold-400">Free Demo Card</span>
          </h1>
          <p className="text-gray-300">
            See and feel the quality before you order. We&apos;ll ship a beautifully printed sample card to your home — completely free!
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    i < step || submitted
                      ? "bg-green-500 text-white"
                      : i === step
                      ? "bg-maroon-900 dark:bg-gold-600 text-white"
                      : "bg-gray-200 dark:bg-gray-800 text-gray-500"
                  }`}
                >
                  {i < step || submitted ? <Check className="w-5 h-5" /> : i + 1}
                </div>
                <span className="text-[10px] sm:text-xs mt-1 text-gray-500 dark:text-gray-400 text-center hidden sm:block">
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-green-500" : "bg-gray-200 dark:bg-gray-800"}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 p-6 lg:p-8">
          {/* Step 0: Choose Design */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">
                Choose a Design for Your Demo Card
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {cardDesigns.map((d) => (
                  <button
                    key={d.slug}
                    onClick={() => setSelectedDesign(d.slug)}
                    className={`p-2 rounded-xl border-2 transition-all ${
                      selectedDesign === d.slug
                        ? "border-maroon-900 dark:border-gold-500 ring-2 ring-maroon-200 dark:ring-gold-800"
                        : "border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600"
                    }`}
                  >
                    <div
                      className="w-full aspect-[3/4] rounded-lg flex items-center justify-center p-2"
                      style={{ background: `linear-gradient(135deg, ${d.colors[0]} 0%, ${d.colors[1]} 100%)` }}
                    >
                      <span className="text-white font-heading text-[10px] sm:text-xs font-bold text-center">
                        {d.name}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 text-center truncate">{d.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Wedding Details */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Wedding Details</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                These details will be printed on your demo card so you can see exactly how it looks.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "groomName", label: "Groom's Name *", placeholder: "e.g. Rahul Sharma" },
                  { key: "brideName", label: "Bride's Name *", placeholder: "e.g. Priya Verma" },
                  { key: "weddingDate", label: "Wedding Date *", placeholder: "e.g. 15th December 2026" },
                  { key: "venue", label: "Venue", placeholder: "e.g. Grand Palace, Jaipur" },
                  { key: "groomParents", label: "Groom's Parents", placeholder: "e.g. Mr. & Mrs. Rajesh Sharma" },
                  { key: "brideParents", label: "Bride's Parents", placeholder: "e.g. Mr. & Mrs. Sunil Verma" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">{field.label}</label>
                    <input
                      type="text"
                      placeholder={field.placeholder}
                      value={details[field.key as keyof typeof details]}
                      onChange={(e) => setDetails({ ...details, [field.key]: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Shipping Address</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Where should we deliver your free demo card?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Full Name *</label>
                  <input type="text" placeholder="Your full name" value={shipping.fullName} onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Phone Number *</label>
                  <input type="tel" placeholder="+91 98765 43210" value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Email</label>
                  <input type="email" placeholder="your@email.com" value={shipping.email} onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Address *</label>
                  <textarea placeholder="House no., Street, Landmark..." value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} rows={2}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">City *</label>
                  <input type="text" placeholder="e.g. Jaipur" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">State *</label>
                  <select value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600">
                    <option value="">Select State</option>
                    {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Pincode *</label>
                  <input type="text" placeholder="e.g. 302001" value={shipping.pincode} onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && submitted && (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-3">
                Demo Card Request Submitted!
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Your free demo card for <strong className="text-maroon-900 dark:text-gold-400">{selectedCard?.name}</strong> will be shipped to your address in 3-5 business days.
              </p>

              <div className="inline-flex flex-col gap-3 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl text-left text-sm mb-8">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-maroon-900 dark:text-gold-400" />
                  <span className="text-gray-700 dark:text-gray-300">Design: {selectedCard?.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-maroon-900 dark:text-gold-400" />
                  <span className="text-gray-700 dark:text-gray-300">{details.groomName} & {details.brideName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-maroon-900 dark:text-gold-400" />
                  <span className="text-gray-700 dark:text-gray-300">{shipping.city}, {shipping.state} — {shipping.pincode}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-maroon-900 dark:text-gold-400" />
                  <span className="text-gray-700 dark:text-gray-300">Estimated delivery: 3-5 business days</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-6">
                Tracking ID: <span className="font-mono font-bold">VV-DEMO-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/gallery" className="px-6 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full">
                  Browse More Designs
                </Link>
                <Link href="/track-order" className="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-full">
                  Track Your Order
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        {!submitted && (
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-6 py-3 text-gray-700 dark:text-gray-300 font-medium disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {step < 2 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-6 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : step === 2 ? (
              <button
                onClick={handleSubmit}
                disabled={!canProceed()}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
              >
                <Gift className="w-5 h-5" /> Submit — Get Free Demo (₹0)
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
