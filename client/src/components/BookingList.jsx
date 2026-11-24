import { useState } from "react";
import { Link } from "react-router";
import { useToast } from "../hooks/useToast.js";
import { api } from "../lib/api.js";
import { formatDay, money } from "../lib/format.js";
import { StatusBadge } from "./ui.jsx";

const ACTIONS = {
  renter: {
    pending: [["cancelled", "Cancel"]],
    approved: [["cancelled", "Cancel"]],
  },
  owner: {
    pending: [
      ["approved", "Approve"],
      ["rejected", "Reject"],
    ],
    approved: [["active", "Mark as picked up"]],
    active: [["completed", "Mark as returned"]],
  },
};

/** `side` is "renter" for bookings I made and "owner" for bookings of my gear. */
export default function BookingList({ bookings, side, onChange }) {
  const showToast = useToast();
  const [busyId, setBusyId] = useState(null);

  const changeStatus = async (id, status) => {
    setBusyId(id);
    try {
      const { message } = await api(`/bookings/${id}/status`, { method: "PATCH", body: { status } });
      showToast(message);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setBusyId(null);
      onChange();
    }
  };

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => {
        const person = side === "owner" ? booking.renter : booking.owner;
        return (
          <li key={booking.id} className="flex gap-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-4">
            <img
              className="size-16 shrink-0 rounded bg-[#e5e7df] object-cover sm:size-20"
              src={booking.gear?.image}
              alt=""
              loading="lazy"
            />
            <div className="min-w-0 flex-1 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link className="font-bold hover:underline" to={`/gear/${booking.gear?.slug}`}>
                  {booking.gear?.name}
                </Link>
                <StatusBadge status={booking.status} />
              </div>
              <p className="mt-1 text-[#555b53]">
                {formatDay(booking.startDate)} – {formatDay(booking.endDate)} · <b>{money(booking.totalPrice)}</b>
              </p>
              <p className="mt-0.5 break-words text-xs text-[#686e65]">
                {side === "owner" ? "Renter" : "Owner"}: {person?.name} ({person?.email})
              </p>
              {booking.note && <p className="mt-1 break-words text-xs text-[#686e65]">“{booking.note}”</p>}
              <div className="mt-2 flex flex-wrap gap-2">
                {(ACTIONS[side][booking.status] ?? []).map(([status, label]) => (
                  <button
                    key={status}
                    className={`btn btn-sm ${["cancelled", "rejected"].includes(status) ? "btn-outline" : "btn-neutral"}`}
                    disabled={busyId === booking.id}
                    onClick={() => changeStatus(booking.id, status)}
                  >
                    {label}
                  </button>
                ))}
                {side === "renter" && booking.status === "completed" && (
                  <Link className="btn btn-outline btn-sm" to={`/gear/${booking.gear?.slug}`}>
                    View or review
                  </Link>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
