import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import CategoryTabs from "../components/CategoryTabs.jsx";
import GearGrid from "../components/GearGrid.jsx";
import SearchBox from "../components/SearchBox.jsx";
import { Loaded, PageHeading } from "../components/ui.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { useFetch } from "../hooks/useFetch.js";
import { useTitle } from "../hooks/useTitle.js";

const PAGE_SIZE = 8;

export default function BrowsePage() {
  useTitle("Browse gear");
  // Filters live in the URL, so a search can be shared and the Back button works.
  const [params, setParams] = useSearchParams();
  const get = (key) => params.get(key) ?? "";
  const update = (changes) => {
    const next = new URLSearchParams(params);
    next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true });
  };

  const [query, setQuery] = useState(get("search"));
  const search = useDebounce(query);
  useEffect(() => {
    if (search !== get("search")) update({ search });
    // Only typing should trigger this, not the other filters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const request = new URLSearchParams({ limit: PAGE_SIZE });
  for (const key of ["search", "category", "maxPrice", "sort", "page"]) if (get(key)) request.set(key, get(key));
  const gear = useFetch(`/gear?${request}`);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      <PageHeading title="Browse gear" />
      <div className="border-b border-[#e5e7de] pb-4">
        <CategoryTabs value={get("category")} onChange={(category) => update({ category })} />
        <div className="flex flex-wrap gap-3">
          <SearchBox value={query} onChange={setQuery} />
          <select
            aria-label="Maximum price"
            className="select w-auto bg-white text-xs"
            value={get("maxPrice")}
            onChange={(event) => update({ maxPrice: event.target.value })}
          >
            <option value="">Any price</option>
            <option value="15">Up to $15 a day</option>
            <option value="25">Up to $25 a day</option>
            <option value="40">Up to $40 a day</option>
          </select>
          <select
            aria-label="Sort by"
            className="select w-auto bg-white text-xs"
            value={get("sort")}
            onChange={(event) => update({ sort: event.target.value })}
          >
            <option value="">Newest</option>
            <option value="rating">Top rated</option>
            <option value="price">Price: low to high</option>
            <option value="-price">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="mt-6">
        <Loaded state={gear}>
          {({ gear: items, page, pages, total }) => (
            <>
              <p className="mb-4 text-xs text-[#686e65]">
                {total} {total === 1 ? "item" : "items"}
              </p>
              <GearGrid items={items} loading={gear.loading} />
              {pages > 1 && (
                <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4 text-sm">
                  <button
                    className="btn btn-outline btn-sm"
                    disabled={page <= 1}
                    onClick={() => update({ page: String(page - 1) })}
                  >
                    Previous
                  </button>
                  <span>
                    Page {page} of {pages}
                  </span>
                  <button
                    className="btn btn-outline btn-sm"
                    disabled={page >= pages}
                    onClick={() => update({ page: String(page + 1) })}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </Loaded>
      </div>
    </div>
  );
}
