import { useEffect } from "react";

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — GearUp` : "GearUp — Get out there";
  }, [title]);
}
