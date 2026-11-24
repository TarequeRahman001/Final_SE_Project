import { NavLink, Outlet } from "react-router";
import { BarChart3, CalendarDays, Heart, Inbox, Package, Tags, User, Users } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";

const everyone = ["customer", "owner", "admin"];
const links = [
  { to: "/dashboard/overview", label: "Overview", icon: BarChart3, roles: ["admin"] },
  { to: "/dashboard/requests", label: "Rental requests", icon: Inbox, roles: ["owner", "admin"] },
  { to: "/dashboard/gear", label: "My gear", icon: Package, roles: ["owner", "admin"] },
  { to: "/dashboard/users", label: "Users", icon: Users, roles: ["admin"] },
  { to: "/dashboard/categories", label: "Categories", icon: Tags, roles: ["admin"] },
  { to: "/dashboard/bookings", label: "My bookings", icon: CalendarDays, roles: everyone },
  { to: "/dashboard/favorites", label: "Favorites", icon: Heart, roles: everyone },
  { to: "/dashboard/profile", label: "Profile", icon: User, roles: everyone },
];

export default function DashboardLayout() {
  const { user } = useAuth();
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-5 py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:px-8 md:py-12">
      <aside className="min-w-0">
        <p className="truncate text-sm font-bold">{user.name}</p>
        <p className="mb-4 text-xs capitalize text-[#686e65]">{user.role}</p>
        <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col">
          {links
            .filter((link) => link.roles.includes(user.role))
            .map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-2.5 rounded-md px-3 py-2.5 text-sm ${isActive ? "bg-[#17211a] font-semibold text-white" : "text-[#555b53] hover:bg-[#ebede3]"}`
                }
              >
                <Icon size={16} /> {label}
              </NavLink>
            ))}
        </nav>
      </aside>
      <section className="min-w-0">
        <Outlet />
      </section>
    </div>
  );
}
