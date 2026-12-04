// src/components/Sidebar.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SIDEBAR_LINKS } from '@/utils/articles.mjs';

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      role="complementary"
      className="article-sidebar">
      <nav aria-label="Article index">
        <h2 className="sidebar-label">Index</h2>
        <ul className="sidebar-links">
          {SIDEBAR_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="sidebar-link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;

