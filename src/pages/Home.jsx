import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/home/Hero.jsx";
import FeatureCards from "../components/home/FeatureCards.jsx";
import SeminarySection from "../components/home/SeminarySection.jsx";
import EventsSection from "../components/home/EventsSection.jsx";
import JoinSection from "../components/home/JoinSection.jsx";
import StatsSection from "../components/home/StatsSection.jsx";
import AboutSection from "../components/home/AboutSection.jsx";
import FaqSection from "../components/home/FaqSection.jsx";
import TestimonialsSection from "../components/home/TestimonialsSection.jsx";
import ResourcesSection from "../components/home/ResourcesSection.jsx";
import NewsletterSection from "../components/home/NewsletterSection.jsx";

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
        <AboutSection />
        <FaqSection />
        <TestimonialsSection />
        <StatsSection />
        <ResourcesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
