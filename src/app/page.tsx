import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Creation } from "@/components/sections/creation";
import { Maintenance } from "@/components/sections/maintenance";
import { Assistance } from "@/components/sections/assistance";
import { Technologies } from "@/components/sections/technologies";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Creation />
        <Maintenance />
        <Assistance />
        <Technologies />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}