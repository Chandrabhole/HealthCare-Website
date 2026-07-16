import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type MouseEvent } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  HeartPulse,
  Star,
  Users,
  Building2,
  Stethoscope,
  Briefcase,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { Counter, FadeIn, SectionHeading } from "./ui-bits";

export function Hero() {
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });

  const handleHeroMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
    setHeroTilt({ x, y });
  };

  const resetHeroTilt = () => setHeroTilt({ x: 0, y: 0 });

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient opacity-95" aria-hidden />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0%, transparent 40%), radial-gradient(circle at 80% 60%, white 0%, transparent 40%)",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="hero-blob absolute left-[-6%] top-[8%] h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl"
          animate={{ x: [0, 18, 0], y: [0, -12, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-blob absolute right-[8%] top-[12%] h-44 w-44 rounded-full bg-white/15 blur-3xl"
          animate={{ x: [0, -12, 0], y: [0, 16, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.div
          className="hero-float absolute bottom-[18%] left-[8%] h-20 w-20 rounded-full border border-white/20 bg-white/10"
          animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-float absolute bottom-[12%] right-[16%] h-14 w-14 rounded-full bg-success/15"
          animate={{ y: [0, 10, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-28 sm:pb-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 backdrop-blur px-3 py-1 text-xs font-semibold"
            >
              <ShieldCheck className="h-4 w-4" /> Joint Commission Certified
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
            >
              Connecting Healthcare Facilities with{" "}
              <span className="bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                Exceptional Medical Professionals
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-5 text-lg text-white/85 max-w-xl"
            >
              From travel nursing to locum tenens and permanent placement,
              MediStaff Solutions delivers vetted, credentialed talent to
              hospitals, clinics, and nursing homes nationwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.div
                whileHover={{ y: -2, scale: 1.03, rotateX: 1.5, rotateY: -1.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <Link
                  to="/employers"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-6 py-3 text-sm font-semibold shadow-elegant hover:scale-[1.02] transition"
                >
                  Hire Healthcare Staff <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2, scale: 1.03, rotateX: 1.5, rotateY: -1.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-2 rounded-full bg-success text-success-foreground px-6 py-3 text-sm font-semibold shadow-elegant hover:scale-[1.02] transition"
                >
                  Find Healthcare Jobs <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-white/80 text-xs">
              {["HIPAA Compliant", "Joint Commission", "24/7 Support", "50 States"].map(
                (b) => (
                  <div key={b} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-200" />
                    <span>{b}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
            onMouseMove={handleHeroMove}
            onMouseLeave={resetHeroTilt}
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-elegant border border-white/30"
              style={{
                transform: `perspective(1200px) rotateX(${heroTilt.y * -1}deg) rotateY(${heroTilt.x}deg)`,
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
                alt="Healthcare team of medical professionals"
                className="w-full h-[420px] sm:h-[520px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-4 sm:-left-8 glass-card rounded-2xl p-4 shadow-elegant w-56"
            >
              <div className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-success" />
                <span className="text-xs font-semibold text-foreground">
                  Live Placements
                </span>
              </div>
              <p className="mt-1 text-2xl font-bold text-foreground">
                <Counter to={2450} />+
              </p>
              <p className="text-xs text-muted-foreground">
                Active professionals on assignment
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-4 -right-4 sm:-right-6 glass-card rounded-2xl p-4 shadow-elegant"
            >
              <div className="flex items-center gap-1 text-warning">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-1 text-sm font-semibold text-foreground">4.9/5 Rating</p>
              <p className="text-xs text-muted-foreground">1,200+ reviews</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const trustLogos = ["Cleveland Clinic", "Mayo Health", "Kaiser Group", "Ascension", "HCA", "AdventHealth"];

export function TrustBar() {
  return (
    <section className="py-10 bg-muted/50 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Trusted by leading healthcare organizations
        </p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {trustLogos.map((l) => (
            <div
              key={l}
              className="text-center font-display font-bold text-muted-foreground/70 text-sm sm:text-base tracking-tight"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stats = [
  { icon: Users, label: "Healthcare Professionals", value: 500, suffix: "+" },
  { icon: Building2, label: "Partner Hospitals", value: 120, suffix: "+" },
  { icon: HeartPulse, label: "Client Satisfaction", value: 98, suffix: "%" },
  { icon: Award, label: "Years of Experience", value: 15, suffix: "+" },
];

export function Stats() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.01, rotateX: 3, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl bg-card/80 border border-border/80 p-6 shadow-soft hover:shadow-elegant glass-card"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-success/6" />
                <span className="relative grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="relative mt-4 text-3xl sm:text-4xl font-bold text-foreground">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="relative mt-1 text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

const featuredServices = [
  {
    icon: HeartPulse,
    title: "Travel Nursing",
    desc: "13-week assignments across all 50 states with competitive pay packages.",
  },
  {
    icon: Stethoscope,
    title: "Locum Tenens",
    desc: "Short and long-term physician coverage for hospitals and clinics.",
  },
  {
    icon: Briefcase,
    title: "Permanent Placement",
    desc: "Retained and contingent search for hard-to-fill clinical roles.",
  },
  {
    icon: Clock,
    title: "Per Diem Staffing",
    desc: "On-demand shift coverage with fast credentialing and deployment.",
  },
];

export function FeaturedServices() {
  return (
    <section className="py-20 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Staffing solutions for every need"
          description="From single-shift coverage to enterprise workforce programs, we scale with you."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.01, rotateX: 3, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl bg-card/90 border border-border p-6 shadow-soft hover:shadow-elegant"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-success/6 opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="relative grid place-items-center h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-soft">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                <p className="relative mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <Link
                  to="/services"
                  className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyItems = [
  {
    icon: ShieldCheck,
    title: "Rigorous Credentialing",
    desc: "Multi-step verification, license checks, and background screening on every professional.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Dedicated account managers and after-hours support for facilities and clinicians.",
  },
  {
    icon: Award,
    title: "Award-Winning Team",
    desc: "Named a top 10 healthcare staffing firm by Staffing Industry Analysts.",
  },
  {
    icon: HeartPulse,
    title: "Clinician-First Culture",
    desc: "Competitive pay, benefits from day one, and career coaching for every nurse and MD.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <motion.div
              whileHover={{ y: -4, scale: 1.01, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1000&q=80"
                alt="Nurses collaborating in a hospital"
                className="rounded-3xl shadow-elegant object-cover h-[480px] w-full"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/8 via-transparent to-success/10" />
              <div className="absolute -bottom-6 -right-6 hidden sm:block glass-card rounded-2xl p-5 w-56 shadow-elegant">
                <p className="text-xs uppercase font-semibold text-primary">Response time</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  &lt;<Counter to={4} />h
                </p>
                <p className="text-xs text-muted-foreground">Average time-to-fill for urgent shifts</p>
              </div>
            </motion.div>
          </FadeIn>
          <div>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Healthcare staffing, done right"
              description="For 15+ years, MediStaff has partnered with the nation's most demanding facilities."
              center={false}
            />
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {whyItems.map((w, i) => (
                <FadeIn key={w.title} delay={i * 0.08}>
                  <div className="rounded-xl p-4 hover:bg-muted transition">
                    <span className="grid place-items-center h-10 w-10 rounded-lg bg-success/10 text-success">
                      <w.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-semibold text-foreground">{w.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{w.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "MediStaff filled our critical ICU shifts in less than a week. Every nurse arrived credentialed, on time, and ready to work.",
    name: "Dr. Sarah Chen",
    role: "Chief Nursing Officer, St. Mary's Regional",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "As a travel nurse, I've never had a smoother experience. Housing, licensing, and payroll are all handled seamlessly.",
    name: "Marcus Johnson, RN",
    role: "Travel Nurse, ICU",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Their recruiters actually understand medicine. We placed three hospitalists in a single quarter — retention has been excellent.",
    name: "Amanda Rivera",
    role: "VP HR, Coastal Health System",
    avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=200&q=80",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/40 to-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our partners say"
          description="Trusted by clinical leaders and beloved by clinicians."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <motion.figure
                whileHover={{ y: -6, scale: 1.01, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group h-full overflow-hidden rounded-2xl bg-card/90 border border-border p-6 shadow-soft hover:shadow-elegant"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm text-foreground leading-relaxed">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export const latestJobs = [
  {
    title: "ICU Registered Nurse",
    location: "Austin, TX",
    type: "Travel · 13 weeks",
    pay: "$2,850/wk",
    specialty: "ICU",
  },
  {
    title: "Emergency Room RN",
    location: "Denver, CO",
    type: "Contract",
    pay: "$3,100/wk",
    specialty: "ER",
  },
  {
    title: "Hospitalist Physician",
    location: "Phoenix, AZ",
    type: "Locum Tenens",
    pay: "$220/hr",
    specialty: "Internal Medicine",
  },
  {
    title: "CNA — Long Term Care",
    location: "Seattle, WA",
    type: "Per Diem",
    pay: "$32/hr",
    specialty: "LTC",
  },
];

export function LatestJobs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeading
            eyebrow="Latest Jobs"
            title="Featured healthcare openings"
            description="New assignments posted daily across all specialties and shifts."
            center={false}
          />
          <Link
            to="/jobs"
            className="text-sm font-semibold text-primary hover:underline"
          >
            View all jobs →
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {latestJobs.map((j, i) => (
            <FadeIn key={j.title} delay={i * 0.06}>
              <motion.article
                whileHover={{ y: -5, scale: 1.01, rotateX: 2, rotateY: -1 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="group rounded-2xl bg-card/90 border border-border p-5 sm:p-6 shadow-soft hover:shadow-elegant hover:border-primary/40"
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {j.specialty}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-foreground truncate">
                      {j.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {j.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {j.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-success">{j.pay}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Posted today</span>
                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all"
                  >
                    Apply now <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <motion.div
            whileHover={{ y: -2, scale: 1.01, rotateX: 1.5, rotateY: -1 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative overflow-hidden rounded-3xl hero-gradient shadow-elegant p-10 sm:p-14 text-white"
          >
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{ opacity: [0.2, 0.3, 0.2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{
                backgroundImage: "radial-gradient(circle at 30% 20%, white 0%, transparent 40%)",
              }}
              aria-hidden
            />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-6 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold">
                  Ready to build your dream healthcare team?
                </h2>
                <p className="mt-3 text-white/85 max-w-xl">
                  Talk to a staffing specialist today — get a workforce plan
                  tailored to your facility within 24 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-primary px-6 py-3 text-sm font-semibold shadow-elegant hover:scale-[1.02] transition"
                >
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/employers"
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 backdrop-blur px-6 py-3 text-sm font-semibold text-white hover:bg-white/25 transition"
                >
                  Request Talent
                </Link>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
