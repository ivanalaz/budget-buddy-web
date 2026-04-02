"use client";

import { useState } from "react";

export default function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="waitlist" className="py-28 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div
        className="blob w-80 h-80 top-0 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(circle, rgba(201,169,122,0.2) 0%, transparent 70%)" }}
      />

      <div className="max-w-2xl mx-auto relative">
        <div className="glass-card rounded-3xl p-10 md:p-14 text-center space-y-8">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c9a97a]/20 to-[#a8825a]/15 border border-[#c9a97a]/20 flex items-center justify-center mx-auto">
            <span className="text-2xl">💛</span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-light text-[#3a3530] leading-snug">
              Preuzmi kontrolu nad{" "}
              <span className="gradient-text font-medium">svojim novcem.</span>
              <br />
              <span className="text-[#6b5e52]">Bez komplikacija.</span>
            </h2>
            <p className="text-[#9a8e85] font-light">
              Pridruži se listi i budi prvi koji će isprobati BudgetBuddy.
            </p>
          </div>

          {/* Form or success */}
          {submitted ? (
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#8aab8c]/15 border border-[#8aab8c]/25 flex items-center justify-center mx-auto">
                <span className="text-2xl">✓</span>
              </div>
              <p className="text-[#3a3530] font-medium text-lg">Odlično! Prijavljen si.</p>
              <p className="text-[#9a8e85] text-sm font-light">
                Javiće se čim budemo spremni. Hvala na strpljenju 🙏
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="tvoj@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-5 py-3.5 rounded-2xl bg-white/70 border border-[#e8e0d8] text-[#3a3530] placeholder-[#c4b8ae] text-sm font-light transition-all duration-300 focus:border-[#c9a97a]/50"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#c9a97a] to-[#a8825a] text-white font-medium text-sm shadow-md shadow-[#c9a97a]/25 hover:shadow-lg hover:shadow-[#c9a97a]/35 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 whitespace-nowrap"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      Čekaj...
                    </span>
                  ) : (
                    "Prijavi se"
                  )}
                </button>
              </div>
              <p className="text-[#b4a89e] text-xs font-light">
                Nema spama. Samo obaveštenje kad smo spremni. Možeš se odjaviti u svakom trenutku.
              </p>
            </form>
          )}

          {/* Trust signals */}
          <div className="flex items-center justify-center gap-6 pt-2 flex-wrap">
            {[
              { icon: "🔒", text: "Sigurnost podataka" },
              { icon: "🎁", text: "Besplatno u početku" },
              { icon: "❌", text: "Bez kreditne kartice" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[#a89888] text-xs">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
