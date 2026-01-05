import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";

export default function Home() {
  return (
    <div className="bg-[#FFF8F4]">
      <div className="z-20"><Navbar /></div>
      <Hero />
      <About />
    </div>
  );
}
