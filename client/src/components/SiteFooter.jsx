import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Mountain } from "lucide-react";
import Brand from "./Brand.jsx";
import { useToast } from "../hooks/useToast.js";
import { api } from "../lib/api.js";
export default function SiteFooter() {
  const showToast = useToast();
  const handleSubscribe = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const email = new FormData(form).get("email");
      const { message } = await api("/subscribers", { method: "POST", body: { email } });
      form.reset();
      showToast(message);
    } catch (error) {
      showToast(error.message, "error");
    }
  };
  return (
    <footer
      id="contact"
      className="bg-[#17211a] px-5 pb-4 pt-12 text-white md:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 border-b border-[#39443a] pb-8 sm:grid-cols-4 sm:gap-8">
        <div className="col-span-2 sm:col-span-1">
          <Brand light />
          <p className="my-3 text-[11px] leading-5 text-[#aeb6aa]">
            More doing. Less owning.
            <br />A little more out there.
          </p>
          <span className="flex gap-2">
            <Link
              className="grid size-7 place-items-center rounded-full border border-[#424b42] text-[9px] text-[#dce1d7]"
              to="/#contact"
              aria-label="Instagram"
            >
              ig
            </Link>
            <Link
              className="grid size-7 place-items-center rounded-full border border-[#424b42] text-[9px] text-[#dce1d7]"
              to="/#contact"
              aria-label="TikTok"
            >
              tk
            </Link>
            <Link
              className="grid size-7 place-items-center rounded-full border border-[#424b42] text-[9px] text-[#dce1d7]"
              to="/#contact"
              aria-label="Facebook"
            >
              fb
            </Link>
          </span>
        </div>
        <div className="flex flex-col items-start gap-3">
          <h4 className="mb-1 text-[9px] font-bold tracking-[0.13em] text-[#d6f05a]">
            THE GOOD STUFF
          </h4>
          <Link className="text-[10px] text-[#c3c9bf]" to="/gear">
            Browse all gear
          </Link>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#how-it-works">
            How it works
          </Link>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#about">
            Our story
          </Link>
          <Link
            className="inline-flex items-center gap-1 text-[10px] text-[#c3c9bf]"
            to="/register?role=owner"
          >
            Become an owner <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="flex flex-col items-start gap-3">
          <h4 className="mb-1 text-[9px] font-bold tracking-[0.13em] text-[#d6f05a]">
            HERE TO HELP
          </h4>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#contact">
            FAQs
          </Link>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#contact">
            Contact us
          </Link>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#contact">
            Rental guide
          </Link>
          <Link className="text-[10px] text-[#c3c9bf]" to="/#contact">
            Safety & care
          </Link>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <h4 className="mb-3 text-[9px] font-bold tracking-[0.13em] text-[#d6f05a]">
            A LITTLE OUTSIDE IN YOUR INBOX.
          </h4>
          <p className="mb-3 max-w-60 text-[10px] leading-5 text-[#aeb6aa]">
            Good local spots, new gear and excuses to leave the house.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex h-10 border-b border-[#647063]"
          >
            <input
              aria-label="Email address"
              type="email"
              name="email"
              placeholder="Your email address"
              required
              className="min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-[#929b8e]"
            />
            <button
              className="btn btn-square btn-xs border-0 bg-[#d6f05a] text-[#17211a]"
              aria-label="Subscribe"
            >
              <ArrowRight size={17} />
            </button>
          </form>
          <span className="mt-2 block text-[8px] text-[#8d9689]">
            By subscribing, you agree to our privacy policy.
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 pt-4 text-[9px] text-[#8f988c] sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 GearUp Rentals. Made for getting out there.</span>
        <div className="flex items-center gap-4">
          <Link to="/#contact">Privacy</Link>
          <Link to="/#contact">Terms</Link>
          <span className="ml-auto inline-flex items-center gap-1 sm:ml-0">
            Made for wherever <Mountain size={13} className="text-[#d6f05a]" />
          </span>
        </div>
      </div>
    </footer>
  );
}
