import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import hackathonPoster from "@/assets/SkillAwake-Hackathon-2.0.png";

const HackathonBanner = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-black/[0.02]" id="hackathon">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 w-full max-w-xs mx-auto relative group order-2 md:order-1">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/30 to-purple-600/30 rounded-[2.5rem] blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img 
              src={hackathonPoster} 
              alt="SkillAwake Hackathon 2.0 Poster" 
              className="relative w-full rounded-[2rem] shadow-2xl border border-white/20 transform transition-transform duration-500 hover:scale-[1.02] object-cover max-h-[600px]"
            />
          </div>
          
          <div className="flex-1 space-y-6 text-center md:text-left order-1 md:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Upcoming Event
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              SkillAwake <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Hackathon 2.0</span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              Join the ultimate coding showdown. Build innovative solutions, showcase your skills, and win exciting prizes. Don't miss out on this opportunity to awaken your potential!
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Button 
                size="lg" 
                className="rounded-full px-8 text-base h-14 w-full sm:w-auto shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 group"
                asChild
              >
                <a href="/hackathon">
                  Learn More
                  <ExternalLink className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default HackathonBanner;
