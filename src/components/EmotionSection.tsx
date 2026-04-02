export default function EmotionSection() {
  return (
    <section className="py-28 px-6 relative overflow-hidden">
      {/* Subtle blobs */}
      <div
        className="blob w-72 h-72 top-0 right-0"
        style={{ background: "radial-gradient(circle, rgba(184,169,212,0.2) 0%, transparent 70%)" }}
      />
      <div
        className="blob w-60 h-60 bottom-0 left-0"
        style={{ background: "radial-gradient(circle, rgba(138,171,140,0.2) 0%, transparent 70%)" }}
      />

      <div className="max-w-3xl mx-auto relative">
        <div className="text-center space-y-10">
          {/* Main emotional statement */}
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#3a3530] leading-[1.15] tracking-tight">
              Manje{" "}
              <span className="gradient-text font-medium">stresa.</span>
              <br />
              Više{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #8aab8c 0%, #93bfcf 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
                className="font-medium"
              >
                jasnoće.
              </span>
            </h2>
          </div>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { icon: "📍", text: "Znaš gde si sada" },
              { icon: "🔮", text: "Znaš šta dolazi" },
              { icon: "✅", text: "Znaš šta možeš sebi da priuštiš" },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-4 text-center space-y-2 hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="text-2xl block">{item.icon}</span>
                <p className="text-[#5a4e47] text-xs font-light leading-snug">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="pt-4">
            <div className="inline-block glass-card rounded-2xl px-8 py-5 max-w-md">
              <p className="text-[#6b5e52] text-lg font-light leading-relaxed italic">
                "Finansije ne treba da te iscrpljuju. Treba da ti daju slobodu."
              </p>
              <p className="text-[#c9a97a] text-sm mt-3">— BudgetBuddy filozofija</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
