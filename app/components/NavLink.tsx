import Link from "next/link";
import type { NavLinkProps } from "../types";

export default function NavLink({ href, children, isActive }: NavLinkProps) {
  return (
    <li className="text-sm uppercase">
      <Link
        className={`px-4 py-2  transition-colors rounded-md cursor-pointer hover:text-accent ${
          isActive ? "text-accent" : "text-muted"
        }`}
        href={href}
      >
        {children}
      </Link>
    </li>
  );
}
