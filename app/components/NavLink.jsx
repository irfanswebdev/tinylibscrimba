"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function NavLink({ children, href }) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);
  return (
    <Link className={`${isActive && "text-blue-700"}`} href={href}>
      {children}
    </Link>
  );
}
