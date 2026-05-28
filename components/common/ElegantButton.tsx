import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ElegantButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "cgw" | "gold";
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

/**
 * The signature luxury button used across the site.
 * Follows strict brand guidelines — generous padding, uppercase tracking, refined hover.
 */
export function ElegantButton({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  external = false,
}: ElegantButtonProps) {
  const base = "btn-luxury";

  const variants = {
    primary: "",
    outline: "btn-luxury-outline",
    cgw: "btn-cgw",
    gold: "bg-[var(--cb-gold)] text-[var(--cb-navy)] border-[var(--cb-gold)] hover:bg-[var(--cb-gold-dark)] hover:text-white",
  };

  const classes = cn(base, variants[variant], className);

  const content = (
    <>
      {children}
      <ArrowRight className="w-3.5 h-3.5 ml-1 -mr-1 opacity-80" />
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
