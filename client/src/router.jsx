import { createBrowserRouter } from "react-router";
import GuestRoute from "./components/GuestRoute.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { Spinner } from "./components/ui.jsx";
import RootLayout from "./layouts/RootLayout.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Pages other than the home page are downloaded when they are first visited.
const page = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: Spinner,
    children: [
      { path: "/", Component: HomePage },
      { path: "/gear", lazy: page(() => import("./pages/BrowsePage.jsx")) },
      { path: "/gear/:slug", lazy: page(() => import("./pages/GearDetailsPage.jsx")) },
      {
        Component: GuestRoute,
        children: [
          { path: "/login", lazy: page(() => import("./pages/LoginPage.jsx")) },
          { path: "/register", lazy: page(() => import("./pages/RegisterPage.jsx")) },
        ],
      },
      {
        Component: ProtectedRoute,
        children: [
          {
            path: "/dashboard",
            lazy: page(() => import("./layouts/DashboardLayout.jsx")),
            children: [
              { index: true, lazy: page(() => import("./pages/dashboard/DashboardIndex.jsx")) },
              { path: "bookings", lazy: page(() => import("./pages/dashboard/MyBookingsPage.jsx")) },
              { path: "favorites", lazy: page(() => import("./pages/dashboard/FavoritesPage.jsx")) },
              { path: "profile", lazy: page(() => import("./pages/dashboard/ProfilePage.jsx")) },
              {
                element: <ProtectedRoute roles={["owner", "admin"]} />,
                children: [
                  { path: "requests", lazy: page(() => import("./pages/dashboard/RequestsPage.jsx")) },
                  { path: "gear", lazy: page(() => import("./pages/dashboard/MyGearPage.jsx")) },
                  { path: "gear/new", lazy: page(() => import("./pages/dashboard/GearFormPage.jsx")) },
                  { path: "gear/:id/edit", lazy: page(() => import("./pages/dashboard/GearFormPage.jsx")) },
                ],
              },
              {
                element: <ProtectedRoute roles={["admin"]} />,
                children: [
                  { path: "overview", lazy: page(() => import("./pages/dashboard/OverviewPage.jsx")) },
                  { path: "users", lazy: page(() => import("./pages/dashboard/UsersPage.jsx")) },
                  { path: "categories", lazy: page(() => import("./pages/dashboard/CategoriesPage.jsx")) },
                ],
              },
            ],
          },
        ],
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
