import NavLink from "./NavLink";
import Link from "next/link";
export default function NavBar() {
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
          </li>
        </ul>
      </nav>
      <hr />
    </>
  );
}
