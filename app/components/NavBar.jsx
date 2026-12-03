"use client";
import NavLink from "./NavLink";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();
  return (
    <>
      <nav className="flex justify-between items-center w-full py-2 px-4">
        <div>
          <Link href="/">
            <img
              className="w-[80px] sm:w-[130px]"
              src="/tinylibrary-logo.png"
              alt="logo"
            />
          </Link>
        </div>
        <ul className="flex gap-2">
          <li>
            <NavLink href="/books">Books</NavLink>
          </li>
          <li>
            <NavLink href="/about">About</NavLink>
            {pathname.startsWith("/about") ? (
              <span>
                <NavLink href="/about/contact"> : Contact</NavLink>
              </span>
            ) : null}
          </li>
        </ul>
      </nav>
      <hr className="mb-5" />
    </>
  );
}
