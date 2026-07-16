import type { ReactNode } from "react";
import { FadeIn } from "./ui-bits";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-background">
      <div className="absolute inset-0 opacity-40" aria-hidden style={{
        backgroundImage: "radial-gradient(circle at 20% 0%, oklch(0.65 0.16 245 / 0.25) 0%, transparent 50%)"
      }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <FadeIn className="max-w-3xl">
          {eyebrow && (
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-4 font-display font-extrabold text-4xl sm:text-5xl text-foreground">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-lg text-muted-foreground">{description}</p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </FadeIn>
      </div>
    </section>
  );
}
