import { useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Home from "../assets/icons/ui/home.png";
import Mail from "../assets/icons/ui/mail.png";
import Inventory from "../assets/icons/ui/inventory.png";
import Wish from "../assets/icons/ui/wish.png";
import Boss from "../assets/icons/ui/boss.png";
import Search from "../assets/icons/ui/search.png";
import Profile from "../assets/icons/ui/profile.png";

const navItems = [
  { label: "Mail", icon: Mail, path: "/mail" },
  { label: "Collection", icon: Inventory, path: "/collection" },
  { label: "Wish", icon: Wish, path: "/wish" },
  { label: "Bosses", icon: Boss, path: "/bosses" },
  { label: "Search", icon: Search, path: "/search" },
  { label: "Profile", icon: Profile, path: "/profile" },
];

const linkClasses =
  "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

export default function Navbar() {
  const { key } = useLocation();
  const [openLocation, setOpenLocation] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuOpen = openLocation === key;

  return (
    <header className="relative z-10 bg-slate-950/85 text-white shadow-md backdrop-blur-sm">
      <div
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 py-2 sm:px-6 lg:px-8"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setOpenLocation(null);
            menuButton.current?.focus();
          }
        }}
      >
        <NavLink
          to="/"
          end
          className={linkClasses}
          onClick={() => setOpenLocation(null)}
        >
          <img src={Home} alt="Home" className="size-6 shrink-0 object-contain" />
        </NavLink>

        <button
          ref={menuButton}
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`${linkClasses} cursor-pointer md:hidden`}
          onClick={() => setOpenLocation(menuOpen ? null : key)}
        >
          <span aria-hidden="true" className="flex w-5 flex-col gap-1">
            <span className={`h-0.5 rounded bg-current ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 rounded bg-current ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 rounded bg-current ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-1 pb-1 pt-2 md:flex md:w-auto md:flex-row md:items-center md:p-0`}
        >
          {navItems.map(({ label, icon, path }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpenLocation(null)}
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? "bg-white/20" : ""}`
              }
            >
              <img src={icon} alt="" className="size-6 shrink-0 object-contain" />
              <span className="md:sr-only lg:not-sr-only">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
