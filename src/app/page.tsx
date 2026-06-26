// app/page.tsx

import Hero from "@/components/sections/Hero";
import Results from "@/components/sections/Results";
import Problems from "@/components/sections/Problems";
import About from "@/components/sections/About";
import Team from "@/components/sections/Team";
import Services from "@/components/sections/Services";
import Rentability from "@/components/sections/Rentability";
import Methodology from "@/components/sections/Methodology";
import Alliance from "@/components/sections/Alliance";
import SergioNacach from "@/components/sections/SergioNacach";
import Companies from "@/components/sections/Companies";
import Presence from "@/components/sections/Presence";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Results />
      <Problems />
      <About />
      <Team />
      <Services />
      <Rentability />
      <Methodology />
      <Alliance />
      <SergioNacach />
      <Companies />
      <Presence />
      <Footer />
    </>
  );
}