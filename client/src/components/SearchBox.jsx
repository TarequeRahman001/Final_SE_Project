import { Search } from "lucide-react";

export default function SearchBox({ value, onChange }) {
  return (
    <label className="flex h-10 items-center gap-2 rounded border border-[#e4e6de] bg-white px-3 text-[#898e84] sm:w-64">
      <Search size={16} />
      <input
        type="search"
        className="min-w-0 flex-1 bg-transparent text-xs text-[#17211a] outline-none"
        aria-label="Search gear"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Find your gear"
      />
    </label>
  );
}
