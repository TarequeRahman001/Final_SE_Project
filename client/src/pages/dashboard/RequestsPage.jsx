import { useState } from "react";
import BookingList from "../../components/BookingList.jsx";
import { EmptyState, Loaded, PageHeading } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";

const filters = ["all", "pending", "approved", "active", "completed", "rejected", "cancelled"];

export default function RequestsPage() {
  useTitle("Rental requests");
  const state = useFetch("/bookings/received");
  const [filter, setFilter] = useState("all");
  return (
    <>
      <PageHeading title="Rental requests">
        <select
          aria-label="Filter by status"
          className="select select-sm w-auto bg-white capitalize"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          {filters.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </PageHeading>
      <Loaded state={state}>
        {({ bookings }) => {
          const shown = bookings.filter((booking) => filter === "all" || booking.status === filter);
          return shown.length ? (
            <BookingList bookings={shown} side="owner" onChange={state.reload} />
          ) : (
            <EmptyState title="Nothing here.">Requests for your gear will appear here.</EmptyState>
          );
        }}
      </Loaded>
    </>
  );
}
