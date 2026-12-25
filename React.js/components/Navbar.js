"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: "Home" },
    { href: "/subjects", label: "Subjects" },
    { href: "/practice", label: "Practice" },
    { href: "/quiz", label: "Quiz" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/login", label: "Login" },
  ];
  return (
    <nav className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-600 text-white px-4 py-3 shadow-lg">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-xl tracking-wide">🎓 QuizPlatform</Link>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>☰</button>
        <ul className={`${open ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-2 md:gap-4 absolute md:static top-14 left-0 w-full md:w-auto bg-purple-700 md:bg-transparent p-4 md:p-0 z-10`}>
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-amber-300 hover:underline block py-1 transition-colors duration-200" onClick={() => setOpen(false)}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
