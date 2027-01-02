import Link from "next/link";

const links = [["Home", "/"], ["About", "/about"], ["Dashboard", "/dashboard"], ["Login", "/login"]];

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 px-6 py-4 text-white">
      <Link href="/" className="text-lg font-bold">PhishGuard AI</Link>
      <div className="flex flex-wrap gap-4">
        {links.map(([name, href]) => (
          <Link key={href} href={href} className="hover:text-sky-300">{name}</Link>
        ))}
      </div>
    </nav>
  );
}
