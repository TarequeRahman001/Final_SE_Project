import { Link } from "react-router";
import { ArrowUpRight, Mountain } from "lucide-react";
export default function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-[#17211a] px-5 py-14 text-center text-white sm:py-16">
      <div className="relative z-10">
        <div className="flex items-center justify-center gap-3">
          <span className="flex items-center gap-2 text-[9px] font-bold tracking-[0.14em] text-[#bcc3b6]">
            <span className="size-2 rounded-full bg-[#d6f05a]" />
            YOUR NEXT WEEKEND CALLED
          </span>
          <Mountain className="text-[#d6f05a]/70" size={32} />
        </div>
        <h2 className="mt-4 font-[Manrope,sans-serif] text-[clamp(2.5rem,6vw,3.7rem)] font-bold leading-tight tracking-[-0.065em]">
          Less scrolling.
          <br />
          <span className="text-[#d6f05a]">More somewhere.</span>
        </h2>
        <p className="mb-5 mt-3 text-xs text-[#b2b9ad]">
          Find the gear. Pick your dates. The rest is up to you.
        </p>
        <Link
          className="btn border-0 bg-[#d6f05a] text-[#17211a] hover:bg-[#c8e542]"
          to="/gear"
        >
          Let’s find your gear <ArrowUpRight size={16} />
        </Link>
      </div>
      <span className="absolute left-[16%] top-8 text-5xl text-[#d6f05a]/50">
        ✳
      </span>
      <span className="absolute bottom-8 right-[17%] text-3xl text-[#d6f05a]/50">
        ✳
      </span>
    </section>
  );
}
