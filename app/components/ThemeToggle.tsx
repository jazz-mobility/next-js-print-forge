"use client";

import React from "react";
import { useTheme } from "../providers";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="px-3 py-2 border rounded"
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}
