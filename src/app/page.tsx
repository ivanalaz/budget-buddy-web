import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import FeaturesSection from "@/components/FeaturesSection";
import EmotionSection from "@/components/EmotionSection";
import PreviewSection from "@/components/PreviewSection";
import WaitlistSection from "@/components/WaitlistSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <EmotionSection />
      <PreviewSection />
      <WaitlistSection />
      <Footer />
    </main>
  );
}
