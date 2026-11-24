import { useState } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
export default function GearCard({ item }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[1.12/1] overflow-hidden rounded-md bg-[#e5e7df]">
        <img
          className="size-full object-cover transition duration-500 group-hover:scale-105"
          src={item.image}
          alt={item.name}
          loading="lazy"
        />
        <span className="absolute left-2.5 top-2.5 rounded-sm bg-[#f7f7f2]/95 px-2 py-1.5 text-[8px] font-bold tracking-wider">
          {item.tag}
        </span>
        <button
          className={`btn btn-circle btn-xs absolute right-2.5 top-2.5 border-0 bg-[#f7f7f2]/95 ${saved ? "text-[#bc583f]" : "text-[#17211a]"}`}
          onClick={() => setSaved(!saved)}
          aria-label={saved ? "Remove from saved" : "Save gear"}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
        <span className="absolute bottom-2.5 left-3 text-xs text-white drop-shadow">
          ★ <b>{item.rating}</b>
        </span>
      </div>
      <div className="py-3">
        <div className="flex items-center justify-between gap-1">
          <span className="text-[9px] font-bold text-[#81913b]">
            {item.category}
          </span>
          <span className="hidden text-[9px] text-[#92968f] sm:block">
            {item.detail}
          </span>
        </div>
        <h3 className="mb-3 mt-1.5 min-h-7 font-[Manrope,sans-serif] text-sm font-bold tracking-tight">
          {item.name}
        </h3>
        <div className="flex items-center justify-between border-t border-[#e5e7de] pt-2.5">
          <p>
            <strong className="text-sm">${item.price}</strong>
            <span className="text-[10px] text-[#777e75]"> / day</span>
          </p>
          <a
            href="#browse"
            aria-label={`View ${item.name}`}
            className="btn btn-circle btn-ghost btn-xs border border-[#e2e4db]"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
