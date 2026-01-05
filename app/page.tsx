import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import HowItWorks from "./sections/HowItWorks";
import Features from "./sections/Features";
import Testimonials from "./sections/Testimonials";

export default function Home() {
  return (
    <div className="bg-[#FFF8F4]">
      <div className="z-20"><Navbar /></div>
      <Hero />
      <About />
      <HowItWorks />
      <Features />
      <Testimonials />
    </div>
  );
}
