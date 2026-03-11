import { useScrollAnimation, staggerDelay } from "@/hooks/useScrollAnimation";
import { Phone, MessageSquare, Bot, ArrowRight, Zap, PhoneIncoming, PhoneOutgoing, Cpu, BrainCircuit } from "lucide-react";
import protocolBg from "@/assets/protocol-bg.jpg";

const receptionist = [
  "Answers every call in under 3 rings — 24/7",
  "Qualifies leads & routes urgent calls",
  "Books appointments to your calendar",
];

const followUp = [
  "New leads contacted within 60 seconds",
  "Multi-touch: SMS + Email follow-up sequence",
  "Missed-call text-back automation",
];

const flowSteps = ["Lead", "Call/SMS", "Qualify", "Booked", "CRM Logged"];

const receptionistMockCalls = [
  { time: "9:02 AM", caller: "Sarah M.", type: "Inbound", status: "Answered" },
  { time: "9:18 AM", caller: "James K.", type: "Inbound", status: "Booked" },
];

const followUpMockMessages = [
  { time: "9:03 AM", contact: "Mike R.", channel: "SMS", message: "Thanks for reaching out! We have availability Thu...", status: "Delivered" },
  { time: "10:06 AM", contact: "James K.", channel: "SMS", message: "Still need that AC tune-up? We can help...", status: "Replied" },
];

const ProtocolSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cin = (delay = 0) =>
    `transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-8 scale-[0.97] blur-[2px]"
    }`;

  return (
    <section className="relative overflow-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <img src={protocolBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div ref={ref} className="relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto section-padding">
          {/* Header */}
          <div className="text-center mb-16">
            <div
              className={`inline-flex items-center gap-2 bg-foreground/10 backdrop-blur-md border border-foreground/20 shadow-[0_2px_12px_0_hsl(224_60%_95%/0.15)] rounded-none px-4 py-2 mb-6 ${cin()}`}
              style={{ transitionDelay: "0ms" }}
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-xs font-heading uppercase tracking-[0.15em] text-primary">The System</span>
            </div>
            <h2
              className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 ${cin()}`}
              style={{ transitionDelay: "100ms" }}
            >
              <span className="gradient-text">60-Second Dominance Protocol™</span>
            </h2>
            <p
              className={`text-xl text-muted-foreground max-w-2xl mx-auto ${cin()}`}
              style={{ transitionDelay: "200ms" }}
            >
              Two AI Employees that do what office staff cannot do, 24/7
            </p>
          </div>

          {/* Flow schematic */}
          <div
            className={`flex items-center justify-center gap-2 md:gap-4 mb-12 flex-wrap ${cin()}`}
            style={{ transitionDelay: "300ms" }}
          >
            {flowSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-2 md:gap-4">
                <span className="text-xs md:text-sm font-heading font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-none">
                  {step}
                </span>
                {i < flowSteps.length - 1 && <ArrowRight className="w-4 h-4 text-primary/40" />}
              </div>
            ))}
          </div>

          {/* Cards container */}
          <div className="rounded-none border border-primary/20 px-6 sm:px-8 py-8 overflow-hidden relative bg-card shadow-md hover:shadow-[0_8px_40px_-8px_hsl(43_100%_50%/0.3)] hover:-translate-y-1 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Card 1 — Bot Visual */}
              <div
                className={`rounded-none border border-primary/20 bg-muted flex flex-col items-center justify-center p-8 ${cin()}`}
                style={{ transitionDelay: "400ms" }}
              >
                {/* Bot avatar */}
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-none border-2 border-primary/30 bg-primary/5 flex items-center justify-center">
                    <Bot className="w-16 h-16 text-primary" />
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 border-2 border-primary/20 rounded-none animate-ping" style={{ animationDuration: '2.5s' }} />
                  {/* Status dot */}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center border-2 border-background">
                    <Zap className="w-3 h-3 text-background" />
                  </div>
                </div>

                <p className="font-heading text-lg font-bold text-foreground mb-1">Always Online</p>
                <p className="text-xs text-muted-foreground text-center mb-6 max-w-[180px]">
                  Your AI workforce never sleeps, never calls in sick, never misses a beat.
                </p>

                {/* Stats */}
                <div className="w-full space-y-3">
                  <div className="flex items-center justify-between text-xs bg-background rounded-none px-3 py-2 border border-border">
                    <span className="text-muted-foreground">Uptime</span>
                    <span className="text-primary font-heading font-bold">99.9%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs bg-background rounded-none px-3 py-2 border border-border">
                    <span className="text-muted-foreground">Avg Response</span>
                    <span className="text-primary font-heading font-bold">&lt; 3 sec</span>
                  </div>
                  <div className="flex items-center justify-between text-xs bg-background rounded-none px-3 py-2 border border-border">
                    <span className="text-muted-foreground">Calls Handled</span>
                    <span className="text-primary font-heading font-bold">24/7</span>
                  </div>
                </div>
              </div>

              {/* Card 2 — Receptionist */}
              <div
                className={`bg-muted border border-border rounded-none p-6 sm:p-8 ${cin()}`}
                style={{ transitionDelay: "550ms" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-none bg-primary/10 border border-primary/20 flex items-center justify-center relative">
                    <Phone className="w-7 h-7 text-primary" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <Bot className="w-3 h-3 text-background" />
                    </div>
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-foreground">AI Employee #1</p>
                    <p className="text-sm text-primary font-semibold flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" /> The Receptionist
                    </p>
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8">
                  {receptionist.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[13px] leading-relaxed text-muted-foreground">
                      <Bot className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-[0.15em]">Today's Call Log</p>
                  <div className="space-y-2">
                    {receptionistMockCalls.map((call, i) => (
                      <div key={i} className="flex items-center justify-between text-xs bg-background rounded-none px-3 py-2">
                        <div className="flex items-center gap-2">
                          {call.type === "Inbound" ? (
                            <PhoneIncoming className="w-3 h-3 text-primary" />
                          ) : (
                            <PhoneOutgoing className="w-3 h-3 text-secondary" />
                          )}
                          <span className="text-foreground font-medium">{call.caller}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-muted-foreground">{call.time}</span>
                          <span className={`px-1.5 py-0.5 rounded-none text-[10px] font-semibold ${
                            call.status === "Booked" ? "bg-secondary/20 text-secondary" : "bg-primary/20 text-primary"
                          }`}>{call.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 3 — Follow-Up */}
              <div
                className={`rounded-none p-8 border-2 border-secondary bg-secondary/10 backdrop-blur-sm ${cin()}`}
                style={{ transitionDelay: "700ms" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-none bg-secondary/20 border border-secondary/30 flex items-center justify-center relative">
                    <MessageSquare className="w-7 h-7 text-secondary" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <BrainCircuit className="w-3 h-3 text-background" />
                    </div>
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-foreground">AI Employee #2</p>
                    <p className="text-sm text-secondary font-semibold flex items-center gap-1.5">
                      <BrainCircuit className="w-3.5 h-3.5" /> The Follow-Up Specialist
                    </p>
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8">
                  {followUp.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[13px] leading-relaxed text-muted-foreground">
                      <Bot className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-4">
                   <p className="text-xs text-muted-foreground mb-3 uppercase tracking-[0.15em]">Recent Follow-Ups</p>
                  <div className="space-y-2">
                    {followUpMockMessages.map((msg, i) => (
                      <div key={i} className="text-xs bg-muted rounded-none px-3 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-foreground font-medium">{msg.contact}</span>
                            <span className="text-muted-foreground">via {msg.channel}</span>
                          </div>
                          <span className={`px-1.5 py-0.5 rounded-none text-[10px] font-semibold ${
                            msg.status === "Replied" ? "bg-secondary/20 text-secondary" : "bg-muted text-muted-foreground"
                          }`}>{msg.status}</span>
                        </div>
                        <p className="text-muted-foreground truncate">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProtocolSection;
