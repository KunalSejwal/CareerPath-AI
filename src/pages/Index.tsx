import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import InterviewPrep from "@/components/InterviewPrep";
import CareerPaths from "@/components/CareerPaths";
import SkillAnalysis from "@/components/SkillAnalysis";
import Footer from "@/components/Footer";
import ChatbotTrigger from "@/components/ChatbotTrigger";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <InterviewPrep />
        <CareerPaths />
        <SkillAnalysis />
      </main>
      <Footer />
      <ChatbotTrigger />
    </div>
  );
};

export default Index;
