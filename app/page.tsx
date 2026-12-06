import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GateDesigner from "@/components/GateDesigner";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import MobileBar from "@/components/MobileBar";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <GateDesigner />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
