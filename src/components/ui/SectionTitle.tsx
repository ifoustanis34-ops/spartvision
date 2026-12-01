import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

/** Titre de section éditorial : numéro, libellé, grand titre serif. */
export function SectionTitle({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  as: Heading = "h2",
  className,
}: Props) {
  const light = tone === "light";
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p
        className={cn(
          "eyebrow flex items-center gap-4",
          align === "center" && "justify-center",
          light ? "text-maroon" : "text-flame",
        )}
      >
        {index && <span className={light ? "text-ink/40" : "text-paper/40"}>{index}</span>}
        <span className="light-stroke !w-6 !h-[3px]" aria-hidden />
        {eyebrow}
      </p>
      <Heading
        className={cn(
          "display mt-6 text-[2.6rem] sm:text-6xl lg:text-7xl",
          light ? "text-ink" : "text-paper",
        )}
      >
        {title}
      </Heading>
      {subtitle && (
        <p
          className={cn(
            "mt-6 max-w-xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-ink/65" : "text-paper/65",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
