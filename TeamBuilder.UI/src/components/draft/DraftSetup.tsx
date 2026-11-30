import { FunctionComponent, useEffect } from "react";
import { useNavigate } from "react-router";
import { faCaretRight, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Paths } from "../../constants/Paths";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  MaxDraftRounds,
  MinDraftRounds,
  setDraftRounds,
} from "../../store/draftReducer";
import { setExcludedPlayers } from "../../store/playerReducer";
import { SplitLayout } from "../layout/SplitLayout";
import { LinkBack } from "../shared/LinkBack";
import { DraftCaptainSelector } from "./DraftCaptainSelector";
import { DraftCaptains } from "./DraftCaptains";

export const MinCaptains = 2;

export const DraftSetup: FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const captains = useAppSelector((state) => state.draft.captains);
  const rounds = useAppSelector((state) => state.draft.rounds);
  const captainKey = captains.map((c) => c.id).join(",");

  // hide the selected captains from the player list
  useEffect(() => {
    dispatch(setExcludedPlayers(captainKey ? captainKey.split(",").map(Number) : []));
  }, [dispatch, captainKey]);

  // restore the exclusion of the match player selection when leaving the page
  useEffect(() => () => void dispatch(setExcludedPlayers(null)), [dispatch]);

  const canContinue = captains.length >= MinCaptains;

  return (
    <SplitLayout
      source={<DraftCaptainSelector />}
      selected={<DraftCaptains />}
      navigation={[
        <LinkBack key="back" to={Paths.HomePath} />,
        <div key="rounds" className="flex flex-row gap-2 items-center">
          <span>Rounds</span>
          <button
            aria-label="Fewer rounds"
            disabled={rounds <= MinDraftRounds}
            className="disabled:opacity-30"
            onClick={() => dispatch(setDraftRounds(rounds - 1))}
          >
            <FontAwesomeIcon icon={faMinus} />
          </button>
          <span data-testid="draft-rounds" className="w-8">
            {rounds}
          </span>
          <button
            aria-label="More rounds"
            disabled={rounds >= MaxDraftRounds}
            className="disabled:opacity-30"
            onClick={() => dispatch(setDraftRounds(rounds + 1))}
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>,
        <button
          key="draft-order"
          disabled={!canContinue}
          title={canContinue ? "" : `Select at least ${MinCaptains} captains`}
          className="flex flex-row gap-2 items-center disabled:opacity-30"
          onClick={() => navigate(Paths.DraftOrderPath)}
        >
          <span>Draft Order</span>
          <FontAwesomeIcon icon={faCaretRight} />
        </button>,
      ]}
    />
  );
};
