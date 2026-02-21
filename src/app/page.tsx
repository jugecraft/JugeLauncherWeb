import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ShowcasePanel from "@/components/ShowcasePanel";
import ComparisonSection from "@/components/ComparisonSection";
import GallerySection from "@/components/GallerySection";
import DownloadCTA from "@/components/DownloadCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ShowcasePanel />
      <ComparisonSection />
      <GallerySection />
      <DownloadCTA />
      <Footer />
    </div>
  );
}
