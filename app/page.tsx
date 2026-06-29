import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Generator from "@/components/Generator";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Generator />
      <Footer />
    </main>
  );
}
