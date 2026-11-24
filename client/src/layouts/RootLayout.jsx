import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/Header.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

/** Goes to the #section of the new page, or to its top. */
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
}

export default function RootLayout() {
  useScrollOnNavigate();
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f7f7f2] font-[DM_Sans,sans-serif] text-[#17211a] antialiased">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
