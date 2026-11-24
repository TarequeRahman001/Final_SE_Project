import { ArrowUpRight, Menu, Mountain, X } from "lucide-react";
import Brand from "./Brand.jsx";

export default function Header({ menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e7e9e1] bg-[#f7f7f2]/95 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-17 max-w-7xl items-center justify-between px-5 md:h-19 md:px-8"
        >
          <Brand />
          <div
            className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-17 flex-col gap-0 border-b border-[#e7e9e1] bg-[#f7f7f2] px-5 pb-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
          >
            <a
              className="border-b border-[#e7e9e1] py-3 text-sm font-semibold text-[#17211a] md:border-0 md:py-0"
              href="#home"
              onClick={closeMenu}
            >
              Home
            </a>
            <a
              className="border-b border-[#e7e9e1] py-3 text-sm text-[#5c625b] hover:text-[#17211a] md:border-0 md:py-0"
              href="#browse"
              onClick={closeMenu}
            >
              Browse gear
            </a>
            <a
              className="border-b border-[#e7e9e1] py-3 text-sm text-[#5c625b] hover:text-[#17211a] md:border-0 md:py-0"
              href="#about"
              onClick={closeMenu}
            >
              About
            </a>
            <a
              className="py-3 text-sm text-[#5c625b] hover:text-[#17211a] md:py-0"
              href="#contact"
              onClick={closeMenu}
            >
              Contact
            </a>
            <div className="mt-3 flex items-center justify-between md:hidden">
              <a className="text-sm font-semibold" href="#contact">
                Log in
              </a>
              <a className="btn btn-neutral btn-sm" href="#browse">
                Find your gear <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <a className="text-sm font-semibold" href="#contact">
              Log in
            </a>
            <a className="btn btn-neutral btn-sm" href="#browse">
              Find your gear <ArrowUpRight size={15} />
            </a>
          </div>
          <button
            className="btn btn-ghost btn-square btn-sm md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>
    </>
  );
}
