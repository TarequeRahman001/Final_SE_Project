import { Check, Heart, ShieldCheck } from "lucide-react";
export default function TrustStrip() {
  return (
    <section className="flex flex-col items-center justify-center gap-3 border-y border-[#e5e7de] px-4 py-5 sm:flex-row sm:gap-8 md:px-8">
      <p className="text-center text-[9px] font-bold tracking-widest text-[#6e756b]">
        GOOD GEAR. GOOD PEOPLE. GOOD REASONS TO GET OUT.
      </p>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="flex items-center gap-1.5 text-[10px] text-[#60675e]">
          <ShieldCheck size={16} className="text-[#849536]" />
          Carefully checked
        </span>
        <i className="h-4 w-px bg-[#e1e3dc]" />
        <span className="flex items-center gap-1.5 text-[10px] text-[#60675e]">
          <Heart size={15} className="text-[#849536]" />
          Local gear owners
        </span>
        <i className="hidden h-4 w-px bg-[#e1e3dc] sm:block" />
        <span className="hidden items-center gap-1.5 text-[10px] text-[#60675e] sm:flex">
          <Check size={15} className="text-[#849536]" />
          Easy pickup
        </span>
      </div>
    </section>
  );
}
