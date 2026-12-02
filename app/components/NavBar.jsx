import NavLink from "./NavLink";

export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink href="/books">Books</NavLink>
        </li>
        <li>
          <NavLink href="/about">About</NavLink>
        </li>
      </ul>
    </nav>
  );
}
