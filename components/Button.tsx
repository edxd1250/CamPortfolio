import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
};

const baseClasses =
  "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
  children,
}: ButtonProps) {
  const classes = cx(
    baseClasses,
    variant === "primary"
      ? "bg-accent text-white hover:bg-blue-600"
      : "border border-slate-200 text-navy hover:bg-slate-50",
    className
  );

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
