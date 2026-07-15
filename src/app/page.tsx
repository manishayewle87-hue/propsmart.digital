"use client";

import Hero from "./components/Hero";
import MarqueeTicker from "./components/MarqueeTicker";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import StatsInfographic from "./components/StatsInfographic";
import SalesFunnel from "./components/SalesFunnel";
import Mandate from "./components/Mandate";
import ProjectShowcase from "./components/ProjectShowcase";
import ComparisonInfographic from "./components/ComparisonInfographic";
import Testimonials from "./components/Testimonials";
import Locations from "./components/Locations";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeTicker />
      <Services />
      <StatsInfographic />
      <SalesFunnel />
      <WhyUs />
      <Mandate />
      <ProjectShowcase />
      <ComparisonInfographic />
      <Testimonials />
      <Locations />
      <Contact />
    </>
  );
}
