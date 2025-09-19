import HeroSection from "@/components/HeroSection";
import PhotoGallery from "@/components/PhotoGallery";
import Timeline from "@/components/Timeline";
import VideoMessage from "@/components/VideoMessage";
import BirthdayWishes from "@/components/BirthdayWishes";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PhotoGallery />
      <Timeline />
      <VideoMessage />
      <BirthdayWishes />
      <Footer />
    </div>
  );
};

export default Index;
