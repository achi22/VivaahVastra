"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  Smartphone,
  Wallet,
  Banknote,
  Shield,
  Check,
  Package,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { indianStates } from "@/lib/data";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [shipping, setShipping] = useState({
    fullName: "", phone: "", email: "", address: "", city: "", state: "", pincode: "",
  });
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [demoId, setDemoId] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingCost = totalPrice >= 1500 ? 0 : shippingMethod === "express" ? 249 : 149;
  const grandTotal = totalPrice + shippingCost;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center px-4 max-w-lg">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-3">Order Placed Successfully!</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            Thank you for choosing VivaahVastra for your special occasion.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Order ID: <span className="font-mono font-bold text-maroon-900 dark:text-gold-400">VV-{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
          </p>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm text-left space-y-2 mb-8">
            <div className="flex items-center gap-2"><Package className="w-4 h-4 text-gold-600" /> <span className="text-gray-700 dark:text-gray-300">Your cards will be crafted with love and delivered within 7-10 business days.</span></div>
            <div className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-gold-600" /> <span className="text-gray-700 dark:text-gray-300">You&apos;ll receive tracking updates via SMS and email.</span></div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="px-6 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full">Back to Home</Link>
            <Link href="/track-order" className="px-6 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-full">Track Order</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center">
          <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4">Your cart is empty</h1>
          <Link href="/gallery" className="text-maroon-900 dark:text-gold-400 underline">Browse Designs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-maroon-900 dark:hover:text-gold-400 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Full Name</label>
                  <input type="text" value={shipping.fullName} onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Phone</label>
                  <input type="tel" value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Email</label>
                  <input type="email" value={shipping.email} onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Address</label>
                  <textarea value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} rows={2}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">City</label>
                  <input type="text" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">State</label>
                  <select value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600">
                    <option value="">Select State</option>
                    {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Pincode</label>
                  <input type="text" value={shipping.pincode} onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4">Shipping Method</h2>
              <div className="space-y-3">
                {[
                  { id: "standard" as const, label: "Standard Delivery", desc: "7-10 business days", price: totalPrice >= 1500 ? "FREE" : "₹149" },
                  { id: "express" as const, label: "Express Delivery", desc: "3-5 business days", price: totalPrice >= 1500 ? "FREE" : "₹249" },
                ].map((m) => (
                  <label key={m.id} className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${shippingMethod === m.id ? "border-maroon-900 dark:border-gold-500 bg-maroon-50/50 dark:bg-gold-900/10" : "border-gray-100 dark:border-gray-800"}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} className="text-maroon-900" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white text-sm">{m.label}</p>
                        <p className="text-xs text-gray-500">{m.desc}</p>
                      </div>
                    </div>
                    <span className={`font-bold text-sm ${m.price === "FREE" ? "text-green-600" : "text-gray-900 dark:text-white"}`}>{m.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4">Payment Method</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: "upi", label: "UPI", icon: Smartphone },
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "wallet", label: "Wallet", icon: Wallet },
                  { id: "cod", label: "COD", icon: Banknote },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPaymentMethod(p.id)}
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-colors ${
                      paymentMethod === p.id
                        ? "border-maroon-900 dark:border-gold-500 bg-maroon-50/50 dark:bg-gold-900/10"
                        : "border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600"
                    }`}
                  >
                    <p.icon className={`w-6 h-6 ${paymentMethod === p.id ? "text-maroon-900 dark:text-gold-400" : "text-gray-400"}`} />
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{p.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
                <Shield className="w-3 h-3" /> All payments are secure and encrypted (Razorpay)
              </p>
            </div>

            {/* Demo ID */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-2">Already requested a demo?</h2>
              <p className="text-sm text-gray-500 mb-3">Enter your demo tracking ID for priority processing.</p>
              <input type="text" placeholder="e.g. VV-DEMO-ABC123" value={demoId} onChange={(e) => setDemoId(e.target.value)}
                className="w-full max-w-xs px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 sticky top-28">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm mb-4">
                {items.map((item) => (
                  <div key={item.design.id} className="flex justify-between">
                    <span className="text-gray-500 truncate mr-2">{item.design.name} x{item.quantity}</span>
                    <span className="text-gray-900 dark:text-white shrink-0">&#8377;{(item.design.basePrice * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-2 flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900 dark:text-white">&#8377;{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shippingCost === 0 ? "text-green-600" : "text-gray-900 dark:text-white"}>
                    {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900 dark:text-white">Total</span>
                  <span className="font-bold text-xl text-maroon-900 dark:text-gold-400">&#8377;{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full py-4 bg-gradient-to-r from-maroon-900 to-maroon-800 dark:from-gold-600 dark:to-gold-700 text-white font-bold rounded-full hover:from-maroon-800 hover:to-maroon-700 transition-all shadow-lg text-lg"
              >
                Place Order — &#8377;{grandTotal.toLocaleString("en-IN")}
              </button>
              <p className="text-[10px] text-gray-500 text-center mt-3">
                By placing this order, you agree to our Terms of Service and Refund Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
