import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn, SectionHeading } from "../components/ui-bits";
import { CheckCircle2, ClipboardList, Users, Handshake, TrendingUp, Building2, Hospital, HeartPulse } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/employers")({
  head: () => ({
    meta: [
      { title: "Employers — MediStaff Solutions" },
      { name: "description", content: "Partner with MediStaff Solutions to hire vetted nurses, physicians, and allied health professionals. Request talent today." },
      { property: "og:title", content: "For Employers" },
      { property: "og:description", content: "Build your dream healthcare team with our staffing process, industry expertise, and 24/7 support." },
    ],
    links: [{ rel: "canonical", href: "/employers" }],
  }),
  component: Employers,
});

const steps = [
  { icon: ClipboardList, title: "1. Tell us your needs", desc: "Share role requirements, timelines, and facility details." },
  { icon: Users, title: "2. Meet vetted candidates", desc: "Receive a shortlist of pre-screened, credentialed clinicians in 48 hours." },
  { icon: Handshake, title: "3. Interview & select", desc: "Interview at your pace — we coordinate schedules and logistics." },
  { icon: TrendingUp, title: "4. Onboard & retain", desc: "We handle credentialing, compliance, and ongoing support." },
];

const benefits = [
  "Credentialed talent ready to work in as little as 48 hours",
  "Dedicated account manager for every partnership",
  "Transparent, all-inclusive pricing — no surprise fees",
  "Coverage across all 50 states and every specialty",
  "24/7 clinician support and issue resolution",
  "Custom workforce planning and analytics",
];

const industries = [
  { icon: Hospital, name: "Hospitals & Health Systems" },
  { icon: HeartPulse, name: "Ambulatory Clinics" },
  { icon: Building2, name: "Long-Term Care & SNFs" },
  { icon: Users, name: "Physician Groups" },
];

function Employers() {
  return (
    <>
      <PageHeader
        eyebrow="For Employers"
        title="Fully staff your facility — faster"
        description="Trusted by 120+ hospitals to fill critical clinical roles with vetted, credentialed professionals."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Process" title="A staffing process built for clinical urgency" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant transition">
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <FadeIn>
            <SectionHeading eyebrow="Why partner with us" title="Benefits for facilities" center={false} />
            <ul className="mt-8 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {industries.map((i) => (
                <div key={i.name} className="flex items-center gap-3 rounded-xl bg-card border border-border p-4">
                  <i.icon className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm font-semibold text-foreground">{i.name}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <HireStaffForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function HireStaffForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        toast.success("Request received — a specialist will reach out within 24 hours.");
      }}
      className="rounded-3xl bg-card border border-border shadow-elegant p-6 sm:p-8"
    >
      <h3 className="text-2xl font-bold text-foreground">Request Talent</h3>
      <p className="mt-1 text-sm text-muted-foreground">Tell us what you need — we'll respond within 24 hours.</p>

      <div className="mt-6 grid gap-4">
        <Field label="Facility Name" name="facility" required />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Contact Name" name="name" required />
          <Field label="Work Email" name="email" type="email" required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone" name="phone" type="tel" />
          <Field label="City / State" name="location" />
        </div>
        <Field label="Specialty / Role Needed" name="role" placeholder="e.g. ICU RN, Hospitalist" />
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Additional Details</label>
          <textarea
            name="details"
            rows={4}
            maxLength={1000}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Shifts, timeline, headcount…"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold shadow-soft hover:bg-primary/90 transition"
        >
          {sent ? "Sent — thanks!" : "Request Talent"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", required, placeholder }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1">
        {label}{required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={200}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
