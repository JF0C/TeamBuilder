import { FunctionComponent } from "react";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { LoadingSpinner } from "../shared/LoadingSpinner";
import { PlayerGroupFilter } from "../groups/PlayerGroupFilter";
import { reloadPlayers } from "../../store/playerReducer";
import { PaginatedListLayout } from "../layout/PaginatedListLayout";
import { PlayerNameFilter } from "../players/PlayerNameFilter";
import { FilterAction } from "../layout/FilterAction";
import { ListItem } from "../shared/ListItem";
import { addCaptain } from "../../store/draftReducer";

export const DraftCaptainSelector: FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const playerState = useAppSelector((state) => state.players);
  const captains = useAppSelector((state) => state.draft.captains);
  const loading =
    playerState.players === null || playerState.requestState === "loading";

  const availablePlayers = () =>
    playerState.players?.items.filter(
      (p) => !captains.some((c) => c.id === p.id)
    ) ?? [];

  const addAll = () => {
    for (const p of availablePlayers()) {
      dispatch(addCaptain(p));
    }
  };

  return (
    <div className="h-full">
      <PaginatedListLayout
        pageData={playerState.players}
        onPageChange={(page) => dispatch(reloadPlayers({ page }))}
        title={
          <>
            <div className="w-full flex flex-row gap-2 justify-center items-center">
              <div>Available</div>
              <div>
                <FilterAction onClick={addAll}>Add All</FilterAction>
              </div>
            </div>
            <div className="w-full flex flex-row flex-wrap gap-2">
              <PlayerGroupFilter />
              <PlayerNameFilter
                onFilterChange={(name) => dispatch(reloadPlayers({ name }))}
              />
            </div>
          </>
        }
      >
        {loading ? (
          <LoadingSpinner />
        ) : (
          availablePlayers().map((p) => (
            <ListItem key={p.id} onSelected={() => dispatch(addCaptain(p))}>
              {p.name}
            </ListItem>
          ))
        )}
      </PaginatedListLayout>
    </div>
  );
};
