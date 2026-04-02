import {
  PhoneMockupHome,
  PhoneMockupUpcoming,
  PhoneMockupGoals,
} from "./PhoneMockup";

export default function PreviewSection() {
  return (
    <section className="py-20 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <p className="text-[#c9a97a] text-sm font-medium uppercase tracking-widest">
            Preview
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-[#3a3530]">
            Lepo. Jednostavno.{" "}
            <span className="gradient-text font-medium">Tvoje.</span>
          </h2>
        </div>

        {/* Phones layout */}
        <div className="relative flex items-end justify-center gap-4 md:gap-6 min-h-[460px]">
          {/* Left phone - slightly lower, rotated */}
          <div
            className="relative hidden sm:block"
            style={{ transform: "rotate(-6deg) translateY(20px)" }}
          >
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
              <PhoneMockupUpcoming />
            </div>
            <div className="text-center mt-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <p className="text-[#9a8e85] text-xs">Nadolazeće uplate</p>
            </div>
          </div>

          {/* Center phone - prominent, straight */}
          <div className="relative z-10">
            <PhoneMockupHome />
            <div className="text-center mt-5">
              <p className="text-[#7a6e65] text-sm font-medium">Početna</p>
              <p className="text-[#9a8e85] text-xs mt-1">Sve na jednom pogledu</p>
            </div>
          </div>

          {/* Right phone - slightly lower, rotated other way */}
          <div
            className="relative hidden sm:block"
            style={{ transform: "rotate(6deg) translateY(20px)" }}
          >
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
              <PhoneMockupGoals />
            </div>
            <div className="text-center mt-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <p className="text-[#9a8e85] text-xs">Ciljevi</p>
            </div>
          </div>
        </div>

        {/* Labels beneath phones on mobile */}
        <div className="sm:hidden flex gap-3 justify-center mt-6 flex-wrap">
          {["Početna", "Nadolazeće uplate", "Ciljevi"].map((label, i) => (
            <span
              key={i}
              className="text-xs text-[#9a8e85] px-3 py-1 rounded-full bg-white/60 border border-[#e8e0d8]"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
