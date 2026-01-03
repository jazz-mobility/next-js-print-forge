import type { PillProps } from "../types";

export default function Pill({ children }: PillProps) {
  return (
    <span
      className={`inline-block bg-transparent border border-border rounded-full px-3 py-1 text-sm text-text `}
    >
      {children}
    </span>
  );
}
