import { Link } from "react-router";
import { EmptyState, Loaded, PageHeading } from "../../components/ui.jsx";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";
import { money } from "../../lib/format.js";

export default function MyGearPage() {
  useTitle("My gear");
  const showToast = useToast();
  const state = useFetch("/gear/mine");

  const run = async (request) => {
    try {
      showToast((await request()).message);
      state.reload();
    } catch (error) {
      showToast(error.message, "error");
    }
  };
  const remove = (item) => {
    if (window.confirm(`Delete "${item.name}"? This cannot be undone.`)) {
      run(() => api(`/gear/${item.id}`, { method: "DELETE" }));
    }
  };
  const toggle = (item) => run(() => api(`/gear/${item.id}`, { method: "PATCH", body: { isActive: !item.isActive } }));

  return (
    <>
      <PageHeading title="My gear">
        <Link className="btn btn-neutral btn-sm" to="/dashboard/gear/new">
          List new gear
        </Link>
      </PageHeading>
      <Loaded state={state}>
        {({ gear }) =>
          gear.length ? (
            <ul className="space-y-3">
              {gear.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center gap-4 rounded-md border border-[#e3e5dd] bg-[#fbfbf8] p-4"
                >
                  <img className="size-14 rounded bg-[#e5e7df] object-cover" src={item.image} alt="" loading="lazy" />
                  <div className="min-w-40 flex-1 text-sm">
                    <p className="font-bold">
                      {item.name}
                      {!item.isActive && <span className="ml-2 text-xs font-normal text-[#a8442b]">Hidden</span>}
                    </p>
                    <p className="text-xs text-[#686e65]">
                      {item.category?.name} · {money(item.pricePerDay)} a day · {item.quantity} in stock
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link className="btn btn-outline btn-sm" to={`/dashboard/gear/${item.id}/edit`}>
                      Edit
                    </Link>
                    <button className="btn btn-outline btn-sm" onClick={() => toggle(item)}>
                      {item.isActive ? "Hide" : "Show"}
                    </button>
                    <button className="btn btn-ghost btn-sm text-[#a8442b]" onClick={() => remove(item)}>
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No gear listed.">List something you are not using this weekend.</EmptyState>
          )
        }
      </Loaded>
    </>
  );
}
