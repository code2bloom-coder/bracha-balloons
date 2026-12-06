import About from "@/components/About";
import Contact from "@/components/Contact";
import FloatingBalloons from "@/components/FloatingBalloons";
import Footer from "@/components/Footer";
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
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingBalloons />
      <MobileBar />
    </>
  );
}
