import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn, SectionHeading } from "../components/ui-bits";
import { Target, Eye, Heart, Award, ShieldCheck, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MediStaff Solutions" },
      { name: "description", content: "Learn about MediStaff Solutions — our mission, vision, values, leadership, and healthcare industry certifications." },
      { property: "og:title", content: "About MediStaff Solutions" },
      { property: "og:description", content: "Our story, mission, and the team behind America's trusted healthcare staffing partner." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Target, title: "Mission", desc: "To connect exceptional healthcare talent with the facilities and patients who need them most — on time, every time." },
  { icon: Eye, title: "Vision", desc: "A future where no shift goes unfilled and every patient receives world-class care." },
  { icon: Heart, title: "Values", desc: "Integrity, urgency, and clinician-first thinking guide every placement we make." },
];

const leaders = [
  { name: "Dr. Elena Ramirez", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80" },
  { name: "Michael O'Brien", role: "Chief Operating Officer", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
  { name: "Priya Sharma", role: "VP of Clinical Recruiting", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "James Whitaker", role: "Chief Medical Officer", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80" },
];

const certs = ["Joint Commission Certified", "NALTO Member", "SIA Best Staffing Firms", "HIPAA Compliant", "Great Place to Work"];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Fifteen years of trusted healthcare staffing"
        description="MediStaff Solutions was founded in 2009 by clinicians who believed staffing could be smarter, faster, and more human."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <img
              src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1000&q=80"
              alt="Founding team"
              className="rounded-3xl shadow-elegant object-cover h-[460px] w-full"
              loading="lazy"
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <SectionHeading eyebrow="Our Story" title="Built by clinicians, for clinicians" center={false} />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              What started as a small ICU nurse network in Austin has grown into a
              nationwide staffing partner supporting 120+ hospitals across all 50 states.
              Our founders — an ICU nurse and a hospitalist — built MediStaff to solve
              the frustrations they experienced firsthand: slow credentialing, poor
              communication, and one-size-fits-all placements.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Today, we combine industry-leading technology with human recruiters who
              actually understand medicine, delivering staffing outcomes that keep
              clinicians happy and facilities fully staffed.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What we stand for" title="Mission, Vision & Values" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-card border border-border p-6 shadow-soft">
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Leadership" title="Meet the team leading MediStaff" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((l, i) => (
              <FadeIn key={l.name} delay={i * 0.06}>
                <div className="rounded-2xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={l.img}
                      alt={l.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-semibold text-foreground">{l.name}</p>
                    <p className="text-sm text-muted-foreground">{l.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Certifications" title="Credentials & compliance" />
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {certs.map((c, i) => (
              <FadeIn key={c} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-full bg-card border border-border px-5 py-3 shadow-soft">
                  <ShieldCheck className="h-5 w-5 text-success" />
                  <span className="text-sm font-semibold text-foreground">{c}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
