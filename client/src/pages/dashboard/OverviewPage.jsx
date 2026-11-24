import { Loaded, PageHeading } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";
import { money } from "../../lib/format.js";

export default function OverviewPage() {
  useTitle("Overview");
  const state = useFetch("/admin/stats");
  return (
    <>
      <PageHeading title="Overview" />
      <Loaded state={state}>
        {(stats) => (
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {[
              ["Users", stats.users],
              ["Active listings", stats.gear],
              ["Bookings", stats.bookings],
              ["Waiting for approval", stats.pending],
              ["Completed rental value", money(stats.revenue)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-5">
                <dt className="text-xs text-[#686e65]">{label}</dt>
                <dd className="mt-1 font-[Manrope,sans-serif] text-3xl font-bold tracking-[-0.05em]">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Loaded>
    </>
  );
}
