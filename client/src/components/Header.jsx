import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useToast } from "../hooks/useToast.js";

const links = [
  { to: "/", label: "Home" },
  { to: "/gear", label: "Browse gear" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { status, logout } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    closeMenu();
    try {
      // Leave the protected page first, so the next login does not return to it.
      await navigate("/");
      await logout();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const account =
    status === "authenticated" ? (
      <>
        <Link className="text-sm font-semibold" to="/dashboard" onClick={closeMenu}>
          Dashboard
        </Link>
        <button className="btn btn-neutral btn-sm" onClick={handleLogout}>
          Log out
        </button>
      </>
    ) : (
      <>
        <Link className="text-sm font-semibold" to="/login" onClick={closeMenu}>
          Log in
        </Link>
        <Link className="btn btn-neutral btn-sm" to="/gear" onClick={closeMenu}>
          Find your gear <ArrowUpRight size={15} />
        </Link>
      </>
    );

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e9e1] bg-[#f7f7f2]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-17 max-w-7xl items-center justify-between px-5 md:h-19 md:px-8"
      >
        <Brand />
        <div
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-17 flex-col border-b border-[#e7e9e1] bg-[#f7f7f2] px-5 pb-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={closeMenu}
              className="border-b border-[#e7e9e1] py-3 text-sm text-[#5c625b] hover:text-[#17211a] md:border-0 md:py-0"
            >
              {label}
            </Link>
          ))}
          <div className="mt-3 flex items-center justify-between md:hidden">{account}</div>
        </div>
        <div className="hidden items-center gap-6 md:flex">{account}</div>
        <button
          className="btn btn-ghost btn-square btn-sm md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </header>
  );
}
