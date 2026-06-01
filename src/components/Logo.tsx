import Link from "next/link";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "", light = false }: LogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors ${
          light
            ? "border-white/80 bg-white/10 text-white group-hover:bg-white/20"
            : "border-rose bg-blush text-rose group-hover:bg-rose group-hover:text-white"
        }`}
      >
        <span className="font-display text-sm font-bold tracking-tight">HHS</span>
      </div>
      <div className="hidden sm:block">
        <p
          className={`font-display text-lg font-semibold leading-tight ${
            light ? "text-white" : "text-ink"
          }`}
        >
          Harbour Hair
        </p>
        <p
          className={`text-xs tracking-widest uppercase ${
            light ? "text-white/70" : "text-ink-muted"
          }`}
        >
          Studio
        </p>
      </div>
    </Link>
  );
}
