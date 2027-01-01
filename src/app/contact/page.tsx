"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
          Atelier Concierge
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#3D2B1F]">
          Contact Us
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#6B5344]">
          Questions about sizing, bridal customization, or your demo order? We
          are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
            Flagship Boutique
          </h2>
          <div className="space-y-4 text-xs sm:text-sm text-[#4A351D]">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#B8862F] shrink-0 mt-0.5" />
              <p>
                LARZ Fashion World Atelier, Road No. 12, Banjara Hills,
                Hyderabad, Telangana 500034
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#B8862F] shrink-0" />
              <p>+91 40 2335 8899 (Demo Concierge)</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#B8862F] shrink-0" />
              <p>care@larzfashion.demo</p>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#B8862F] shrink-0" />
              <p>Monday – Sunday: 10:30 AM – 8:30 PM IST</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 sm:p-8">
          {sent ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-700 mb-3" />
              <h3 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
                Message Received
              </h3>
              <p className="mt-2 text-xs text-[#6B5344]">
                Thank you for reaching out to LARZ Fashion World (Demo). Our
                stylists will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 text-xs font-semibold text-[#8F651D] underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
                Send a Note
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Your Name *
                </label>
                <input
                  required
                  type="text"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="gold-gradient-btn w-full rounded-sm py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
