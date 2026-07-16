import { Link } from "@tanstack/react-router";
import { Stethoscope, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Testimonials", to: "/testimonials" },
      { label: "Blog", to: "/blog" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "For Facilities",
    links: [
      { label: "Hire Staff", to: "/employers" },
      { label: "Request Talent", to: "/employers" },
      { label: "Industries Served", to: "/employers" },
      { label: "Staffing Process", to: "/employers" },
    ],
  },
  {
    title: "For Professionals",
    links: [
      { label: "Browse Jobs", to: "/jobs" },
      { label: "Career Center", to: "/candidates" },
      { label: "Upload Resume", to: "/candidates" },
      { label: "FAQ", to: "/faq" },
    ],
  },
] as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-foreground text-background/90 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground">
                <Stethoscope className="h-5 w-5" />
              </span>
              <span className="font-display font-bold text-lg text-background">
                MediStaff Solutions
              </span>
            </Link>
            <p className="mt-4 text-sm text-background/70 max-w-sm">
              Connecting hospitals, clinics, and healthcare facilities with
              exceptional medical professionals nationwide.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubscribed(true);
              }}
              className="mt-6 flex gap-2 max-w-sm"
              aria-label="Newsletter signup"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 rounded-full bg-background/10 border border-background/20 px-4 py-2 text-sm placeholder:text-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {subscribed ? "Thanks!" : "Subscribe"}
              </button>
            </form>

            <div className="mt-6 flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social"
                  className="grid place-items-center h-9 w-9 rounded-full bg-background/10 hover:bg-primary transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-semibold text-background text-sm mb-4">{c.title}</h3>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-background/70 hover:text-primary-glow transition"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3 pt-8 border-t border-background/10 text-sm text-background/70">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 mt-0.5 text-primary-glow shrink-0" />
            <span>500 Healthcare Blvd, Suite 200, Austin, TX 78701</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary-glow shrink-0" />
            <a href="tel:+18005551234" className="hover:text-background">(800) 555-1234</a>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary-glow shrink-0" />
            <a href="mailto:hello@medistaff.com" className="hover:text-background">hello@medistaff.com</a>
          </div>
        </div>

        <p className="mt-8 text-xs text-background/50 text-center">
          © {new Date().getFullYear()} MediStaff Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
