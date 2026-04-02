export default function ProblemSection() {
  const problems = [
    {
      icon: "😶",
      text: "Zaboraviš na pretplatu koju plaćaš svaki mesec",
    },
    {
      icon: "🤷",
      text: "Ne znaš koliko zapravo imaš na raspolaganju",
    },
    {
      icon: "😬",
      text: "Te iznenadi neka uplata ili trošak koji si zaboravio",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-[#c9a97a] text-sm font-medium uppercase tracking-widest">
                Poznato?
              </p>
              <h2 className="text-3xl md:text-4xl font-light text-[#3a3530] leading-snug">
                Koliko puta ti se desilo da…
              </h2>
            </div>

            <div className="space-y-4">
              {problems.map((p, i) => (
                <div
                  key={i}
                  className="glass-card rounded-2xl px-5 py-4 flex items-start gap-4 hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <span className="text-xl mt-0.5">{p.icon}</span>
                  <p className="text-[#5a4e47] font-light leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="h-px bg-gradient-to-r from-[#c9a97a]/30 to-transparent mb-6" />
              <p className="text-[#3a3530] text-xl font-light">
                BudgetBuddy rešava{" "}
                <span className="gradient-text font-medium">upravo to.</span>
              </p>
            </div>
          </div>

          {/* Visual */}
          <div className="relative flex items-center justify-center">
            {/* Decorative circles */}
            <div className="absolute w-64 h-64 rounded-full border border-[#c9a97a]/15" />
            <div className="absolute w-48 h-48 rounded-full border border-[#c9a97a]/10" />

            {/* Center illustration */}
            <div className="relative glass-card rounded-3xl p-8 text-center space-y-4 max-w-xs">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c9a97a]/20 to-[#b8a9d4]/20 flex items-center justify-center mx-auto">
                <span className="text-3xl">🧘</span>
              </div>
              <div className="space-y-1">
                <p className="text-[#3a3530] font-medium">Mir finansija</p>
                <p className="text-[#9a8e85] text-sm font-light">
                  Sve pod kontrolom, bez toga da razmišljaš o tome svaki dan.
                </p>
              </div>

              {/* Mini stat */}
              <div className="flex gap-3 pt-2">
                <div className="flex-1 bg-[#8aab8c]/10 rounded-xl p-3 border border-[#8aab8c]/15">
                  <p className="text-[#8aab8c] text-xs font-medium">Znaš</p>
                  <p className="text-[#3a3530] text-sm font-medium mt-0.5">šta plaćaš</p>
                </div>
                <div className="flex-1 bg-[#93bfcf]/10 rounded-xl p-3 border border-[#93bfcf]/15">
                  <p className="text-[#93bfcf] text-xs font-medium">Vidiš</p>
                  <p className="text-[#3a3530] text-sm font-medium mt-0.5">šta sledi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
