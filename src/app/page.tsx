import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Creation } from "@/components/sections/creation";
import { Maintenance } from "@/components/sections/maintenance";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Creation />
        <Maintenance />
      </main>
    </>
  );
}