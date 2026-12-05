import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/pages/Hero.jsx";
import FeatureCards from "./components/pages/FeatureCards.jsx";
import SeminarySection from "./components/pages/SeminarySection.jsx";
import EventsSection from "./components/pages/EventsSection.jsx";
import JoinSection from "./components/pages/JoinSection.jsx";
import StatsSection from "./components/pages/StatsSection.jsx";
import AboutSection from "./components/pages/AboutSection.jsx";
import FaqSection from "./components/pages/FaqSection.jsx";
import TestimonialsSection from "./components/pages/TestimonialsSection.jsx";
import ResourcesSection from "./components/pages/ResourcesSection.jsx";
import NewsletterSection from "./components/pages/NewsletterSection.jsx";
import { Route, Routes } from "react-router";
import LoginPage from "./components/Auth/LoginPage.jsx";
import RegisterPage from "./components/Auth/RegisterPage.jsx";

function LandingPage() {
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}
