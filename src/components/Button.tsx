import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}

const variants: Record<Variant, string> = {
  primary:
    "bg-rose text-white shadow-soft hover:bg-rose-dark hover:-translate-y-0.5",
  secondary:
    "bg-ink text-white shadow-soft hover:bg-gray-800 hover:-translate-y-0.5",
  outline:
    "border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-white hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-ink hover:bg-blush hover:-translate-y-0.5",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-medium transition-all duration-300";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
