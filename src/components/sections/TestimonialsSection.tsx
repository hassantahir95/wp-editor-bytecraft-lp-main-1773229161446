import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { StaggerTestimonials, StaggerTestimonial } from "@/components/ui/stagger-testimonials";

const testimonials: StaggerTestimonial[] = [
  {
    tempId: 0,
    testimonial: "We were losing 10+ calls a week to voicemail. Now every single one gets answered and booked — even at 2 AM. Our revenue jumped $6K/month in the first 60 days.",
    by: "Rachel Simmons, Owner — Simmons HVAC, Phoenix AZ",
    imgSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 1,
    testimonial: "I used to chase every lead myself between jobs. Now the AI handles calls, texts them back instantly, and books the appointment. I just show up and do the work.",
    by: "Marcus Turner, Owner — Turner Plumbing, Dallas TX",
    imgSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 2,
    testimonial: "Our show rate went from 60% to 88% after the AI started sending reminders and confirmations. That alone paid for the whole system twice over.",
    by: "Jennifer Walsh, Office Manager — ClearView Roofing, Tampa FL",
    imgSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 3,
    testimonial: "We were spending $4K/month on a receptionist who missed half the after-hours calls. The AI costs a fraction and never misses a single one.",
    by: "David Chen, CEO — ProComfort Air, Austin TX",
    imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 4,
    testimonial: "Setup took 11 days and we didn't have to learn anything new. The team just checks the calendar now — every slot filled automatically.",
    by: "Sarah Mitchell, Operations Lead — Mitchell Electric, Denver CO",
    imgSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 5,
    testimonial: "I was skeptical about AI answering our phones. But customers can't tell the difference — and our booking rate is up 40% since we started.",
    by: "Amy Rodriguez, Owner — GreenScape Landscaping, San Diego CA",
    imgSrc: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 6,
    testimonial: "The follow-up sequences alone are worth it. Leads that used to ghost us are now booking because the AI stays on them without being pushy.",
    by: "Brian Foster, Owner — Foster Pest Control, Atlanta GA",
    imgSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 7,
    testimonial: "We run Google Ads and every dollar counts. Now leads get a call back in under 30 seconds — our cost per booked job dropped by 35%.",
    by: "Lisa Nguyen, Marketing Director — AquaFlow Plumbing, Houston TX",
    imgSrc: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    tempId: 8,
    testimonial: "I've tried answering services before — they were slow and got details wrong. This AI is faster, more accurate, and way cheaper.",
    by: "Kevin Brooks, Owner — Brooks General Contracting, Charlotte NC",
    imgSrc: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="light-section section-padding relative overflow-hidden" style={{ backgroundColor: 'hsl(40 20% 96%)' }}>
      <div ref={ref} className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <p
            className={`text-primary font-heading uppercase tracking-[0.15em] text-sm mb-3 ${cin()}`}
            style={{ transitionDelay: "0ms" }}
          >
            Testimonials
          </p>
          <h2
            className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 ${cin()}`}
            style={{ transitionDelay: "100ms" }}
          >
            What our clients say
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${cin()}`}
            style={{ transitionDelay: "200ms" }}
          >
            Real contractors. Real results. See how the 60-Second Protocol is transforming their businesses.
          </p>
        </div>

        <div className={cin()} style={{ transitionDelay: "300ms" }}>
          <StaggerTestimonials testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
