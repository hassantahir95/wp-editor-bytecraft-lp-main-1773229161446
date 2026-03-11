import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield } from "lucide-react";
import finalBg from "@/assets/final-cta-bg.jpg";
import ctaCharacter from "@/assets/cta-character.png";

const FinalCtaSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const year = new Date().getFullYear();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="relative overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <img src={finalBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      <div ref={ref} className="relative z-10">
        <div className="container mx-auto section-padding max-w-5xl relative">
          {/* Character image */}
          <img
            src={ctaCharacter}
            alt="Contractor character"
            className="hidden lg:block absolute -right-16 lg:-right-24 bottom-0 h-[90%] object-contain pointer-events-none select-none opacity-100 z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl">
            <h2
              className={`font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 ${cin()}`}
              style={{ transitionDelay: "0ms" }}
            >
              Get sub-<span className="gradient-text">60-second</span> response installed and running
            </h2>

            <p className={`text-muted-foreground text-base sm:text-lg leading-relaxed mb-6 max-w-2xl ${cin()}`} style={{ transitionDelay: "150ms" }}>
              You keep running jobs. The AI employees handle the calls, texts, booking, and tracking.
            </p>

            <div className={`flex items-center gap-2 mb-8 ${cin()}`} style={{ transitionDelay: "300ms" }}>
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs sm:text-sm text-muted-foreground">
                95%+ under-60-second contact guarantee. 99.9% uptime guarantee.
              </span>
            </div>

            <div className={cin()} style={{ transitionDelay: "450ms" }}>
              <a href="#book-demo" className="btn-primary-glow text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 inline-block">
                Start The 60-Second Protocol
              </a>
            </div>
          </div>
        </div>

        <footer className="bg-card py-10">
          <div className="container mx-auto text-center px-4">
            <p className="font-heading text-lg font-semibold text-foreground mb-2">ByteCraft Marketing</p>
            <p className="text-xs text-muted-foreground mb-3">© {year} ByteCraft Marketing. All rights reserved.</p>
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <span>|</span>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default FinalCtaSection;
