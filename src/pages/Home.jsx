import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/home/Hero.jsx";
import FeatureCards from "../components/home/FeatureCards.jsx";
import SeminarySection from "../components/home/SeminarySection.jsx";
import EventsSection from "../components/home/EventsSection.jsx";
import JoinSection from "../components/home/JoinSection.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureCards />
        <SeminarySection />
        <EventsSection />
        <JoinSection />
      </main>
      <Footer />
    </>
  );
}
