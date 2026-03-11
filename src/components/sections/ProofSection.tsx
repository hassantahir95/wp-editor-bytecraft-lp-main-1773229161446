import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BarChart3, Phone, CalendarCheck, MessageCircle, Clock, TrendingUp, Star } from "lucide-react";
import proofBg from "@/assets/proof-bg.jpg";

const proofBullets = [
  { icon: BarChart3, title: "Response Tracking", text: "Response time tracked per lead, by source" },
  { icon: Phone, title: "Call Recovery", text: "Call answer rate and missed call recovery" },
  { icon: CalendarCheck, title: "Booking Status", text: "Booked appointments and show status" },
  { icon: MessageCircle, title: "CRM History", text: "Conversation history stored in CRM" },
];

const kpis = [
  { label: "Avg Response", value: "<60s", icon: Clock },
  { label: "Answer Rate", value: "100%", icon: Phone },
  { label: "Booked / Mo", value: "25+", icon: CalendarCheck },
];

const ProofSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="relative overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <img src={proofBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div ref={ref} className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto section-padding">
          <div className="text-center mb-16">
            <p className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 ${cin()}`} style={{ transitionDelay: "0ms" }}>
              Proof You Can See in Your Dashboard
            </p>
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground ${cin()}`} style={{ transitionDelay: "100ms" }}>
              You will not wonder what happened to the lead
            </h2>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-16 ${cin()}`} style={{ transitionDelay: "200ms" }}>
            {kpis.map((k, i) => (
              <div key={i} className="glass-card p-5 sm:p-6 text-center w-full">
                <k.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="font-heading text-3xl sm:text-2xl font-bold gradient-text">{k.value}</p>
                <p className="text-sm sm:text-xs text-foreground mt-1">{k.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <div className="space-y-4">
              {proofBullets.map((b, i) => (
                <div
                  key={i}
                  className={`glass-card p-5 flex items-start gap-4 hover:-translate-y-1 hover:shadow-[0_8px_40px_-8px_hsl(43_100%_50%/0.3)] transition-all duration-300 ${cin()}`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-none bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-semibold text-foreground">{b.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Case study card */}
            <div
              className={`rounded-none p-8 border-2 border-secondary bg-secondary/10 backdrop-blur-sm shadow-2xl flex flex-col overflow-hidden ${cin()}`}
              style={{ transitionDelay: "700ms" }}
            >
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-5 h-5 text-secondary" />
                <p className="text-sm text-secondary uppercase tracking-[0.15em] font-heading font-semibold">
                  Case Study — HVAC, Dallas TX
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary/10 rounded-none p-4 text-center border border-foreground/20">
                  <p className="text-xs text-muted-foreground mb-1">Before</p>
                  <p className="font-heading text-xl font-bold text-foreground">42 min</p>
                  <p className="text-xs text-muted-foreground">avg response</p>
                </div>
                <div className="bg-primary/10 rounded-none p-4 text-center border border-primary">
                  <p className="text-xs text-muted-foreground mb-1">After</p>
                  <p className="font-heading text-xl font-bold gradient-text">38 sec</p>
                  <p className="text-xs text-muted-foreground">avg response</p>
                </div>
              </div>

              <div className="space-y-3 text-sm flex-1">
                <div className="flex justify-between items-center py-2 border-b border-foreground/15">
                  <span className="text-muted-foreground">Missed calls / week</span>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground line-through">12</span>
                    <span className="text-foreground font-semibold">0</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-foreground/15">
                  <span className="text-muted-foreground">Booked appointments / mo</span>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground line-through">18</span>
                    <span className="text-foreground font-semibold">34</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-foreground/15">
                  <span className="text-muted-foreground">Show rate</span>
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground line-through">62%</span>
                    <span className="text-foreground font-semibold">89%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">Install time</span>
                  <span className="text-foreground font-semibold">11 days</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-foreground/15">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <p className="text-sm font-heading font-semibold text-secondary">
                    +$7,200 / month recovered revenue
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
