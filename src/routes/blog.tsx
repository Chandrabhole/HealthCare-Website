import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn } from "../components/ui-bits";
import { Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — MediStaff Solutions" },
      { name: "description", content: "Nursing career tips, healthcare staffing trends, and industry insights from MediStaff Solutions." },
      { property: "og:title", content: "Healthcare Staffing Blog" },
      { property: "og:description", content: "Career advice, industry updates, and staffing trends for healthcare professionals and facilities." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const posts = [
  { category: "Career Tips", title: "10 Tips for Your First Travel Nursing Assignment", excerpt: "From packing to paperwork — everything you need to know before your first contract.", date: "Mar 12, 2026", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80" },
  { category: "Industry Trends", title: "2026 Healthcare Staffing Outlook", excerpt: "Where nurse demand is heading and how facilities can prepare for the next surge.", date: "Feb 28, 2026", img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=800&q=80" },
  { category: "Nursing", title: "How to Choose the Right Specialty as a New RN", excerpt: "A practical guide for graduating nurses navigating their first specialty decision.", date: "Feb 14, 2026", img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80" },
  { category: "Employers", title: "Reducing Nurse Turnover: 5 Proven Strategies", excerpt: "How top-performing hospitals are cutting turnover by 30% with the right staffing mix.", date: "Feb 03, 2026", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80" },
  { category: "Career Tips", title: "Salary Guide: What RNs Really Earn in 2026", excerpt: "Regional pay breakdowns for ICU, ER, Med-Surg, L&D and more.", date: "Jan 22, 2026", img: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&w=800&q=80" },
  { category: "Industry Trends", title: "The Rise of Locum Tenens in Rural Health", excerpt: "Why locum physicians are becoming essential for community hospitals.", date: "Jan 08, 2026", img: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=800&q=80" },
];

function Blog() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Insights for healthcare careers & facilities"
        description="Career tips, industry analysis, and the latest staffing trends — updated weekly."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <FadeIn key={p.title} delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-2xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elegant transition">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={p.img}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {p.category}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-foreground leading-snug">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{p.date}</span>
                      <Link to="/blog" className="inline-flex items-center gap-1 font-semibold text-primary group-hover:gap-2 transition-all">
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
