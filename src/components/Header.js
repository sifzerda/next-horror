'use client';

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
    <header className="site-header">

      <Link href="/" className="site-brand">
        <span className="site-brand-name">Horror Map</span>
        <span className="site-brand-tagline">The craft of fear</span>
      </Link>

      <form action="/search" onSubmit={event => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("q") || "").trim();
        if (query) router.push(`/search?q=${encodeURIComponent(query)}`);
      }} className="site-search">
        <input name="q" aria-label="Search by keyword" placeholder="Search by keyword..." type="search" required className="field" />
        <button type="submit" className="action-button">Search</button>
      </form>

      {/* Right: Navigation */}
      <nav aria-label="Main navigation" className="header-nav">
        {links.map(({ href, label, onClick }) => (
          onClick ? (
            <button
              key={label}
              onClick={onClick}
              className="nav-link"
            >
              {label}
            </button>
          ) : (
            <Link
              key={label}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="nav-link"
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