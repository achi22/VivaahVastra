"use client";

import React from "react";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingCart, ArrowRight, Gift } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { calculatePrice } from "@/lib/data";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  const shipping = totalPrice >= 1500 ? 0 : 149;
  const grandTotal = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center px-4">
          <ShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-2">Your Cart is Empty</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Start by browsing our beautiful wedding card designs.</p>
          <Link href="/gallery" className="inline-flex items-center gap-2 px-6 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full">
            Browse Designs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-8">
          Shopping Cart ({items.length} {items.length === 1 ? "item" : "items"})
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const pricing = calculatePrice(item.design.basePrice, item.quantity);
              return (
                <div key={item.design.id} className="bg-white dark:bg-gray-900 rounded-xl p-4 sm:p-6 border border-gray-100 dark:border-gray-800 flex gap-4">
                  {/* Card Thumbnail */}
                  <div
                    className="w-20 h-28 sm:w-24 sm:h-32 rounded-lg shrink-0 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${item.design.colors[0]} 0%, ${item.design.colors[1]} 100%)` }}
                  >
                    <span className="text-white font-heading text-[10px] font-bold text-center px-1">{item.design.name}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-heading font-semibold text-gray-900 dark:text-white">{item.design.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.design.theme} &middot; {item.design.cardType}</p>
                        {item.customization.groomName && (
                          <p className="text-xs text-maroon-900 dark:text-gold-400 mt-1">
                            {item.customization.groomName} & {item.customization.brideName}
                          </p>
                        )}
                      </div>
                      <button onClick={() => removeFromCart(item.design.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.design.id, Math.max(50, item.quantity - 50))}
                          className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-16 text-center text-sm font-medium text-gray-900 dark:text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.design.id, item.quantity + 50)}
                          className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <span className="text-xs text-gray-500 ml-1">cards</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">&#8377;{pricing.total.toLocaleString("en-IN")}</p>
                        <p className="text-[10px] text-gray-500">&#8377;{pricing.perCard}/card</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 sticky top-28">
              <h2 className="font-heading font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900 dark:text-white font-medium">&#8377;{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : "text-gray-900 dark:text-white"}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-green-600 dark:text-green-400">
                    Add &#8377;{(1500 - totalPrice).toLocaleString("en-IN")} more for free shipping!
                  </p>
                )}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900 dark:text-white">Total</span>
                  <span className="font-bold text-xl text-maroon-900 dark:text-gold-400">&#8377;{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-maroon-900 to-maroon-800 dark:from-gold-600 dark:to-gold-700 text-white font-bold rounded-full hover:from-maroon-800 hover:to-maroon-700 transition-all shadow-lg"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/10 rounded-lg flex items-start gap-2">
                <Gift className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                <p className="text-xs text-green-700 dark:text-green-400">
                  Already got a free demo? Mention your demo tracking ID at checkout for priority processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
