import { Link, useLocation, useNavigate } from "react-router";
import { ArrowUpRight, Heart } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { useFavorites } from "../hooks/useFavorites.js";
import { money } from "../lib/format.js";
import { Rating } from "./ui.jsx";

export default function GearCard({ item }) {
  const { status } = useAuth();
  const { ids, toggle } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();
  const saved = ids.has(item.id);

  const handleSave = () => {
    if (status === "authenticated") toggle(item.id);
    else navigate("/login", { state: { from: location.pathname + location.search } });
  };

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[1.12/1] overflow-hidden rounded-md bg-[#e5e7df]">
        <Link to={`/gear/${item.slug}`} tabIndex={-1} aria-hidden="true">
          <img
            className="size-full object-cover transition duration-500 group-hover:scale-105"
            src={item.image}
            alt=""
            loading="lazy"
          />
        </Link>
        {item.tag && (
          <span className="absolute left-2.5 top-2.5 rounded-sm bg-[#f7f7f2]/95 px-2 py-1.5 text-[8px] font-bold tracking-wider">
            {item.tag}
          </span>
        )}
        <button
          className={`btn btn-circle btn-xs absolute right-2.5 top-2.5 border-0 bg-[#f7f7f2]/95 ${saved ? "text-[#bc583f]" : "text-[#17211a]"}`}
          onClick={handleSave}
          aria-pressed={saved}
          aria-label={`Save ${item.name}`}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
        <span className="pointer-events-none absolute bottom-2.5 left-3 text-xs text-white drop-shadow">
          <Rating average={item.ratingAverage} count={item.ratingCount} />
        </span>
      </div>
      <div className="py-3">
        <div className="flex items-center justify-between gap-1">
          <span className="text-[9px] font-bold text-[#81913b]">{item.category?.name}</span>
          <span className="hidden truncate text-[9px] text-[#92968f] sm:block">{item.detail}</span>
        </div>
        <h3 className="mb-3 mt-1.5 min-h-7 font-[Manrope,sans-serif] text-sm font-bold tracking-tight">
          <Link className="hover:underline" to={`/gear/${item.slug}`}>
            {item.name}
          </Link>
        </h3>
        <div className="flex items-center justify-between border-t border-[#e5e7de] pt-2.5">
          <p>
            <strong className="text-sm">{money(item.pricePerDay)}</strong>
            <span className="text-[10px] text-[#777e75]"> / day</span>
          </p>
          <Link
            to={`/gear/${item.slug}`}
            aria-label={`View ${item.name}`}
            className="btn btn-circle btn-ghost btn-xs border border-[#e2e4db]"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
