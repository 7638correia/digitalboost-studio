import Link from "next/link";
import { Magnetic } from "./Magnetic";
import { Arrow } from "./Arrow";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  magnetic?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
  className?: string;
  cursor?: string;
};

export function Button({ href, children, variant = "primary", size = "md", magnetic = true, external, icon, className = "", cursor }: Props) {
  const cls = `btn btn-${variant} ${size === "lg" ? "btn-lg" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon ?? <Arrow />}
    </>
  );
  const el = external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" data-cursor={cursor}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} data-cursor={cursor}>
      {inner}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
