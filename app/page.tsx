import dynamic from "next/dynamic";

import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import NCCJourney from "@/components/NCCJourney";
import BeretScene from "@/components/beret/BeretScene";

const Experience = dynamic(() => import("@/components/Experience"));
const Leadership = dynamic(() => import("@/components/Leadership"));
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Navbar />
      <BeretScene />
      <main id="main-content" className="overflow-hidden">
        <Hero />
        <About />
        <NCCJourney />
        <Experience />
        <Leadership />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
