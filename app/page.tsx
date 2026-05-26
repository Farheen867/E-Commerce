import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowcaseSection from "./components/ShowcaseSection";
import Features from "./components/Features";
import TechnologySection from "./components/TechnologySection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <ShowcaseSection />

      <Features />

      <TechnologySection />

      <Footer />
    </main>
  );
}