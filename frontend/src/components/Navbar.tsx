import { NavLink } from "react-router-dom";
import Home from "../assets/icons/ui/home.png";
import Mail from "../assets/icons/ui/mail.png";
import Inventory from "../assets/icons/ui/inventory.png";
import Wish from "../assets/icons/ui/wish.png";
import Boss from "../assets/icons/ui/boss.png";
import Search from "../assets/icons/ui/search.png";
import Profile from "../assets/icons/ui/profile.png";

const navItems = [
  { label: Mail, path: "/mail" },
  { label: Inventory, path: "/collection" },
  { label: Wish, path: "/wish" },
  { label: Boss, path: "/bosses" },
  { label: Search, path: "/search" },
  { label: Profile, path: "/profile" },
];

export default function Navbar() {
  return (
    <header className="navbar sticky top-0 z-50 bg-white/0 backdrop-blur-xs">
      <NavLink to="/" className="nav-link">
        <img src={Home} alt="Home" className="w-6 h-6 object-contain shrink-0 block" />
      </NavLink>

      <nav className="nav-links flex item-center gap=4">
        {navItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <img src={label} alt={path} className="w-6 h-6 object-contain shrink-0 block"/>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
