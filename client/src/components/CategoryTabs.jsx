import { useFetch } from "../hooks/useFetch.js";

export default function CategoryTabs({ value, onChange }) {
  const { data } = useFetch("/categories");
  const categories = [{ slug: "", name: "All gear" }, ...(data?.categories ?? [])];
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-3 scrollbar-none">
      {categories.map(({ slug, name }) => (
        <button
          className={`btn btn-sm shrink-0 rounded-md border-transparent text-[11px] ${value === slug ? "bg-[#17211a] text-white hover:bg-[#2a382c]" : "bg-transparent text-[#70766e] hover:border-[#d6d9d0]"}`}
          key={slug}
          aria-pressed={value === slug}
          onClick={() => onChange(slug)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
