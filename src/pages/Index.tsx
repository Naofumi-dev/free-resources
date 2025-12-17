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
    <div className="min-h-screen bg-background lg:h-screen lg:overflow-y-scroll lg:snap-y lg:snap-mandatory">
      <Navigation />
      <section className="lg:h-screen lg:snap-start lg:snap-always">
        <Hero />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <ValueFraming />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <Services />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <Process />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <Audience />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <ClientSuccess />
      </section>
      <section className="lg:h-screen lg:snap-start lg:snap-always lg:overflow-y-auto">
        <Footer />
      </section>
    </div>
  );
};

export default Index;
