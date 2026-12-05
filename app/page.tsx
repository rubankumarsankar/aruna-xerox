import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import TypeOnScroll from "@/components/TypeOnScroll";
import {
  EditorialBand, FinalCta, Machines, Marquee, Paths, Printing,
  Reviews, Stats, StepsFaq, Story, Visit, WhyUs,
} from "@/components/Sections";

export default function Home() {
  return (
    <div style={{ width: "100%", minWidth: 0, overflowX: "clip" }}>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Paths />
        <Printing />
        <WhyUs />
        <EditorialBand />
        <Machines />
        <Story />
        <Reviews />
        <StepsFaq />
        <FinalCta />
        <Visit />
      </main>
      <Footer />
      <TypeOnScroll />
      <SmoothScroll />
    </div>
  );
}
