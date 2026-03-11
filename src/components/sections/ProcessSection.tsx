import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Settings, Link, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Settings,
    num: "01",
    title: "Install",
    desc: "We map your intake, service areas, and qualification rules.",
  },
  {
    icon: Link,
    num: "02",
    title: "Integrate",
    desc: "Phone, calendar, and GoHighLevel connected with automation.",
  },
  {
    icon: TrendingUp,
    num: "03",
    title: "Optimize",
    desc: "Monitor response time and booking rate, tighten scripts and sequences.",
  },
];

const ProcessSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="light-section section-padding bg-background relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <p
            className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 blur-0" : "opacity-0 blur-[2px]"
            }`}
          >
            Install, Connect, Dominate
          </p>
          <h2
            className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground transition-all duration-[1200ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
            }`}
          >
            Live in 7 to 14 days, built around your workflow
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className={cn(
                "group bg-card border border-border rounded-none shadow-sm p-6 cursor-default",
                "transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                "hover:[background:linear-gradient(135deg,hsl(43_100%_50%),hsl(25_100%_50%))] hover:border-primary/20 hover:shadow-lg",
                isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
              )}
              style={{ transitionDelay: `${200 + i * 120}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-16">
                  <div className="w-10 h-10 rounded-none bg-primary/10 group-hover:bg-foreground/20 flex items-center justify-center transition-colors duration-300">
                    <s.icon className="w-5 h-5 text-primary group-hover:text-foreground transition-colors duration-300" />
                  </div>
                  <p className="font-heading text-xl font-bold text-foreground group-hover:text-foreground transition-colors duration-300">
                    {s.title}
                  </p>
                </div>
                <span className="font-heading text-4xl font-bold text-primary/15 group-hover:text-foreground/15 transition-colors duration-300">
                  {s.num}
                </span>
              </div>
              <p className="text-sm text-muted-foreground group-hover:text-foreground/80 mt-4 transition-colors duration-300">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
