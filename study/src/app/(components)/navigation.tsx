"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type Links = {
  path: string;
  name: string;
};

export function Navigation({ links }: { links: Links[] }) {
  const pathname = usePathname();

  function isActive(path: string) {
    // a home só fica ativa no "/" exato; as outras também em subrotas (ex: /tasks/123)
    return path === pathname 
  }

  return (
    <nav>
      <ul>
        {links.map((link) => (
          <li key={link.path}>
            <Link
              href={link.path}
              className={isActive(link.path) ? "text-gray-600" : "text-white"}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}