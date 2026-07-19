import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { ExternalLink, MessageCircle } from "lucide-react";
import hackathonPoster from "@/assets/SkillAwake-Hackathon-2.0.png";
import RocketCursor from "@/components/RocketCursor";

const Hackathon = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <RocketCursor />
      <Navbar />
      
      <main className="flex-1 pt-24 pb-20">
        <div className="container max-w-5xl mx-auto px-4">
          
          {/* Header & Poster */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              SkillAwake <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Hackathon 2.0</span>
            </h1>
            <div className="relative max-w-xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-black/10 bg-black/5 p-2">
              <img 
                src={hackathonPoster} 
                alt="SkillAwake Hackathon 2.0 Poster" 
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Button size="lg" className="rounded-full px-8 h-14 w-full sm:w-auto text-base shadow-lg" asChild>
                <a href="https://forms.gle/ASNgE4Vwz1iY9UjK7" target="_blank" rel="noopener noreferrer">
                  Register Now
                  <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 w-full sm:w-auto text-base" asChild>
                <a href="https://chat.whatsapp.com/Kr7Et5IsC3RCJrrAs9962Z?s=cl&p=a&ilr=0&amv=0" target="_blank" rel="noopener noreferrer">
                  Join Community
                  <MessageCircle className="ml-2 h-5 w-5 text-green-600" />
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-16">
            
            {/* About */}
            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-black/[0.05]">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">🚀</span> About the Hackathon
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  SkillAwake Hackathon 2.0 is a 24-hour online innovation challenge designed for students and developers to build impactful solutions using modern technologies.
                </p>
                <p>
                  Whether you're passionate about AI, full-stack development, or solving real-world problems, this hackathon is your opportunity to collaborate, learn, and showcase your skills.
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-primary/5 p-4 rounded-2xl text-center">
                  <div className="text-2xl mb-2">📅</div>
                  <div className="font-semibold">22–23 August 2026</div>
                </div>
                <div className="bg-primary/5 p-4 rounded-2xl text-center">
                  <div className="text-2xl mb-2">⏰</div>
                  <div className="font-semibold">24 Hours</div>
                </div>
                <div className="bg-primary/5 p-4 rounded-2xl text-center">
                  <div className="text-2xl mb-2">🌐</div>
                  <div className="font-semibold">Online Mode</div>
                </div>
                <div className="bg-primary/5 p-4 rounded-2xl text-center">
                  <div className="text-2xl mb-2">👥</div>
                  <div className="font-semibold">1-4 Members</div>
                </div>
              </div>
              <div className="mt-4 text-center p-3 bg-purple-100 rounded-xl text-purple-800 font-medium">
                💰 Registration Fee: ₹199 per Team
              </div>
            </section>

            {/* Tracks */}
            <section>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <span className="text-3xl">🎯</span> Tracks
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/[0.05] hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">🤖</div>
                  <h3 className="text-xl font-bold mb-3">Next-Gen AI & RAG</h3>
                  <p className="text-muted-foreground">Build intelligent AI applications using LLMs, RAG, chatbots, AI agents, or automation solutions.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/[0.05] hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">🌐</div>
                  <h3 className="text-xl font-bold mb-3">Full-Stack Dev</h3>
                  <p className="text-muted-foreground">Develop modern web or mobile applications that solve practical problems using any technology stack.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/[0.05] hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">💡</div>
                  <h3 className="text-xl font-bold mb-3">Open Innovation</h3>
                  <p className="text-muted-foreground">Create innovative solutions for healthcare, education, agriculture, sustainability, accessibility, fintech, etc.</p>
                </div>
              </div>
            </section>

            {/* Timeline */}
            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-black/[0.05]">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <span className="text-3xl">📅</span> Timeline
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-black/10">
                      <th className="py-4 px-4 font-bold text-lg">Event</th>
                      <th className="py-4 px-4 font-bold text-lg">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Registration Opens</td>
                      <td className="py-4 px-4 text-muted-foreground">19 July 2026</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Registration Closes</td>
                      <td className="py-4 px-4 text-muted-foreground">18 August 2026</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Team Confirmation</td>
                      <td className="py-4 px-4 text-muted-foreground">20 August 2026</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Opening Ceremony</td>
                      <td className="py-4 px-4 text-muted-foreground">22 August 2026 - 9:00 AM</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02] bg-primary/5">
                      <td className="py-4 px-4 font-bold text-primary">Hackathon Begins</td>
                      <td className="py-4 px-4 font-semibold text-primary">22 August 2026</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Submission Deadline</td>
                      <td className="py-4 px-4 text-muted-foreground">23 August 2026 - 9:00 AM</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02]">
                      <td className="py-4 px-4 font-medium">Project Presentations</td>
                      <td className="py-4 px-4 text-muted-foreground">23 August 2026</td>
                    </tr>
                    <tr className="hover:bg-black/[0.02] bg-green-50">
                      <td className="py-4 px-4 font-bold text-green-700">Winners Announcement</td>
                      <td className="py-4 px-4 font-semibold text-green-700">23 August 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Grid for Eligibility & Rules */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Eligibility */}
              <section className="bg-white rounded-3xl p-8 shadow-sm border border-black/[0.05]">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-2xl">👨‍💻</span> Eligibility
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl mt-0.5">✅</span>
                    <span className="text-lg">College Students</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl mt-0.5">✅</span>
                    <span className="text-lg">Fresh Graduates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl mt-0.5">✅</span>
                    <span className="text-lg">Individual Participants</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl mt-0.5">✅</span>
                    <span className="text-lg">Teams of up to 4 Members</span>
                  </li>
                </ul>
                <p className="mt-6 text-muted-foreground font-medium bg-black/5 p-3 rounded-lg text-center">
                  No prior hackathon experience is required.
                </p>
              </section>

              {/* Rewards */}
              <section className="bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-3xl p-8 shadow-sm border border-primary/20">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-2xl">🎁</span> Rewards
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">🏆</span>
                    <span className="text-lg font-semibold">Cash Prizes*</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">📜</span>
                    <span className="text-lg font-medium">Participation Certificates</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">💼</span>
                    <span className="text-lg font-medium">Internship Opportunities</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">⭐</span>
                    <span className="text-lg font-medium">Top Project Showcase</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-2xl">🏅</span>
                    <span className="text-lg font-medium">Winner Recognition on SkillAwake</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm text-muted-foreground">
                  * Cash prize amount will be announced based on the total number of registered teams.
                </p>
              </section>
            </div>

            {/* Rules & Guidelines */}
            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-black/[0.05]">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">📜</span> Rules & Guidelines
              </h2>
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                <ul className="list-disc list-outside ml-5 space-y-3 text-lg text-muted-foreground">
                  <li>Teams can have 1–4 members.</li>
                  <li>Participants may compete in only one team.</li>
                  <li>Projects must be developed during the hackathon.</li>
                  <li>Pre-built templates and open-source libraries are allowed.</li>
                  <li>Plagiarism or copied projects will be disqualified.</li>
                  <li>Judges' decisions are final.</li>
                </ul>
                <div className="bg-black/[0.03] p-6 rounded-2xl">
                  <h4 className="font-bold text-lg mb-3">Every team must submit:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2"><span>📂</span> GitHub Repository</li>
                    <li className="flex items-center gap-2"><span>📊</span> Project PPT</li>
                    <li className="flex items-center gap-2"><span>🎥</span> Demo Video (optional but recommended)</li>
                    <li className="flex items-center gap-2"><span>📝</span> Project Description</li>
                  </ul>
                </div>
              </div>
            </section>
            
            {/* Judging Criteria */}
            <section className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-black/[0.05]">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">⚖️</span> Judging Criteria
              </h2>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl flex-1 min-w-[150px] text-center">
                  <div className="text-3xl font-black text-blue-600 mb-1">30%</div>
                  <div className="font-medium text-blue-900">Innovation</div>
                </div>
                <div className="bg-purple-50 border border-purple-200 p-4 rounded-2xl flex-1 min-w-[150px] text-center">
                  <div className="text-3xl font-black text-purple-600 mb-1">30%</div>
                  <div className="font-medium text-purple-900">Tech Implementation</div>
                </div>
                <div className="bg-green-50 border border-green-200 p-4 rounded-2xl flex-1 min-w-[150px] text-center">
                  <div className="text-3xl font-black text-green-600 mb-1">20%</div>
                  <div className="font-medium text-green-900">Problem Solving</div>
                </div>
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-2xl flex-1 min-w-[120px] text-center">
                  <div className="text-3xl font-black text-orange-600 mb-1">10%</div>
                  <div className="font-medium text-orange-900">UI/UX</div>
                </div>
                <div className="bg-pink-50 border border-pink-200 p-4 rounded-2xl flex-1 min-w-[120px] text-center">
                  <div className="text-3xl font-black text-pink-600 mb-1">10%</div>
                  <div className="font-medium text-pink-900">Presentation</div>
                </div>
              </div>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 justify-center text-center">
                <span className="text-3xl">❓</span> Frequently Asked Questions
              </h2>
              <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-black/[0.05]">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-left font-semibold text-lg">Is this hackathon online?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Yes. The entire event will be conducted online.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger className="text-left font-semibold text-lg">Can beginners participate?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Absolutely! Beginners are encouraged to participate.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger className="text-left font-semibold text-lg">Can I participate alone?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Yes. Individual participation is allowed.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger className="text-left font-semibold text-lg">Can we use any programming language?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Yes. You may use any technology stack.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-5">
                    <AccordionTrigger className="text-left font-semibold text-lg">Will everyone receive a certificate?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Yes. Every eligible participant who successfully submits a project will receive a participation certificate.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-6">
                    <AccordionTrigger className="text-left font-semibold text-lg">Is the registration fee per person?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      No. The registration fee is ₹199 per team, not per person.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-7">
                    <AccordionTrigger className="text-left font-semibold text-lg">How will projects be judged?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Projects will be evaluated based on innovation, technical implementation, impact, user experience, and presentation.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-8">
                    <AccordionTrigger className="text-left font-semibold text-lg">How do I register?</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      Click the Register Now button and complete the registration form.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </section>

            {/* CTA */}
            <section className="text-center py-12 px-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">🚀 Ready to Build Something Amazing?</h2>
              <p className="text-xl text-muted-foreground mb-8">SkillAwake Hackathon 2.0<br/>Build • Collaborate • Innovate</p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center max-w-md mx-auto">
                <Button size="lg" className="rounded-full px-8 h-14 w-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 text-lg" asChild>
                  <a href="https://forms.gle/ASNgE4Vwz1iY9UjK7" target="_blank" rel="noopener noreferrer">
                    Register Now
                    <ExternalLink className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 w-full text-lg border-2" asChild>
                  <a href="https://chat.whatsapp.com/Kr7Et5IsC3RCJrrAs9962Z?s=cl&p=a&ilr=0&amv=0" target="_blank" rel="noopener noreferrer">
                    Join WhatsApp
                    <MessageCircle className="ml-2 h-5 w-5 text-green-600" />
                  </a>
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">Join the community for hackathon announcements, team support, and results.</p>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Hackathon;
