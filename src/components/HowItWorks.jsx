import { ArrowUpRight, Check, Search, TentTree } from "lucide-react";
const steps = [
  {
    number: "01 / DISCOVER",
    icon: Search,
    title: "Find your thing.",
    text: "Browse quality gear from local owners who actually use it.",
  },
  {
    number: "02 / BOOK",
    icon: Check,
    title: "Pick your dates.",
    text: "Book just the days you need. No commitment, no clutter.",
  },
  {
    number: "03 / GET OUT",
    icon: TentTree,
    title: "Make it a story.",
    text: "Pick up nearby and go see what’s out there waiting for you.",
  },
];
export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl px-5 pb-16 pt-5 md:px-8 md:pb-24"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 text-[10px] font-bold tracking-[0.14em] text-[#777e71]">
            NO OVERTHINKING REQUIRED
          </div>
          <h2 className="font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.055em] sm:text-4xl">
            Three steps. Then outside.
          </h2>
        </div>
        <p className="mb-1 text-xs text-[#7c8178]">
          We’ll handle the gear. You make the memories.
        </p>
      </div>
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {steps.map(({ number, icon: Icon, title, text }) => (
          <article
            className="relative rounded-md border border-[#e3e5dd] bg-[#f9f9f5] p-5 sm:min-h-48"
            key={number}
          >
            <span className="text-[9px] font-bold tracking-[0.11em] text-[#888e84]">
              {number}
            </span>
            <div className="mt-4 grid size-10 place-items-center rounded-full bg-[#eef2de] text-[#72852d]">
              <Icon size={22} />
            </div>
            <h3 className="mt-3 font-[Manrope,sans-serif] text-base font-bold tracking-tight">
              {title}
            </h3>
            <p className="mt-1 max-w-61.25 text-[11px] leading-5 text-[#747a71]">
              {text}
            </p>
            <ArrowUpRight
              className="absolute right-5 top-5 text-[#a0a598]"
              size={18}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
