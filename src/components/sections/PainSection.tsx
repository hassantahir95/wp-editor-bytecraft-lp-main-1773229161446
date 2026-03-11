import { useScrollAnimation, staggerDelay } from "@/hooks/useScrollAnimation";
import { PhoneOff, Clock, UserX, Droplets } from "lucide-react";

const leaks = [
  { icon: PhoneOff, title: "Missed Calls", desc: "While crews are on-site turns into lost jobs" },
  { icon: Clock, title: "Slow Reply", desc: "Kills close rate even when lead quality is fine" },
  { icon: UserX, title: "No-Shows", desc: "Waste tech hours and wreck the board" },
  { icon: Droplets, title: "Untracked Follow-up", desc: '"Get more leads" is the wrong fix when the bucket is leaking' },
];

const PainSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }` + (delay ? ` delay-[${delay}ms]` : "");

  return (
    <section className="light-section section-padding bg-background relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
          <div>
            <h2 className={`font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6 ${cin(0)}`}>
              The fastest contractor wins.{" "}
              <span className="text-muted-foreground">Everyone else fights for scraps.</span>
            </h2>
            <p className={`text-muted-foreground text-lg leading-relaxed mb-8 ${cin(150)}`}>
              When you are on a ladder, driving, or in a customer's kitchen, your phone becomes a bottleneck. Homeowners do not wait.
            </p>
            <div className={`w-full rounded-none p-4 border-2 border-primary bg-transparent ${cin(300)}`}>
              <p className="text-xs text-muted-foreground mb-0.5">The multiplier you're ignoring</p>
              <p className="font-heading text-xl font-bold gradient-text">Speed-to-Lead</p>
            </div>
          </div>

          <div className="space-y-4">
            {leaks.map((leak, i) => (
              <div
                key={i}
                className={`bg-card border border-border rounded-none shadow-sm p-5 flex items-start gap-4 cursor-default hover:-translate-y-2 hover:border-destructive/60 hover:shadow-[0_8px_40px_-8px_hsl(0_84%_60%/0.25)] ${cin(parseInt(staggerDelay(i, 200, 100)))}`}
                style={{ transitionDelay: staggerDelay(i, 200, 100) }}
              >
                <div className="w-10 h-10 rounded-none bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <leak.icon className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-foreground">{leak.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{leak.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PainSection;
