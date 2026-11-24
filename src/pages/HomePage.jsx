import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import HeroSection from "../components/HeroSection.jsx";
import TrustStrip from "../components/TrustStrip.jsx";
import GearBrowser from "../components/GearBrowser.jsx";
import AboutSection from "../components/AboutSection.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import CallToAction from "../components/CallToAction.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { gear } from "../data/gear.js";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All gear");
  const filteredGear = useMemo(
    () =>
      gear.filter(
        (item) =>
          (category === "All gear" || item.category === category) &&
          item.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );

  return (
    <div className="min-h-screen w-full bg-[#f7f7f2] font-[DM_Sans,sans-serif] text-[#17211a] antialiased">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <TrustStrip />
        <GearBrowser
          items={filteredGear}
          category={category}
          setCategory={setCategory}
          query={query}
          setQuery={setQuery}
        />
        <AboutSection />
        <HowItWorks />
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}
