import { Link } from "react-router";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:px-8 md:py-12 lg:gap-14 lg:py-14"
    >
      <div className="md:pl-2">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#777e71]">
          <span className="size-2 rounded-full bg-[#a9c33b]" />
          THE OUTDOORS, ON YOUR TERMS
        </div>
        <h1 className="mt-6 font-[Manrope,sans-serif] text-[clamp(3.6rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.075em] text-[#17211a]">
          Go further.
          <br />
          Bring <span className="text-[#8ca234]">less.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#727870]">
          The gear for the trip you’ve been planning. Rent quality outdoor
          equipment from people who know their stuff.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            className="btn border-0 bg-[#d6f05a] text-[#17211a] hover:bg-[#c8e542]"
            to="/gear"
          >
            Explore the gear <ArrowUpRight size={17} />
          </Link>
          <Link
            className="inline-flex items-center gap-2 border-b border-[#b7bcb2] pb-1.5 text-xs font-bold"
            to="/#how-it-works"
          >
            How it works <ArrowDown size={15} />
          </Link>
        </div>
      </div>
      <div className="relative isolate min-h-70 overflow-hidden rounded-tl-md rounded-tr-[72px] rounded-br-md rounded-bl-md bg-[#b4c4a5] sm:min-h-95 md:aspect-1.25/1 md:min-h-0">
        <img
          className="absolute inset-0 size-full object-cover object-center"
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1500&q=85"
          alt="A camper taking in the mountain landscape at sunset"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0f1a15]/50 via-transparent to-[#0f1a15]/10" />
        <div className="absolute left-5 top-5 grid size-22 rotate-[9deg] place-items-center rounded-full bg-[#d6f05a] text-center text-[8px] leading-tight tracking-widest text-[#17211a] sm:right-6 sm:left-auto sm:top-6 sm:size-[100px]">
          <span>
            GO ON,
            <strong className="mt-1 block font-[Manrope,sans-serif] text-[11px] leading-tight tracking-normal">
              GET OUT
              <br />
              THERE.
            </strong>
          </span>
          <ArrowUpRight className="absolute bottom-3 right-3" size={15} />
        </div>
        <div className="absolute bottom-17 right-4 flex items-center gap-2 rounded bg-[#f7f7f2] px-3 py-2.5 text-[10px] leading-relaxed shadow-lg sm:right-5 sm:px-4 sm:py-3">
          <Compass size={16} className="text-[#8ca234]" />
          <span>
            Find your
            <br />
            <b className="text-[11px]">kind of wild.</b>
          </span>
        </div>
        <div className="absolute bottom-5 left-5 flex items-center gap-2 text-[9px] font-semibold tracking-[0.13em] text-white">
          <span className="size-2 rounded-full bg-[#d6f05a]" />
          LESS STUFF. MORE OUT THERE.
        </div>
        <div className="absolute bottom-5 right-5 flex items-center gap-2 text-[10px] text-white">
          <b>01</b>
          <span className="h-px w-7 bg-white/70" />
          04
        </div>
      </div>
    </section>
  );
}
