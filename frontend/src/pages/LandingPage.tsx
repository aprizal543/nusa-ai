import FeatureSection from '../components/landing/FeatureSection';
import Footer from '../components/landing/Footer';
import HeroSection from '../components/landing/HeroSection';
import Navbar from '../components/landing/Navbar';
import PolicyBackground from '../components/landing/PolicyBackground';
import TrustSection from '../components/landing/TrustSection';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#07101f] text-white">
      <PolicyBackground />

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <FeatureSection />
        <TrustSection />
        <Footer />
      </div>
    </main>
  );
}
