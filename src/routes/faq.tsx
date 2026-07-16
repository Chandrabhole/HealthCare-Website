import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn } from "../components/ui-bits";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MediStaff Solutions" },
      { name: "description", content: "Answers to common questions about MediStaff Solutions healthcare staffing services, pay, benefits, credentialing, and more." },
      { property: "og:title", content: "Frequently Asked Questions" },
      { property: "og:description", content: "Everything you need to know about working with or hiring through MediStaff Solutions." },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FAQ,
});

const faqs = [
  { q: "How quickly can MediStaff fill an open shift?", a: "For per diem and travel roles, most placements happen within 48–72 hours. Urgent shifts can often be filled same-day for existing partners." },
  { q: "What credentialing does MediStaff handle?", a: "We handle 100% of primary source verification, background checks, license verification, drug screening, and health documentation for every clinician." },
  { q: "Are benefits included from day one?", a: "Yes — medical, dental, vision, and 401(k) options are available starting your first day on assignment." },
  { q: "Do you place clinicians in all 50 states?", a: "Yes. MediStaff is licensed and operating nationwide, and we hold contracts with facilities in every state." },
  { q: "How does pay work for travel nurses?", a: "Travel nurses receive weekly direct-deposit pay, plus tax-free meal and housing stipends where applicable." },
  { q: "Do you offer permanent placement?", a: "Yes — we provide retained and contingent search for RN, physician, and leadership roles across the country." },
  { q: "What specialties do you cover?", a: "Every clinical specialty — ICU, ER, Med-Surg, L&D, PACU, OR, Cath Lab, allied health, physicians, and more." },
  { q: "Is malpractice coverage included?", a: "Yes. MediStaff provides comprehensive malpractice insurance on every assignment at no cost to the clinician." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Can't find your answer? Our team is here to help — reach us anytime."
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-3">
          {faqs.map((f, i) => (
            <FadeIn key={f.q} delay={i * 0.04}>
              <div className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span className="font-semibold text-foreground">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
