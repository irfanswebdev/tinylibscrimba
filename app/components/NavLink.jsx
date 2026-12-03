"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function NavLink({ children, href }) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);
  return (
    <Link
      className={`${isActive && "text-orange-accent border-b border-b-orange-accent pb-3"}`}
      href={href}
    >
      {children}
    </Link>
  );
}
