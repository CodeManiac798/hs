import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Specialities from "@/components/Specialities";
import FeaturedDishes from "@/components/FeaturedDishes";
import FamilyDining from "@/components/FamilyDining";
import Trust from "@/components/Trust";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <Story />
      <Specialities />
      <FeaturedDishes />
      <FamilyDining />
      <Trust />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}
