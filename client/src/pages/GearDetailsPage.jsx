import { Link, useParams } from "react-router";
import BookingForm from "../components/BookingForm.jsx";
import ReviewSection from "../components/ReviewSection.jsx";
import { Loaded, Rating } from "../components/ui.jsx";
import { useFetch } from "../hooks/useFetch.js";
import { useTitle } from "../hooks/useTitle.js";
import { money } from "../lib/format.js";

export default function GearDetailsPage() {
  const { slug } = useParams();
  const state = useFetch(`/gear/${encodeURIComponent(slug)}`);
  useTitle(state.data?.gear.name ?? "Gear");

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
      <Link className="text-xs font-bold text-[#686e65] hover:underline" to="/gear">
        ← All gear
      </Link>
      <div className="mt-5">
        <Loaded state={state}>
          {({ gear, bookedDates }) => (
            <>
              <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
                <img
                  className="aspect-[1.25/1] w-full rounded-tr-[64px] rounded-md bg-[#e5e7df] object-cover"
                  src={gear.image}
                  alt={gear.name}
                />
                <div>
                  <p className="text-xs font-bold text-[#6f7f2c]">{gear.category?.name}</p>
                  <h1 className="mt-2 font-[Manrope,sans-serif] text-4xl font-bold tracking-[-0.055em]">{gear.name}</h1>
                  <p className="mt-2 text-sm text-[#686e65]">
                    <Rating average={gear.ratingAverage} count={gear.ratingCount} /> · {gear.detail || "Outdoor gear"} ·
                    Listed by {gear.owner?.name}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#555b53]">{gear.description}</p>
                  <p className="mt-5">
                    <strong className="text-2xl">{money(gear.pricePerDay)}</strong>
                    <span className="text-sm text-[#686e65]"> / day</span>
                  </p>
                  <BookingForm gear={gear} bookedDates={bookedDates} onBooked={state.reload} />
                </div>
              </div>
              <ReviewSection gearId={gear.id} onChange={state.reload} />
            </>
          )}
        </Loaded>
      </div>
    </div>
  );
}
