"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-purple-600 text-white p-4">
      <div className="container mx-auto flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}