import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/PageHeader";
import { FadeIn } from "../components/ui-bits";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — MediStaff Solutions" },
      { name: "description", content: "Contact MediStaff Solutions — reach our team by phone, email, or online form. 24/7 support for facilities and clinicians." },
      { property: "og:title", content: "Contact MediStaff Solutions" },
      { property: "og:description", content: "Talk to a staffing specialist. 24/7 support for facilities and clinicians nationwide." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const info = [
  { icon: MapPin, title: "Office", value: "500 Healthcare Blvd, Suite 200, Austin, TX 78701" },
  { icon: Phone, title: "Phone", value: "(800) 555-1234" },
  { icon: Mail, title: "Email", value: "hello@medistaff.com" },
  { icon: Clock, title: "Hours", value: "Mon–Fri 8:00 AM – 8:00 PM CT · 24/7 On-Call" },
];

function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Whether you're hiring or looking for your next role — our team responds within one business hour."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <FadeIn>
            <ContactForm />
          </FadeIn>

          <FadeIn delay={0.15} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {info.map((i) => (
                <div key={i.title} className="rounded-2xl bg-card border border-border p-5 shadow-soft">
                  <span className="grid place-items-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
                    <i.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{i.title}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{i.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden border border-border shadow-soft">
              <iframe
                title="MediStaff Solutions office location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-97.7530%2C30.2600%2C-97.7300%2C30.2800&layer=mapnik"
                className="w-full h-80 border-0"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        toast.success("Message sent — we'll be in touch soon!");
      }}
      className="rounded-3xl bg-card border border-border shadow-elegant p-6 sm:p-8"
    >
      <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
      <p className="mt-1 text-sm text-muted-foreground">We reply within one business hour.</p>

      <div className="mt-6 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" name="name" required />
          <Field label="Email" name="email" type="email" required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone" name="phone" type="tel" />
          <Field label="Subject" name="subject" />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">Message<span className="text-destructive">*</span></label>
          <textarea
            id="message"
            required
            rows={5}
            maxLength={1000}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="How can we help?"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold shadow-soft hover:bg-primary/90 transition"
        >
          {sent ? "Message sent!" : "Send Message"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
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
        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
