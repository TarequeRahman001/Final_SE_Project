import { Loaded, PageHeading } from "../../components/ui.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";
import { useToast } from "../../hooks/useToast.js";
import { api } from "../../lib/api.js";

export default function UsersPage() {
  useTitle("Users");
  const { user: me } = useAuth();
  const showToast = useToast();
  const state = useFetch("/admin/users");

  const update = async (id, body) => {
    try {
      showToast((await api(`/admin/users/${id}`, { method: "PATCH", body })).message);
    } catch (error) {
      showToast(error.message, "error");
    }
    state.reload();
  };

  return (
    <>
      <PageHeading title="Users" />
      <Loaded state={state}>
        {({ users }) => (
          <div className="overflow-x-auto rounded-md border border-[#e3e5dd] bg-[#fbfbf8]">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="font-semibold">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        aria-label={`Role of ${user.name}`}
                        className="select select-sm w-32 bg-white"
                        value={user.role}
                        disabled={user.id === me.id}
                        onChange={(event) => update(user.id, { role: event.target.value })}
                      >
                        <option>customer</option>
                        <option>owner</option>
                        <option>admin</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        disabled={user.id === me.id}
                        onClick={() => update(user.id, { isActive: !user.isActive })}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Loaded>
    </>
  );
}
