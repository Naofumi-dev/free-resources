import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ValueFraming from "@/components/ValueFraming";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Audience from "@/components/Audience";
import ClientSuccess from "@/components/ClientSuccess";
import ClientSuccessStories from "@/components/ClientSuccessStories";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ValueFraming />
      <Services />
      <Process />
      <Audience />
      <ClientSuccess />
      <ClientSuccessStories />
      <Footer />
    </div>
  );
};

export default Index;
