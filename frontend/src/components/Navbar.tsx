import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Collection", path: "/collection" },
  { label: "Wish", path: "/wish" },
  { label: "Boss Battles", path: "/bosses" },
  { label: "Profile", path: "/profile" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="logo">
        Jokemon
      </NavLink>

      <nav className="nav-links">
        {navItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
