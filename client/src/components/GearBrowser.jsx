import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useDebounce } from "../hooks/useDebounce.js";
import { useFetch } from "../hooks/useFetch.js";
import CategoryTabs from "./CategoryTabs.jsx";
import GearGrid from "./GearGrid.jsx";
import SearchBox from "./SearchBox.jsx";
import { Loaded } from "./ui.jsx";

export default function GearBrowser() {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const search = useDebounce(query);
  const gear = useFetch(`/gear?${new URLSearchParams({ category, search, limit: 12 })}`);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24" id="browse">
      <div className="flex items-end justify-between">
        <div>
          <div className="mb-3 text-[10px] font-bold tracking-[0.14em] text-[#777e71]">YOUR NEXT FAVORITE THING</div>
          <h2 className="font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.055em] sm:text-4xl">
            Borrow the good stuff.
          </h2>
          <p className="mt-2 text-xs text-[#777e75] sm:text-sm">Big-adventure gear. Right when you need it.</p>
        </div>
        <Link
          className="hidden items-center gap-2 border-b border-[#b7bcb2] pb-1.5 text-xs font-bold sm:inline-flex"
          to="/gear"
        >
          All gear <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="mt-7 border-b border-[#e5e7de] pb-4">
        <CategoryTabs value={category} onChange={setCategory} />
        <SearchBox value={query} onChange={setQuery} />
      </div>
      <div className="mt-5">
        <Loaded state={gear}>{(data) => <GearGrid items={data.gear} loading={gear.loading} />}</Loaded>
      </div>
      <div className="mt-5 text-center sm:hidden">
        <Link className="btn btn-outline btn-sm" to="/gear">
          See all the gear <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
