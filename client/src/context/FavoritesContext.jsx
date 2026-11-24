import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../hooks/useAuth.js";
import { useToast } from "../hooks/useToast.js";

export const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const showToast = useToast();
  const [ids, setIds] = useState(() => new Set());
  const userId = user?.id;

  useEffect(() => {
    setIds(new Set());
    if (!userId) return undefined;
    const controller = new AbortController();
    api("/favorites", { signal: controller.signal })
      .then(({ data }) => setIds(new Set(data.gear.map((item) => item.id))))
      .catch(() => {});
    return () => controller.abort();
  }, [userId]);

  const toggle = useCallback(
    async (gearId) => {
      const wasSaved = ids.has(gearId);
      const apply = (saved) =>
        setIds((current) => {
          const next = new Set(current);
          if (saved) next.add(gearId);
          else next.delete(gearId);
          return next;
        });
      apply(!wasSaved); // Shown at once, and undone if the request fails.
      try {
        await api(`/favorites/${gearId}`, { method: wasSaved ? "DELETE" : "POST" });
      } catch (error) {
        apply(wasSaved);
        showToast(error.message, "error");
      }
    },
    [ids, showToast],
  );

  const value = useMemo(() => ({ ids, toggle }), [ids, toggle]);
  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}
