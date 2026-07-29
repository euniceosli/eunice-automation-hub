import { type ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-10">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
      {children && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {children}
        </p>
      )}
    </Reveal>
  );
}
