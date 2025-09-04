import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Portfolio neyla",
  description: "Website portfolio dengan Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gradient-to-br from-pink-100 via-white to-pink-200 text-gray-800">
        {/* Navbar */}
        <nav className="flex justify-center gap-6 py-4 bg-white shadow-md">
          <Link href="/about" className="text-pink-600 font-semibold hover:underline">About</Link>
          <Link href="/skill" className="text-pink-600 font-semibold hover:underline">Skill</Link>
          <Link href="/project" className="text-pink-600 font-semibold hover:underline">Project</Link>
          <Link href="/contact" className="text-pink-600 font-semibold hover:underline">Contact</Link>
        </nav>

        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}