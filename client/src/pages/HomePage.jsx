import HeroSection from "../components/HeroSection.jsx";
import TrustStrip from "../components/TrustStrip.jsx";
import GearBrowser from "../components/GearBrowser.jsx";
import AboutSection from "../components/AboutSection.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import CallToAction from "../components/CallToAction.jsx";
import { useTitle } from "../hooks/useTitle.js";

export default function HomePage() {
  useTitle();
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <GearBrowser />
      <AboutSection />
      <HowItWorks />
      <CallToAction />
    </>
  );
}
