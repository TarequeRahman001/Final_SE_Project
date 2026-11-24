import GearGrid from "../../components/GearGrid.jsx";
import { EmptyState, Loaded, PageHeading } from "../../components/ui.jsx";
import { useFavorites } from "../../hooks/useFavorites.js";
import { useFetch } from "../../hooks/useFetch.js";
import { useTitle } from "../../hooks/useTitle.js";

export default function FavoritesPage() {
  useTitle("Favorites");
  const state = useFetch("/favorites");
  const { ids } = useFavorites();
  return (
    <>
      <PageHeading title="Favorites" />
      <Loaded state={state}>
        {({ gear }) => {
          const saved = gear.filter((item) => ids.has(item.id));
          return saved.length ? (
            <GearGrid items={saved} />
          ) : (
            <EmptyState title="Nothing saved.">Use the heart on any item to keep it here.</EmptyState>
          );
        }}
      </Loaded>
    </>
  );
}
