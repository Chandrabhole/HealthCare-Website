import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn } from "../components/ui-bits";
import { Search, MapPin, Clock, Briefcase, Filter } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Healthcare Jobs — MediStaff Solutions" },
      { name: "description", content: "Search hundreds of nursing, physician, and allied health jobs across the US. Travel, per diem, contract, and permanent openings." },
      { property: "og:title", content: "Find Healthcare Jobs" },
      { property: "og:description", content: "Browse the latest travel nursing, per diem, locum, and permanent healthcare openings." },
    ],
    links: [{ rel: "canonical", href: "/jobs" }],
  }),
  component: Jobs,
});

const jobs = [
  { title: "ICU Registered Nurse", specialty: "ICU", location: "Austin, TX", shift: "Nights", type: "Travel", pay: "$2,850/wk" },
  { title: "Emergency Room RN", specialty: "ER", location: "Denver, CO", shift: "Days", type: "Contract", pay: "$3,100/wk" },
  { title: "Hospitalist Physician", specialty: "Internal Medicine", location: "Phoenix, AZ", shift: "Rotating", type: "Locum", pay: "$220/hr" },
  { title: "CNA — Long Term Care", specialty: "LTC", location: "Seattle, WA", shift: "Days", type: "Per Diem", pay: "$32/hr" },
  { title: "L&D Registered Nurse", specialty: "L&D", location: "Miami, FL", shift: "Nights", type: "Travel", pay: "$2,650/wk" },
  { title: "Respiratory Therapist", specialty: "Allied", location: "Chicago, IL", shift: "Days", type: "Contract", pay: "$2,200/wk" },
  { title: "OR Surgical Tech", specialty: "OR", location: "Boston, MA", shift: "Days", type: "Permanent", pay: "$85,000/yr" },
  { title: "Med-Surg RN", specialty: "Med-Surg", location: "Atlanta, GA", shift: "Nights", type: "Travel", pay: "$2,400/wk" },
  { title: "Family Medicine Physician", specialty: "Family Medicine", location: "Portland, OR", shift: "Days", type: "Permanent", pay: "$260,000/yr" },
];

const specialties = ["All", ...Array.from(new Set(jobs.map((j) => j.specialty)))];
const shifts = ["All", "Days", "Nights", "Rotating"];
const types = ["All", "Travel", "Contract", "Locum", "Per Diem", "Permanent"];

function Jobs() {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [spec, setSpec] = useState("All");
  const [shift, setShift] = useState("All");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (q && !j.title.toLowerCase().includes(q.toLowerCase())) return false;
      if (loc && !j.location.toLowerCase().includes(loc.toLowerCase())) return false;
      if (spec !== "All" && j.specialty !== spec) return false;
      if (shift !== "All" && j.shift !== shift) return false;
      if (type !== "All" && j.type !== type) return false;
      return true;
    });
  }, [q, loc, spec, shift, type]);

  return (
    <>
      <PageHeader
        eyebrow="Healthcare Jobs"
        title="Your next healthcare role starts here"
        description="Browse hundreds of vetted openings from top hospitals and health systems."
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-2xl bg-card border border-border shadow-soft p-4 sm:p-6">
              <div className="grid gap-3 md:grid-cols-2">
                <label className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5">
                  <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                  <input
                    className="flex-1 min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    placeholder="Job title, keyword, specialty…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    aria-label="Search"
                  />
                </label>
                <label className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <input
                    className="flex-1 min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    placeholder="City, state or zip"
                    value={loc}
                    onChange={(e) => setLoc(e.target.value)}
                    aria-label="Location"
                  />
                </label>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <FilterSelect label="Specialty" value={spec} onChange={setSpec} options={specialties} />
                <FilterSelect label="Shift" value={shift} onChange={setShift} options={shifts} />
                <FilterSelect label="Job Type" value={type} onChange={setType} options={types} />
              </div>
            </div>
          </FadeIn>

          <p className="mt-8 text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {jobs.length} jobs
          </p>

          <div className="mt-4 grid gap-4">
            {filtered.map((j, i) => (
              <FadeIn key={j.title} delay={i * 0.04}>
                <article className="group rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-soft hover:shadow-elegant hover:border-primary/40 transition">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 items-start">
                    <div className="min-w-0">
                      <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        {j.specialty}
                      </span>
                      <h3 className="mt-2 text-lg font-bold text-foreground truncate">{j.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{j.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{j.shift}</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{j.type}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-success">{j.pay}</p>
                      <button className="mt-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-semibold hover:bg-primary/90 transition">
                        Apply now
                      </button>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
            {filtered.length === 0 && (
              <p className="text-center py-12 text-muted-foreground">No jobs match your filters.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterSelect({
  label, value, onChange, options,
}: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
