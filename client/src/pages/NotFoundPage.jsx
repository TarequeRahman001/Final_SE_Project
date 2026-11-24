import { Link } from "react-router";
import { useTitle } from "../hooks/useTitle.js";

export default function NotFoundPage() {
  useTitle("Page not found");
  return (
    <div className="px-5 py-28 text-center">
      <h1 className="font-[Manrope,sans-serif] text-5xl font-bold tracking-[-0.06em]">Off the trail.</h1>
      <p className="mt-3 text-sm text-[#686e65]">There is nothing at this address.</p>
      <Link className="btn btn-neutral mt-6" to="/">
        Back to home
      </Link>
    </div>
  );
}
