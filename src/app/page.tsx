import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Menu from "@/components/Menu";
import Loyalty from "@/components/Loyalty";
import Reviews from "@/components/Reviews";
import Story from "@/components/Story";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Highlights />
      <Menu />
      <Loyalty />
      <Story />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
