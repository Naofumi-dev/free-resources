import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Empathy from "@/components/Empathy";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Empathy />
      <Services />
      <Process />
      <Audience />
      <ClientSuccess />
      <Footer />
    </div>
  );
};

export default Index;
