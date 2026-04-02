export function PhoneMockupHome() {
  return (
    <div className="relative w-[220px] h-[420px] mx-auto">
      {/* Phone shell */}
      <div className="absolute inset-0 rounded-[36px] bg-[#1a1814] shadow-2xl overflow-hidden border-[3px] border-[#2a2620]">
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-4 pb-2">
          <span className="text-white/60 text-[10px]">9:41</span>
          <div className="w-16 h-4 bg-[#1a1814] rounded-full border border-[#3a3530]" />
          <span className="text-white/60 text-[10px]">●●●</span>
        </div>

        {/* App content */}
        <div className="px-4 space-y-3">
          {/* Greeting */}
          <div>
            <p className="text-white/50 text-[10px]">Zdravo, Ana 👋</p>
            <p className="text-white text-[11px] font-medium">Dobar dan!</p>
          </div>

          {/* Balance card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#c9a97a]/30 to-[#a8825a]/20 border border-[#c9a97a]/20 p-3">
            <p className="text-white/50 text-[9px] uppercase tracking-wider">Raspoloživo</p>
            <p className="text-white text-xl font-light mt-0.5">142.500 <span className="text-sm">RSD</span></p>
            <div className="flex gap-2 mt-2">
              <div className="flex-1 bg-white/10 rounded-lg p-1.5">
                <p className="text-white/40 text-[8px]">Prihodi</p>
                <p className="text-[#8aab8c] text-[10px] font-medium">+85.000</p>
              </div>
              <div className="flex-1 bg-white/10 rounded-lg p-1.5">
                <p className="text-white/40 text-[8px]">Troškovi</p>
                <p className="text-[#e8a598] text-[10px] font-medium">-42.500</p>
              </div>
            </div>
          </div>

          {/* Upcoming pill */}
          <div className="rounded-xl bg-[#b8a9d4]/20 border border-[#b8a9d4]/30 p-2 flex items-center gap-2">
            <span className="text-[12px]">📅</span>
            <div>
              <p className="text-white/70 text-[9px]">Sutra dospeva</p>
              <p className="text-white text-[10px] font-medium">Netflix • 799 RSD</p>
            </div>
          </div>

          {/* Transactions */}
          <div>
            <p className="text-white/40 text-[9px] uppercase tracking-wider mb-1.5">Nedavno</p>
            <div className="space-y-1.5">
              {[
                { icon: "🛒", name: "Maxi", amount: "-3.240", color: "text-[#e8a598]" },
                { icon: "☕", name: "Kafić", amount: "-480", color: "text-[#e8a598]" },
                { icon: "💰", name: "Plata", amount: "+85.000", color: "text-[#8aab8c]" },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 rounded-xl px-2 py-1.5">
                  <span className="text-[11px]">{t.icon}</span>
                  <span className="flex-1 text-white/70 text-[10px]">{t.name}</span>
                  <span className={`text-[10px] font-medium ${t.color}`}>{t.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneMockupUpcoming() {
  return (
    <div className="relative w-[200px] h-[380px] mx-auto">
      <div className="absolute inset-0 rounded-[32px] bg-[#1a1814] shadow-2xl overflow-hidden border-[3px] border-[#2a2620]">
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-4 pb-2">
          <span className="text-white/60 text-[10px]">9:41</span>
          <div className="w-14 h-4 bg-[#1a1814] rounded-full border border-[#3a3530]" />
          <span className="text-white/60 text-[10px]">●●●</span>
        </div>

        <div className="px-4 space-y-2.5">
          <div>
            <p className="text-white text-[12px] font-medium">Šta dolazi sledeće</p>
            <p className="text-white/40 text-[9px]">Narednih 7 dana</p>
          </div>

          {/* Timeline */}
          <div className="space-y-2">
            {[
              { day: "Danas", items: [{ icon: "📱", name: "Spotify", amt: "399" }] },
              { day: "Sutra", items: [{ icon: "🎬", name: "Netflix", amt: "799" }] },
              { day: "Pet, 7. apr", items: [{ icon: "☁️", name: "iCloud", amt: "99" }, { icon: "🏋️", name: "Teretana", amt: "2.500" }] },
            ].map((group, i) => (
              <div key={i}>
                <p className="text-white/40 text-[8px] uppercase tracking-wider mb-1">{group.day}</p>
                <div className="space-y-1">
                  {group.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2 bg-white/8 rounded-xl px-2.5 py-2 border border-white/5">
                      <span className="text-[11px]">{item.icon}</span>
                      <span className="flex-1 text-white/80 text-[10px]">{item.name}</span>
                      <span className="text-[#e8d5b7] text-[10px] font-medium">{item.amt} RSD</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-2 rounded-xl bg-[#c9a97a]/15 border border-[#c9a97a]/20 p-2 flex justify-between items-center">
            <p className="text-white/60 text-[9px]">Ukupno ovaj mesec</p>
            <p className="text-[#c9a97a] text-[11px] font-medium">3.797 RSD</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneMockupGoals() {
  const goals = [
    { name: "Putovanje u Rim", emoji: "✈️", saved: 45, total: 120, color: "#93bfcf" },
    { name: "Novi telefon", emoji: "📱", saved: 28, total: 80, color: "#b8a9d4" },
    { name: "Fond za hitne slučajeve", emoji: "🛡️", saved: 60, total: 100, color: "#8aab8c" },
  ];

  return (
    <div className="relative w-[210px] h-[400px] mx-auto">
      <div className="absolute inset-0 rounded-[34px] bg-[#1a1814] shadow-2xl overflow-hidden border-[3px] border-[#2a2620]">
        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-4 pb-2">
          <span className="text-white/60 text-[10px]">9:41</span>
          <div className="w-14 h-4 bg-[#1a1814] rounded-full border border-[#3a3530]" />
          <span className="text-white/60 text-[10px]">●●●</span>
        </div>

        <div className="px-4 space-y-3">
          <div>
            <p className="text-white text-[12px] font-medium">Moji ciljevi</p>
            <p className="text-white/40 text-[9px]">Svaki mesec napraviš korak bliže</p>
          </div>

          <div className="space-y-2.5">
            {goals.map((goal, i) => {
              const pct = Math.round((goal.saved / goal.total) * 100);
              return (
                <div key={i} className="bg-white/5 rounded-2xl p-3 border border-white/8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[14px]">{goal.emoji}</span>
                    <div className="flex-1">
                      <p className="text-white/80 text-[10px] font-medium">{goal.name}</p>
                      <p className="text-white/40 text-[9px]">{goal.saved}.000 / {goal.total}.000 RSD</p>
                    </div>
                    <span className="text-[10px] font-medium" style={{ color: goal.color }}>{pct}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: goal.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
