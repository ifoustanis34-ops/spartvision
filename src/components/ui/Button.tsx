import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-sans text-[0.72rem] font-bold uppercase tracking-[0.24em] transition-[color,background-color,border-color,transform] duration-500 ease-[var(--ease-cine)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-flame text-ink hover:bg-paper",
  outline: "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  ghost: "text-paper hover:text-flame",
  dark: "bg-ink text-paper hover:bg-maroon",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: React.ReactNode };

type AsLink = Common & { href: string; external?: boolean } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, external, ...anchorProps } = rest as Omit<AsLink, keyof Common>;
    if (external || /^(https?:|tel:|mailto:)/.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<AsButton, keyof Common | "href">;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
