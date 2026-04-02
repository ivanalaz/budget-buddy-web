import { PhoneMockupHome } from "./PhoneMockup";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background blobs */}
      <div
        className="blob w-96 h-96 top-10 -left-24"
        style={{ background: "radial-gradient(circle, rgba(201,169,122,0.3) 0%, transparent 70%)" }}
      />
      <div
        className="blob w-80 h-80 bottom-20 -right-16"
        style={{ background: "radial-gradient(circle, rgba(184,169,212,0.25) 0%, transparent 70%)" }}
      />
      <div
        className="blob w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ background: "radial-gradient(circle, rgba(147,191,207,0.2) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-5xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text column */}
          <div className="text-center lg:text-left space-y-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c9a97a]/12 border border-[#c9a97a]/20 text-[#a8825a] text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8aab8c] animate-pulse" />
              Rani pristup — besplatno
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-light text-[#3a3530] leading-[1.2] tracking-tight">
              Konačno znaš{" "}
              <span className="gradient-text font-medium">gde ti ide novac.</span>
              <br />
              <span className="text-[#6b5e52]">I šta dolazi sledeće.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[#7a6e65] text-lg font-light leading-relaxed max-w-md mx-auto lg:mx-0">
              BudgetBuddy ti pomaže da pratiš troškove, vidiš sve pretplate i obaveze na jednom mestu,
              i planiraš unapred — bez stresa i komplikacija.
            </p>

            {/* CTA group */}
            <div className="space-y-3">
              <a
                href="#waitlist"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#c9a97a] to-[#a8825a] text-white font-medium text-base shadow-lg shadow-[#c9a97a]/25 hover:shadow-xl hover:shadow-[#c9a97a]/35 hover:-translate-y-0.5 transition-all duration-300"
              >
                Prijavi se za rani pristup
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
              <p className="text-[#a89888] text-sm">
                Besplatno u početnoj fazi. Bez kreditne kartice.
              </p>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {["#c9a97a", "#8aab8c", "#b8a9d4", "#93bfcf"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#faf9f6] flex items-center justify-center text-white text-xs font-medium"
                    style={{ backgroundColor: color }}
                  >
                    {["A", "M", "J", "S"][i]}
                  </div>
                ))}
              </div>
              <p className="text-[#a89888] text-sm">
                <span className="text-[#6b5e52] font-medium">240+</span> korisnika već čeka
              </p>
            </div>
          </div>

          {/* Phone mockup column */}
          <div className="flex justify-center lg:justify-end">
            <div className="phone-glow relative">
              <PhoneMockupHome />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
