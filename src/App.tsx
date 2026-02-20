import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Classes from './components/Classes';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#ccff00] selection:text-black">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Classes />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}
