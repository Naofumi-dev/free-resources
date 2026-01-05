import { useEffect, useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  badge: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const useFadeInOnScroll = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

const TestimonialsSection = ({ testimonials }: TestimonialsSectionProps) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const socialProofRef = useFadeInOnScroll();

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div
          ref={socialProofRef.ref}
          className={`transition-all duration-700 ${socialProofRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by <span className="gradient-text">Forward-Thinking</span> Businesses
            </h2>
          </div>

          {/* Desktop Testimonials Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 mb-12">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border/50 flex flex-col"
                style={{
                  transitionDelay: `${index * 150}ms`,
                  opacity: socialProofRef.isVisible ? 1 : 0,
                  transform: socialProofRef.isVisible ? "translateY(0)" : "translateY(20px)",
                  transition: "all 0.5s ease-out",
                }}
              >
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  </div>
                  <div className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
                    {testimonial.badge}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="h-8 w-24 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                    Client Logo
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Testimonials Carousel */}
          <div className="md:hidden mb-12">
            <div className="relative">
              <div className="bg-card p-6 rounded-2xl border border-border/50">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic text-sm">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-foreground text-sm">{testimonials[currentTestimonial].name}</div>
                    <div className="text-xs text-muted-foreground">{testimonials[currentTestimonial].title}</div>
                  </div>
                  <div className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded-full">
                    {testimonials[currentTestimonial].badge}
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                      }`}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-muted-foreground mb-8">
            Join <span className="font-semibold text-foreground">127+</span> companies that have transformed their
            operations with Scalgent
          </p>

          {/* Scrolling Logo Bar */}
          <div className="overflow-hidden">
            <div className="flex gap-8 animate-[scroll_20s_linear_infinite]">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 h-12 w-32 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground"
                >
                  Client Logo {i + 1}
                </div>
              ))}
              {[...Array(8)].map((_, i) => (
                <div
                  key={`dup-${i}`}
                  className="flex-shrink-0 h-12 w-32 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground"
                >
                  Client Logo {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
