import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
export default function AboutSection() {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-16 md:grid-cols-[1.08fr_0.92fr] md:gap-14 md:px-8 md:pb-20" id="about">
      <div className="relative h-64 overflow-hidden rounded-t-md rounded-br-[64px] sm:h-80 md:h-88.75">
        <img
          className="size-full object-cover"
          src="https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85"
          alt="Wild deer in a sunlit mountain forest"
          loading="lazy"
        />
        <div className="absolute inset-x-4 bottom-4 flex justify-between text-[9px] tracking-[0.14em] text-white">
          <span>MADE FOR THE OUTSIDE</span>
          <ArrowUpRight size={16} />
        </div>
      </div>
      <div className="relative py-2">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#777e71]">
          <span className="size-2 rounded-full bg-[#a9c33b]" />
          LESS BUYING. MORE DOING.
        </div>
        <h2 className="mt-5 font-[Manrope,sans-serif] text-[clamp(2.6rem,5vw,3.3rem)] font-bold leading-[1.1] tracking-[-0.065em]">
          The best gear
          <br />
          is the gear that
          <br />
          <span className="text-[#8ca234]">gets you out.</span>
        </h2>
        <p className="mt-4 max-w-sm text-xs leading-6 text-[#71776d] sm:text-sm">
          We believe your weekends should be measured in trail miles, campfire
          stories, and first tracks. Not how much stuff you own.
        </p>
        <Link className="btn btn-neutral mt-6" to="/#how-it-works">
          Our kind of outdoors <ArrowUpRight size={16} />
        </Link>
        <span className="absolute bottom-0 right-1 rotate-[-8deg] text-[11px] italic leading-tight text-[#87923b]">
          Good things
          <br />
          happen outside{" "}
          <ArrowLeft className="absolute -left-6 top-1 rotate-180" size={17} />
        </span>
      </div>
    </section>
  );
}
