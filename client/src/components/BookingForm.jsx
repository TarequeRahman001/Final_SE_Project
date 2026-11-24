import { Link, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useForm } from "../hooks/useForm.js";
import { useToast } from "../hooks/useToast.js";
import { api } from "../lib/api.js";
import { daysBetween, formatDay, localDay, money } from "../lib/format.js";
import { clean } from "../lib/validate.js";
import { Field, FormError, SubmitButton } from "./ui.jsx";

export default function BookingForm({ gear, bookedDates, onBooked }) {
  const { status, user } = useAuth();
  const { pathname } = useLocation();
  const showToast = useToast();
  const form = useForm(
    { startDate: "", endDate: "", note: "" },
    {
      validate: ({ startDate, endDate }) =>
        clean({
          startDate: !startDate && "Choose a start date.",
          endDate: !endDate
            ? "Choose an end date."
            : endDate < startDate && "The end date cannot be before the start date.",
        }),
      onSubmit: async (values, { reset }) => {
        await api("/bookings", { method: "POST", body: { gear: gear.id, ...values } });
        reset();
        showToast("Booking requested. The owner will confirm it.");
        onBooked();
      },
    },
  );

  if (status === "guest") {
    return (
      <Link className="btn btn-neutral mt-5" to="/login" state={{ from: pathname }}>
        Log in to book
      </Link>
    );
  }
  if (user && user.id === gear.owner?.id) {
    return (
      <Link className="btn btn-outline mt-5" to={`/dashboard/gear/${gear.id}/edit`}>
        Edit your listing
      </Link>
    );
  }

  const { startDate, endDate } = form.values;
  const days = startDate && endDate >= startDate ? daysBetween(startDate, endDate) : 0;
  return (
    <form noValidate onSubmit={form.handleSubmit} className="mt-5 space-y-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-5">
      <FormError>{form.formError}</FormError>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="From" type="date" min={localDay()} {...form.field("startDate")} />
        <Field label="Until" type="date" min={startDate || localDay()} {...form.field("endDate")} />
      </div>
      <Field label="Note for the owner (optional)" maxLength={300} {...form.field("note")} />
      {bookedDates.length > 0 && (
        <p className="text-xs leading-5 text-[#686e65]">
          {gear.quantity > 1 ? `${gear.quantity} units in total. Booked: ` : "Already booked: "}
          {bookedDates.map((b) => `${formatDay(b.startDate)} – ${formatDay(b.endDate)}`).join("; ")}
        </p>
      )}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm">
          {days > 0 && (
            <>
              {days} {days === 1 ? "day" : "days"} · <b>{money(days * gear.pricePerDay)}</b>
            </>
          )}
        </p>
        <SubmitButton busy={form.submitting}>Request booking</SubmitButton>
      </div>
    </form>
  );
}
