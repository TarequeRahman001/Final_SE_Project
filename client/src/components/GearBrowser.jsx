import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import GearCard from "./GearCard.jsx";
import { gearCategories } from "../data/gear.js";

export default function GearBrowser({
  items,
  category,
  setCategory,
  query,
  setQuery,
}) {
  return (
    <section
      className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24"
      id="browse"
    >
      <div className="flex items-end justify-between">
        <div>
          <div className="mb-3 text-[10px] font-bold tracking-[0.14em] text-[#777e71]">
            YOUR NEXT FAVORITE THING
          </div>
          <h2 className="font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.055em] sm:text-4xl">
            Borrow the good stuff.
          </h2>
          <p className="mt-2 text-xs text-[#777e75] sm:text-sm">
            Big-adventure gear. Right when you need it.
          </p>
        </div>
        <a
          className="hidden items-center gap-2 border-b border-[#b7bcb2] pb-1.5 text-xs font-bold sm:inline-flex"
          href="#gear-grid"
        >
          All gear <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="mt-7 border-b border-[#e5e7de] pb-4">
        <div className="flex gap-1.5 overflow-x-auto pb-3 scrollbar-none">
          {gearCategories.map((item) => (
            <button
              className={`btn btn-sm shrink-0 rounded-md border-transparent text-[11px] ${category === item ? "bg-[#17211a] text-white hover:bg-[#2a382c]" : "bg-transparent text-[#70766e] hover:border-[#d6d9d0]"}`}
              key={item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex h-10 items-center gap-2 rounded border border-[#e4e6de] bg-white px-3 text-[#898e84] sm:hidden">
          <Search size={16} />
          <input
            className="min-w-0 flex-1 bg-transparent text-xs text-[#17211a] outline-none"
            aria-label="Search gear"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find your gear"
          />
        </label>
        <label className="hidden h-9 items-center gap-2 rounded border border-[#e4e6de] bg-white px-3 text-[#898e84] sm:flex sm:w-56">
          <Search size={16} />
          <input
            className="min-w-0 flex-1 bg-transparent text-xs text-[#17211a] outline-none"
            aria-label="Search gear"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find your gear"
          />
          <span className="rounded border border-[#e5e7de] px-1.5 py-1 text-[8px]">
            ⌘ K
          </span>
        </label>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-4">
        {items.length ? (
          items.map((item) => <GearCard key={item.id} item={item} />)
        ) : (
          <p className="col-span-full py-6 text-sm text-[#727870]">
            No gear found. Try a different search.
          </p>
        )}
      </div>
      <div className="mt-5 text-center sm:hidden">
        <a className="btn btn-outline btn-sm" href="#gear-grid">
          See all the gear <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
