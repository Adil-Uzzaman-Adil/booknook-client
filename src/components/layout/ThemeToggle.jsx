"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa6";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-10 w-10" />;
  const dark = theme === "coffee";
  return (
    <button aria-label="Toggle theme" className="btn btn-ghost btn-circle"
      onClick={() => setTheme(dark ? "caramellatte" : "coffee")}>
      {dark ? <FaSun /> : <FaMoon />}
    </button>
  );
}