import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      <span className="spec inline-flex items-center gap-2 text-[0.7rem] text-signal">
        <span className="h-px w-6 bg-signal" />
        {eyebrow}
      </span>
      <h2 className="display text-[2.75rem] leading-[0.9] text-paper sm:text-6xl">{title}</h2>
      {lead ? <p className="text-base leading-relaxed text-steel sm:text-lg">{lead}</p> : null}
    </Reveal>
  );
}
