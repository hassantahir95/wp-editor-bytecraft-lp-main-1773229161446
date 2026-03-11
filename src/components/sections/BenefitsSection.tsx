import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { PhoneOff, Zap, CalendarCheck, BarChart3, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import benefitZeroMissed from "@/assets/benefit-zero-missed.png";
import benefitLessChasing from "@/assets/benefit-less-chasing.png";
import benefitShowRate from "@/assets/benefit-show-rate.png";

const benefits = [
  {
    icon: PhoneOff,
    title: "Zero missed calls",
    desc: "Even after-hours and weekends",
    className: "lg:row-start-1 lg:row-end-3 lg:col-start-1 lg:col-end-2",
    highlighted: false,
    image: benefitZeroMissed,
    imageAlign: "bottom" as const,
  },
  {
    icon: Zap,
    title: "Sub-60-second lead response",
    desc: "That beats competitors every time",
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2",
    highlighted: false,
  },
  {
    icon: CalendarCheck,
    title: "Higher show rate",
    desc: "From relentless confirmation follow-up",
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-3",
    highlighted: true,
    stat: "89%",
    highlightImage: benefitShowRate,
  },
  {
    icon: CalendarCheck,
    title: "Calendar booked automatically",
    desc: "With dispatch-ready details",
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3",
    highlighted: false,
  },
  {
    icon: BarChart3,
    title: "Every conversation tracked",
    desc: "In GoHighLevel, no guessing",
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
    highlighted: false,
  },
  {
    icon: User,
    title: "Less owner phone-chasing",
    desc: "So you can run jobs and crews",
    className: "lg:col-start-2 lg:col-end-4 lg:row-start-3 lg:row-end-4",
    highlighted: false,
    image: benefitLessChasing,
    imageAlign: "right" as const,
  },
];

const BenefitsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="light-section section-padding bg-background relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <p
            className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 blur-0" : "opacity-0 blur-[2px]"
            }`}
          >
            What Changes in the First 30 Days
          </p>
          <h2
            className={`font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground transition-all duration-[1200ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
            }`}
          >
            More booked appointments from the leads you already have
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-auto gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className={cn(
                "group relative rounded-none shadow-sm overflow-hidden cursor-default flex flex-col",
                "transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                b.highlighted
                  ? "gradient-content border border-primary/30 shadow-lg flex flex-col"
                  : "bg-card border border-border hover:border-primary/20 hover:shadow-lg",
                isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]",
                b.className
              )}
              style={{ 
                transitionDelay: `${200 + i * 80}ms`,
                ...(b.highlighted ? { background: 'linear-gradient(135deg, hsl(43 100% 50%), hsl(25 100% 50%))' } : {})
              }}
            >
              {/* Gradient image hover fill for non-highlighted cards */}
              {!b.highlighted && (
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 gradient-content"
                  style={{ background: 'linear-gradient(135deg, hsl(43 100% 50%), hsl(25 100% 50%))' }}
                />
              )}
              <div className={cn("relative z-10 p-5", b.imageAlign === "right" ? "flex items-start gap-4" : "")}>
                <div className={b.imageAlign === "right" ? "flex-1" : ""}>
                  <div className={cn(
                    "w-10 h-10 rounded-none flex items-center justify-center mb-4 transition-colors duration-300",
                    b.highlighted ? "bg-foreground/20" : "bg-primary/10 group-hover:bg-foreground/20"
                  )}>
                    <b.icon className={cn(
                      "w-5 h-5 transition-colors duration-300",
                      b.highlighted ? "text-foreground" : "text-primary group-hover:text-foreground"
                    )} />
                  </div>
                  <p className={cn(
                    "font-heading text-lg font-semibold mb-1 transition-colors duration-300",
                    b.highlighted ? "text-foreground" : "text-foreground group-hover:text-white"
                  )}>
                    {b.title}
                  </p>
                  <p className={cn(
                    "text-sm transition-colors duration-300",
                    b.highlighted ? "text-white/80" : "text-black/80 group-hover:text-white/80"
                  )}>
                    {b.desc}
                  </p>
                  {b.highlighted && b.stat && (
                    <p className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground pt-4 leading-none">{b.stat}</p>
                  )}
                  {b.highlighted && b.highlightImage && (
                    <div className="px-0 pt-4 mt-auto">
                      <img src={b.highlightImage} alt={b.title} className="w-full h-auto object-cover rounded-none" />
                    </div>
                  )}
                </div>
                {b.image && b.imageAlign === "right" && (
                  <div className="relative z-20">
                    <img
                      src={b.image}
                      alt={b.title}
                      className="hidden sm:block w-32 lg:w-40 h-auto object-cover flex-shrink-0 self-center rounded-none"
                    />
                  </div>
                )}
              </div>
              {/* Bottom-aligned image */}
              {b.image && b.imageAlign === "bottom" && (
                <div className="relative z-20 px-4 pb-4 mt-auto">
                  <img
                    src={b.image}
                    alt={b.title}
                    className="hidden sm:block w-full h-auto object-cover rounded-none"
                  />
                </div>
              )}
              {!b.highlighted && !b.image && (
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-5 h-5 text-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
