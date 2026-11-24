import { Link } from "react-router";
import { Mountain } from "lucide-react";

export default function Brand({ light = false }) {
  return (
    <Link
      to="/"
      aria-label="GearUp home"
      className={`inline-flex items-center gap-2 font-[Manrope,sans-serif] text-2xl font-extrabold tracking-[-0.08em] ${light ? "text-white" : "text-[#17211a]"}`}
    >
      <span className="grid size-9 place-items-center rounded-xl bg-[#d6f05a] text-[#17211a]">
        <Mountain size={21} strokeWidth={2.7} />
      </span>
      <span>
        gear<span className="font-medium">up</span>
        <i className="ml-0.5 not-italic text-[#a6bb3f]">.</i>
      </span>
    </Link>
  );
}
