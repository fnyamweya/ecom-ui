import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Benefits from "@/components/sections/Benefits";
import CuratedCollection from "@/components/sections/CuratedCollection";
import BrandStory from "@/components/sections/BrandStory";
import Testimonials from "@/components/sections/Testimonials";
import PromoBanner from "@/components/sections/PromoBanner";
import FAQ from "@/components/sections/FAQ";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Benefits />
        <CuratedCollection />
        <BrandStory />
        <Testimonials />
        <PromoBanner />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
