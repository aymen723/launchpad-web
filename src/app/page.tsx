import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Capabilities from "@/components/landing/Capabilities";
import WorkShowcase from "@/components/landing/WorkShowcase";
import Process from "@/components/landing/Process";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <WorkShowcase />
        <Process />
      </main>
      <Footer />
    </div>
  );
}
