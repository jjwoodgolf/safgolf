import { ArrowUpRight } from "lucide-react";

export const RECRUITING_COACH_URL = "https://golfrecruitingcoach.com/";

const steps = [
  { title: "Assess fit", text: "Be honest about scores, academics and the level of program that suits you." },
  { title: "Build a school list", text: "Research a balanced range of programs, divisions and campuses." },
  { title: "Create a resume and video", text: "Put results, academics and a clear swing video in one place." },
  { title: "Contact coaches", text: "Send short, personal introductions and follow up with updates." },
  { title: "Plan tournaments and visits", text: "Choose events and campus visits where coaches can see you." },
  { title: "Compare opportunities", text: "Weigh academics, roster fit, cost and aid before deciding." },
];

const PlaybookCTA = ({ compact = false }: { compact?: boolean }) => (
  <section className="section-padding bg-muted">
    <div className="container-custom grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5 min-w-0">
        <p className="eyebrow mb-4">College recruiting</p>
        <h2 className="font-display text-3xl md:text-4xl leading-tight text-foreground">
          A clear plan for college golf.
        </h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          JJ Wood's College Recruiting Playbook walks families through the process step by step, with templates and
          coaching guidance at every stage — from an honest assessment of fit to comparing real opportunities.
        </p>
        {!compact && (
          <div className="mt-5">
            <a
              href={RECRUITING_COACH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
            >
              More at GolfRecruitingCoach.com <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
      <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-border border border-border rounded-sm overflow-hidden">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-background p-6">
            <span className="font-display text-2xl text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 font-semibold text-foreground font-body">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default PlaybookCTA;
