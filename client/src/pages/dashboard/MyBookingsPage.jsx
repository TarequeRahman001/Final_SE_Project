import { Link } from "react-router";
import BookingList from "../../components/BookingList.jsx";
import { EmptyState, Loaded, PageHeading } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";

export default function MyBookingsPage() {
  useTitle("My bookings");
  const state = useFetch("/bookings/mine");
  return (
    <>
      <PageHeading title="My bookings" />
      <Loaded state={state}>
        {({ bookings }) =>
          bookings.length ? (
            <BookingList bookings={bookings} side="renter" onChange={state.reload} />
          ) : (
            <EmptyState title="No bookings yet.">
              <Link className="btn btn-neutral btn-sm" to="/gear">
                Find your gear
              </Link>
            </EmptyState>
          )
        }
      </Loaded>
    </>
  );
}
