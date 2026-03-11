import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How fast can you actually get this installed?", a: "Most installs take 7–14 days. We map your intake flow, connect your phone system, calendar, and GoHighLevel, then test everything before going live." },
  { q: "Do I need to learn any new software?", a: "No. The AI employees handle calls, texts, and follow-ups. You just check your calendar for booked appointments. We manage the tech stack for you." },
  { q: "What if I already use GoHighLevel?", a: "Perfect — we plug directly into your existing GHL account. If you don't have one, we set it up as part of the install." },
  { q: "What does the 95% under-60-second guarantee mean?", a: "It means 95%+ of your incoming leads will be contacted within 60 seconds. If we fall short in any given month, you get 50% off that month's fee." },
  { q: "Can I cancel anytime?", a: "There's a 90-day minimum so we can prove the system works. After that, you can cancel with 30 days' notice. No long-term lock-in." },
  { q: "Do you work with all types of residential contractors?", a: "Yes — HVAC, plumbing, electrical, roofing, pest control, landscaping, and general contractors. If you serve homeowners and book appointments, this works for you." },
  { q: "What about after-hours and weekends?", a: "The AI employees work 24/7/365. Every call is answered, every lead gets an instant text and email — no matter when they come in." },
];

const FaqSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="light-section section-padding bg-background relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10 max-w-3xl">
        <div className="text-center mb-16">
          <p className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 ${cin()}`} style={{ transitionDelay: "0ms" }}>
            Common Questions
          </p>
          <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground ${cin()}`} style={{ transitionDelay: "100ms" }}>
            Everything you need to know
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className={`group bg-card border border-border rounded-none shadow-sm px-6 overflow-hidden transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:[background:linear-gradient(135deg,hsl(43_100%_50%),hsl(25_100%_50%))] hover:border-primary/20 hover:shadow-lg data-[state=open]:[background:linear-gradient(135deg,hsl(43_100%_50%),hsl(25_100%_50%))] data-[state=open]:border-primary/20 ${
                isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-[2px]"
              }`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
            >
              <AccordionTrigger className="text-left font-heading font-semibold text-foreground group-hover:text-foreground group-data-[state=open]:text-foreground hover:no-underline transition-colors duration-300">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground group-hover:text-foreground/80 group-data-[state=open]:text-foreground/80 transition-colors duration-300">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
