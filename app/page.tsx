import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Manifesto from "./components/Manifesto";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#050505]">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Manifesto />
      <Contact />
      <Footer />
    </main>
  );
}
