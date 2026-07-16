import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn, SectionHeading } from "../components/ui-bits";
import { Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — MediStaff Solutions" },
      { name: "description", content: "Read reviews from healthcare facilities and clinicians about their experience with MediStaff Solutions." },
      { property: "og:title", content: "Testimonials & Reviews" },
      { property: "og:description", content: "See what facilities and clinicians say about working with MediStaff Solutions." },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

const client = [
  { quote: "MediStaff filled our critical ICU shifts in less than a week. Every nurse arrived credentialed, on time, and ready to work.", name: "Dr. Sarah Chen", role: "CNO, St. Mary's Regional", rating: 5 },
  { quote: "Best staffing partner we've worked with in a decade. Their recruiters actually understand medicine.", name: "Amanda Rivera", role: "VP HR, Coastal Health", rating: 5 },
  { quote: "Response time on urgent requests is unmatched. Highly recommended.", name: "Robert Kim", role: "Director of Nursing", rating: 5 },
];

const candidate = [
  { quote: "As a travel nurse, I've never had a smoother experience. Housing and payroll were seamless.", name: "Marcus Johnson, RN", role: "Travel Nurse, ICU", rating: 5 },
  { quote: "My recruiter genuinely cared about finding the right assignment for me — not just any job.", name: "Jessica Wu, RN", role: "L&D Travel Nurse", rating: 5 },
  { quote: "Weekly pay, day-one benefits, great housing. MediStaff is the real deal.", name: "David Martinez, RT", role: "Respiratory Therapist", rating: 5 },
];

function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="Trusted by facilities. Loved by clinicians."
        description="Over 1,200 five-star reviews from healthcare leaders and professionals."
      />

      <Section eyebrow="Client Reviews" title="From healthcare facilities" items={client} />
      <div className="bg-muted/40">
        <Section eyebrow="Candidate Reviews" title="From clinicians on assignment" items={candidate} />
      </div>
    </>
  );
}

function Section({ eyebrow, title, items }: { eyebrow: string; title: string; items: typeof client }) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.08}>
              <figure className="h-full rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-elegant transition">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="mt-4 text-sm text-foreground leading-relaxed">"{t.quote}"</blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
