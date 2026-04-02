export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#e8e0d8]/60">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c9a97a] to-[#a8825a] flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-semibold">B</span>
            </div>
            <div>
              <p className="text-[#3a3530] font-medium text-sm">BudgetBuddy</p>
              <p className="text-[#b4a89e] text-xs">© 2026. Sva prava zadržana.</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="mailto:zdravo@budgetbuddy.app"
              className="text-[#9a8e85] text-sm hover:text-[#c9a97a] transition-colors duration-200"
            >
              Kontakt
            </a>
            <a
              href="#"
              className="text-[#9a8e85] text-sm hover:text-[#c9a97a] transition-colors duration-200"
            >
              Privatnost
            </a>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-8 text-center">
          <p className="text-[#c4b8ae] text-xs font-light">
            Napravljeno sa ❤️ za sve koji žele manje stresa oko novca.
          </p>
        </div>
      </div>
    </footer>
  );
}
