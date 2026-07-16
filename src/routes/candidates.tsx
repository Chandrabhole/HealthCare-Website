import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn, SectionHeading } from "../components/ui-bits";
import { CheckCircle2, Upload, DollarSign, GraduationCap, Heart, Plane, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/candidates")({
  head: () => ({
    meta: [
      { title: "For Candidates — MediStaff Solutions" },
      { name: "description", content: "Discover healthcare career opportunities with MediStaff Solutions. Upload your resume and unlock benefits from day one." },
      { property: "og:title", content: "Healthcare Careers" },
      { property: "og:description", content: "Travel, per diem, and permanent nursing and physician jobs with day-one benefits." },
    ],
    links: [{ rel: "canonical", href: "/candidates" }],
  }),
  component: Candidates,
});

const perks = [
  { icon: DollarSign, title: "Top pay packages", desc: "Weekly pay, tax-free stipends, and completion bonuses." },
  { icon: Heart, title: "Day-one benefits", desc: "Medical, dental, vision, and 401(k) from your first shift." },
  { icon: Plane, title: "Free travel & housing", desc: "Paid travel and private furnished housing on the road." },
  { icon: GraduationCap, title: "CEU reimbursement", desc: "Continuing education and license reimbursement." },
  { icon: Shield, title: "Malpractice coverage", desc: "Fully covered on every assignment, at no cost to you." },
  { icon: CheckCircle2, title: "Fast credentialing", desc: "Dedicated credentialing team gets you working in days." },
];

function Candidates() {
  return (
    <>
      <PageHeader
        eyebrow="For Candidates"
        title="Grow your healthcare career your way"
        description="Travel, per diem, permanent — thousands of nurses and physicians trust MediStaff for their next role."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Benefits" title="Why clinicians choose MediStaff" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <FadeIn key={p.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant transition">
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-success/10 text-success">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-bold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <FadeIn>
            <SectionHeading
              eyebrow="Apply today"
              title="Upload your resume — we'll do the rest"
              description="Our recruiters match your skills, license, and preferences with the best-fit assignments nationwide."
              center={false}
            />
            <div className="mt-8 space-y-3">
              {[
                "Weekly direct-deposit pay",
                "Assignments in all 50 states",
                "Personal recruiter & 24/7 support",
                "Extension & referral bonuses",
              ].map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-success mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{b}</span>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <ApplicationForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function ApplicationForm() {
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        toast.success("Application received — a recruiter will contact you shortly.");
      }}
      className="rounded-3xl bg-card border border-border shadow-elegant p-6 sm:p-8"
    >
      <h3 className="text-2xl font-bold text-foreground">Application</h3>
      <p className="mt-1 text-sm text-muted-foreground">Takes less than 2 minutes.</p>

      <div className="mt-6 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="First Name" name="first" required />
          <Field label="Last Name" name="last" required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone" name="phone" type="tel" required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Profession" name="prof" placeholder="RN, MD, RT…" required />
          <Field label="Years of Experience" name="years" type="number" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Resume Upload</label>
          <label className="flex items-center gap-3 rounded-xl border-2 border-dashed border-border bg-background px-4 py-6 cursor-pointer hover:border-primary transition">
            <Upload className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              {fileName || "Click to upload PDF, DOC, or DOCX (max 5MB)"}
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="sr-only"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            />
          </label>
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold shadow-soft hover:bg-primary/90 transition"
        >
          {sent ? "Application submitted!" : "Submit Application"}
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
