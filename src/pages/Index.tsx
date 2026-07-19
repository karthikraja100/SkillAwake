import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBanner from "@/components/TrustBanner";
import FreshersBanner from "@/components/FreshersBanner";
import CoursesGrid from "@/components/CoursesGrid";
import HowToEnroll from "@/components/HowToEnroll";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import RocketCursor from "@/components/RocketCursor";
import HackathonBanner from "@/components/HackathonBanner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />
      <HeroSection />
      <HackathonBanner />
      <TrustBanner />
      <FreshersBanner />
      <CoursesGrid />
      <HowToEnroll />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
