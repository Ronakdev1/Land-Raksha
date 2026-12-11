import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <div className={centered ? "flex justify-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2
        className={`mt-5 font-serif text-3xl leading-[1.12] md:text-[2.75rem] ${
          tone === "light" ? "text-deep-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${tone === "light" ? "text-deep-foreground/70" : "text-muted-foreground"}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}
