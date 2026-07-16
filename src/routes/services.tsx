import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn } from "../components/ui-bits";
import {
  Plane, Stethoscope, HeartPulse, Activity, UserRound, Briefcase,
  Clock, Users, MapPin, Building2, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MediStaff Solutions" },
      { name: "description", content: "Explore MediStaff staffing services: travel nursing, locum tenens, permanent placement, per diem, allied health, and more." },
      { property: "og:title", content: "Healthcare Staffing Services" },
      { property: "og:description", content: "Travel nursing, physicians, allied health, per diem, permanent placement — every specialty, every shift." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  { icon: Plane, title: "Travel Nursing", desc: "13-week assignments nationwide with housing, licensing, and travel handled for you." },
  { icon: HeartPulse, title: "Registered Nurses", desc: "RNs across every specialty — ICU, ER, Med-Surg, L&D, PACU, OR and more." },
  { icon: Activity, title: "Licensed Practical Nurses", desc: "LPNs and LVNs for long-term care, clinics, and rehabilitation facilities." },
  { icon: UserRound, title: "Certified Nursing Assistants", desc: "CNAs credentialed and ready for hospital, LTC, and home health placements." },
  { icon: Stethoscope, title: "Allied Health Professionals", desc: "Respiratory, radiology, lab, PT, OT, and pharmacy talent on demand." },
  { icon: Users, title: "Physicians", desc: "Board-certified MDs and DOs for permanent, contract, and interim leadership." },
  { icon: MapPin, title: "Locum Tenens", desc: "Short-term physician coverage — credentialed and deployed in days, not weeks." },
  { icon: Briefcase, title: "Permanent Placement", desc: "Retained and contingent search for clinical and executive healthcare roles." },
  { icon: Building2, title: "Temporary Staffing", desc: "Flexible contracts to bridge staffing gaps, leaves, and census surges." },
  { icon: Clock, title: "Per Diem Staffing", desc: "On-demand shift coverage with mobile scheduling and instant confirmations." },
];

function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Every specialty. Every shift. Every state."
        description="MediStaff Solutions delivers end-to-end healthcare workforce solutions for facilities of every size."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 3) * 0.08}>
                <div className="group h-full rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
                  <span className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-soft">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                  <Link
                    to="/contact"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
                  >
                    Request talent <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
