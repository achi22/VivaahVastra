"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Check } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-20 lg:pt-24 bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-950 to-maroon-900 dark:from-gray-900 dark:to-gray-850 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
            Get in <span className="text-gold-400">Touch</span>
          </h1>
          <p className="text-gray-300 max-w-xl mx-auto">
            Have questions about our designs, pricing, or delivery? We&apos;re here to help you plan the perfect wedding invitations.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "+91 98765 43210", sub: "Mon-Sat, 10 AM - 7 PM" },
                  { icon: Mail, label: "hello@vivaahvastra.in", sub: "We reply within 24 hours" },
                  { icon: MapPin, label: "123, Wedding Lane, Chandni Chowk, New Delhi - 110006", sub: "" },
                  { icon: Clock, label: "Business Hours", sub: "Mon-Sat: 10 AM - 7 PM IST" },
                ].map((info, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-maroon-100 dark:bg-maroon-900/30 flex items-center justify-center shrink-0">
                      <info.icon className="w-4 h-4 text-maroon-900 dark:text-gold-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 dark:text-white">{info.label}</p>
                      {info.sub && <p className="text-xs text-gray-500">{info.sub}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919876543210?text=Hi!%20I%20need%20help%20with%20wedding%20cards."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-6 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/20 transition-colors"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-green-800 dark:text-green-400">Chat on WhatsApp</p>
                <p className="text-sm text-green-600 dark:text-green-500">Fastest way to reach us!</p>
              </div>
            </a>

            {/* FAQ Teaser */}
            <div className="p-6 bg-gold-50 dark:bg-gold-900/10 rounded-xl border border-gold-100 dark:border-gold-900/30">
              <h3 className="font-heading font-semibold text-gray-900 dark:text-white mb-3">Common Questions</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>&bull; How long does delivery take? <span className="text-gray-900 dark:text-white font-medium">7-10 business days</span></li>
                <li>&bull; Is the demo card really free? <span className="text-gray-900 dark:text-white font-medium">Yes, 100% free!</span></li>
                <li>&bull; Can I customize the design? <span className="text-gray-900 dark:text-white font-medium">Every card is fully customizable</span></li>
                <li>&bull; Do you deliver across India? <span className="text-gray-900 dark:text-white font-medium">Yes, pan-India delivery!</span></li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 lg:p-8 border border-gray-100 dark:border-gray-800">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h2>
                  <p className="text-gray-500 dark:text-gray-400">We&apos;ll get back to you within 24 hours. For faster response, WhatsApp us!</p>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Your Name</label>
                        <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Email</label>
                        <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Phone</label>
                        <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Subject</label>
                        <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600">
                          <option value="">Select subject</option>
                          <option>Design Inquiry</option>
                          <option>Pricing & Quantity</option>
                          <option>Order Status</option>
                          <option>Custom Design Request</option>
                          <option>Feedback</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Message</label>
                      <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirements..."
                        className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-maroon-300 dark:focus:ring-gold-600" />
                    </div>
                    <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-maroon-900 dark:bg-gold-600 text-white font-medium rounded-full hover:bg-maroon-800 dark:hover:bg-gold-500 transition-colors">
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
