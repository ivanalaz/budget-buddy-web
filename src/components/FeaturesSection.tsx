const features = [
  {
    icon: "📋",
    color: "#c9a97a",
    bg: "rgba(201,169,122,0.08)",
    border: "rgba(201,169,122,0.18)",
    title: "Sve pretplate na jednom mestu",
    description:
      "Nikad više nećeš zaboraviti šta plaćaš i kada dospeva. Sve na jednom mestu, uvek ažurno.",
    tag: "Pretplate",
  },
  {
    icon: "📅",
    color: "#93bfcf",
    bg: "rgba(147,191,207,0.08)",
    border: "rgba(147,191,207,0.18)",
    title: "Šta dolazi sledeće",
    description:
      "Vidi unapred sve obaveze — danas, sutra, ove nedelje. Reaguj na vreme, bez iznenađenja.",
    tag: "Planiranje",
  },
  {
    icon: "✨",
    color: "#b8a9d4",
    bg: "rgba(184,169,212,0.08)",
    border: "rgba(184,169,212,0.18)",
    title: "Bez nepotrebnog klikanja",
    description:
      "Ne moraš da potvrđuješ svaku transakciju. Aplikacija radi za tebe — ti reaguješ samo kada treba.",
    tag: "Automatizacija",
  },
  {
    icon: "🎯",
    color: "#8aab8c",
    bg: "rgba(138,171,140,0.08)",
    border: "rgba(138,171,140,0.18)",
    title: "Planiraj svoje ciljeve",
    description:
      "Putovanje, telefon, fond za hitne slučajeve — jasno vidi koliko treba da odvojiš svakog meseca.",
    tag: "Ciljevi",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center space-y-3 mb-14">
          <p className="text-[#c9a97a] text-sm font-medium uppercase tracking-widest">
            Kako funkcioniše
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-[#3a3530]">
            Sve što ti treba,{" "}
            <span className="gradient-text font-medium">ništa što ne treba</span>
          </h2>
          <p className="text-[#9a8e85] font-light max-w-md mx-auto">
            Dizajnirano da bude što manje naporeno — ali da uvek znaš gde stoji.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass-card rounded-3xl p-7 space-y-4 hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Icon + tag row */}
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: f.bg, border: `1px solid ${f.border}` }}
                >
                  {f.icon}
                </div>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: f.bg, color: f.color, border: `1px solid ${f.border}` }}
                >
                  {f.tag}
                </span>
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-[#3a3530] font-medium text-lg leading-snug">{f.title}</h3>
                <p className="text-[#9a8e85] font-light leading-relaxed text-sm">{f.description}</p>
              </div>

              {/* Accent line */}
              <div
                className="h-0.5 w-12 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: f.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
