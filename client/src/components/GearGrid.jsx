import GearCard from "./GearCard.jsx";

export default function GearGrid({ items, loading = false }) {
  if (!items.length) {
    return <p className="py-6 text-sm text-[#727870]">No gear found. Try a different search.</p>;
  }
  return (
    <div
      aria-busy={loading}
      className={`grid grid-cols-2 gap-x-3 gap-y-3 transition-opacity sm:grid-cols-3 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-4 ${loading ? "opacity-50" : ""}`}
    >
      {items.map((item) => (
        <GearCard key={item.id} item={item} />
      ))}
    </div>
  );
}
