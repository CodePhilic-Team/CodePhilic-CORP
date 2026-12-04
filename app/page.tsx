import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Overview } from "@/components/sections/overview";
import { Clients } from "@/components/sections/clients";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Team } from "@/components/sections/team";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { SpatialBackground } from "@/components/SpatialBackground";
import { BackToTop } from "@/components/BackToTop";
import { HashScrollHandler } from "@/components/HashScrollHandler";

export const revalidate = 604800;

export default function Home() {
  return (
    <>
      <SpatialBackground />
      <HashScrollHandler />
      <Navbar />
      <main
        id="top"
        className="relative flex min-h-screen flex-col selection:bg-[#3B82F6]/30"
      >
        <Hero />
        <Overview />
        <Clients />
        <Services />
        <Projects />
        <Team />
        <Contact />
        <Footer />
      </main>
      <BackToTop />
    </>
  );
}
