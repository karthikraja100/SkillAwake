import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBanner from "@/components/TrustBanner";
import FreshersBanner from "@/components/FreshersBanner";
import CoursesGrid from "@/components/CoursesGrid";
import HowToEnroll from "@/components/HowToEnroll";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import ScrollRocket from "@/components/ScrollRocket";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollRocket />
      <Navbar />
      <HeroSection />
      <TrustBanner />
      <FreshersBanner />
      <CoursesGrid />
      <HowToEnroll />
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default Index;
