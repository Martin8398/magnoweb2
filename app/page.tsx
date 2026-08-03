import Navbar from "@/components/Navbar";
import About from "@/sections/About";
import ComoTrabajamos from "@/sections/ComoTrabajamos";
import Hero from "@/sections/Hero";
import Marcas from "@/sections/Marcas";
import Mission from "@/sections/Mision";
import Servicios from "@/sections/Servicios";
import Vision from "@/sections/Vision";
import WhyUs from "@/sections/WhyUs";
import Contact from "@/sections/Contact";
import Footer from "@/components/Footer";


import { getMarcas } from "../lib/getMarcas";
import { getImages } from "../lib/getImages";

export default function Home() {

  const marcas = getMarcas();
  // const images = getImages("galeria");

  return (
    <>
    <main>
      <Navbar />
      <Hero/>
      <About/>
      <Mission/>
      <Vision/>
      <Servicios/>
      <ComoTrabajamos/>
      <WhyUs/>
      <Marcas marcas={marcas}/>
      {/* <GallerySectionHome images={images} /> */}
      <Contact/>
      <Footer />
    </main>
    </>
  );
}