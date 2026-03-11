import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shield, Zap, Wrench, Bot, Clock, FileCheck } from "lucide-react";
import whyusBg from "@/assets/whyus-bg.jpg";

const points = [
  { icon: Wrench, title: "Fix Before Scaling", text: "We fix wasted leads before asking you to buy more" },
  { icon: Bot, title: "AI Does the Work", text: 'No training videos, no "log in and figure it out"' },
  { icon: Clock, title: "Performance Guarantees", text: "Guarantees tied to response time and uptime" },
  { icon: FileCheck, title: "Flexible Terms", text: "90-day minimum, not a 12-month lock-in" },
];

const WhyUsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="relative overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <img src={whyusBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div ref={ref} className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto section-padding">
          <div className="text-center mb-16">
            <p className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 ${cin()}`} style={{ transitionDelay: "0ms" }}>
              Built for Contractors, Not Marketers
            </p>
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground ${cin()}`} style={{ transitionDelay: "100ms" }}>
              This is not another lead vendor.{" "}
              <span className="gradient-text">This is your speed advantage.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="space-y-4">
              {points.map((p, i) => (
                <div
                  key={i}
                  className={`glass-card p-5 flex items-start gap-4 hover:-translate-y-1 hover:shadow-[0_8px_40px_-8px_hsl(43_100%_50%/0.3)] transition-all duration-300 ${cin()}`}
                  style={{ transitionDelay: `${200 + i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-none bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <p.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-semibold text-foreground">{p.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {/* Primary guarantee */}
              <div
                className={`rounded-none p-8 border-2 border-secondary bg-secondary/10 backdrop-blur-sm shadow-2xl overflow-hidden ${cin()}`}
                style={{ transitionDelay: "300ms" }}
              >
                <Shield className="w-8 h-8 text-secondary mb-4" />
                <p className="font-heading text-2xl font-bold text-foreground mb-2">
                  <span className="text-foreground/80">95%+</span> leads contacted in under 60 seconds
                </p>
                <p className="text-sm text-muted-foreground font-semibold">or 50% off that month</p>
              </div>

              <div
                className={`glass-card p-8 border-primary/30 animate-pulse-glow ${cin()}`}
                style={{ transitionDelay: "500ms" }}
              >
                <Zap className="w-8 h-8 text-secondary mb-4" />
                <p className="font-heading text-2xl font-bold text-foreground mb-2">99.9% uptime</p>
                <p className="text-sm text-accent font-semibold">or 25% credit</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
