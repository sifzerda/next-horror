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
      className="w-full bg-black text-white p-4 z-10 flex flex-col items-center gap-4 sm:w-64 sm:h-screen sm:fixed sm:top-0 sm:left-0 sm:items-start sm:pt-28 sm:border-r-2 sm:border-borderblue">
      <nav className="w-full">
        <ul className="flex flex-col items-center gap-4 sm:items-start sm:pl-6 sm:mt-6">
          {SIDEBAR_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`hover:text-red-500 ${pathname === href ? 'underline font-semibold' : ''}`}>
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

