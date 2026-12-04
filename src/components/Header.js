'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import useAuth, { setToken } from "@/hooks/useAuth";
import { getArticle } from "@/utils/articles.mjs";

function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isLoggedIn = !!useAuth();

  const handleLogout = () => {
    setToken(null);
    router.push('/');
  };

  // Base links
  const links = [
    { href: '/', label: getArticle('/').title },
    { href: '/contact', label: getArticle('/contact').title },
    { href: 'https://fictionmap.vercel.app', label: 'Fiction Map' },
  ];

  if (isLoggedIn) {
    links.push({ href: '#', label: 'Logout', onClick: handleLogout });
  } else {
    links.push(
      { href: '/signup', label: 'Signup' },
      { href: '/login', label: 'Login' }
    );
  }

  return (
    <header className="w-full z-50 bg-black border-b border-gray-900 shadow-lg min-h-20 py-3 flex flex-col lg:flex-row flex-wrap gap-3 justify-between items-center px-4 sm:pl-64 relative overflow-hidden">

      {/* Animated fog/gradient behind header */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-b from-black via-transparent to-black opacity-20 animate-fade-slow"></div>
      </div>

      {/* Left: Logo + Site Name */}
      <div className="flex items-center gap-3 z-10">
        <div className="relative h-12 w-12">
          <Image
            src="/vercel.svg"
            alt="Site Logo"
            fill
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
        <span className="text-2xl sm:text-3xl font-extrabold font-serif uppercase tracking-widest text-red-700 drop-shadow-[0_0_8px_rgba(255,0,0,0.7)] flicker glow-hover">
          Horror Map
        </span>
      </div>

      <form action="/search" onSubmit={event => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("q") || "").trim();
        if (query) router.push(`/search?q=${encodeURIComponent(query)}`);
      }} className="flex gap-2 z-10 max-w-full">
        <input name="q" aria-label="Search by keyword" placeholder="Search by keyword..." type="search" required className="min-w-0 w-44 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white" />
        <button type="submit" className="border border-gray-700 rounded px-2 py-1 text-red-400 hover:text-red-300">Search</button>
      </form>

      {/* Right: Navigation */}
      <nav className="flex flex-wrap justify-center gap-2 z-10">
        {links.map(({ href, label, onClick }) => (
          onClick ? (
            <button
              key={label}
              onClick={onClick}
              className="uppercase tracking-widest font-serif text-gray-400 hover:text-red-600 flicker glow-hover transition px-2 py-1 rounded border border-gray-700"
            >
              {label}
            </button>
          ) : (
            <Link
              key={label}
              href={href}
              className={`uppercase tracking-widest font-serif text-gray-400 hover:text-red-600 flicker glow-hover transition px-2 py-1 rounded border border-gray-700 ${pathname === href ? 'underline font-semibold' : ''}`}
            >
              {label}
            </Link>
          )
        ))}
      </nav>

    </header>
  );
}

export default Header;