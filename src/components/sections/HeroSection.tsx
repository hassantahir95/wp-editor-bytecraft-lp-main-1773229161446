import { useState, useEffect, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

import carousel1 from "@/assets/carousel-1.jpg";
import carousel2 from "@/assets/carousel-2.jpg";
import carousel3 from "@/assets/carousel-3.jpg";
import carousel4 from "@/assets/carousel-4.jpg";

const carouselImages = [
  { src: carousel1, alt: "HVAC technician installing AC unit" },
  { src: carousel2, alt: "Professional plumber at work" },
  { src: carousel3, alt: "Electrician working on panel" },
  { src: carousel4, alt: "Roofing contractor on residential roof" },
];

const GradientBars = () => {
  const numBars = 15;
  const calculateHeight = (index: number, total: number) => {
    const position = index / (total - 1);
    const center = 0.5;
    const distanceFromCenter = Math.abs(position - center);
    return 30 + 70 * Math.pow(distanceFromCenter * 2, 1.2);
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 z-[2] pointer-events-none overflow-hidden">
      <div className="flex items-end justify-between h-full px-4 gap-[2px]">
        {Array.from({ length: numBars }).map((_, index) => (
          <div
            key={index}
            className="flex-1 rounded-none bg-gradient-to-t from-primary/60 via-primary/30 to-transparent opacity-40"
            style={{ height: `${calculateHeight(index, numBars)}%` }}
          />
        ))}
      </div>
    </div>
  );
};

const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background Carousel with Ken Burns */}
      <div className="absolute inset-0 z-0">
        {carouselImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
            style={{ opacity: i === currentImage ? 1 : 0 }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                animation: i === currentImage ? "kenburns 6s ease-in-out forwards" : "none",
                transform: "scale(1)",
              }}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] bg-background/80" />

      {/* Gradient Bars */}
      <GradientBars />

      <div ref={ref} className="relative z-10 container mx-auto section-padding px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge — white-rich glass */}
          <div
            className={`inline-flex items-center gap-2 bg-foreground/10 backdrop-blur-md border border-foreground/20 shadow-[0_2px_12px_0_hsl(224_60%_95%/0.15)] rounded-none px-5 py-2 mb-6 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[2px]"
            }`}
          >
            <span className="text-sm font-heading font-semibold text-primary uppercase tracking-[0.15em]">
              Residential Contractors
            </span>
          </div>

          <h1
            className={`font-heading text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-foreground transition-all duration-[1200ms] delay-[150ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-10 scale-[0.95] blur-[3px]"
            }`}
          >
            Book 25+ high-value jobs monthly by responding in{" "}
            <span className="gradient-text">under 60 seconds</span>
          </h1>

          <p
            className={`text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto transition-all duration-[1200ms] delay-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-[2px]"
            }`}
          >
            We install the 60-Second Dominance Protocol™ and run high-quality Meta ads so every
            lead gets contacted in under 60 seconds, booked to your calendar, and followed up until
            they commit.
          </p>

          <div
            className={`transition-all duration-[1200ms] delay-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[2px]"
            }`}
          >
            <a href="#book-demo" className="btn-primary-glow text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
              Book Your 60-Second Demo
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
