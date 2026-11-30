import { FunctionComponent, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  clearCaptains,
  moveCaptain,
  removeCaptain,
} from "../../store/draftReducer";
import { FilterAction } from "../layout/FilterAction";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faCaretUp,
  faGripVertical,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

export const DraftCaptains: FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const captains = useAppSelector((state) => state.draft.captains);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const endDrag = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  const drop = (to: number) => {
    if (dragIndex !== null) {
      dispatch(moveCaptain({ from: dragIndex, to }));
    }
    endDrag();
  };

  return (
    <div className="list-layout flex flex-col size-full">
      <div className="pb-2 font-bold w-full flex flex-row justify-center gap-2 items-center">
        Captains ({captains.length})
        {captains.length > 0 ? (
          <FilterAction onClick={() => dispatch(clearCaptains())}>
            Clear
          </FilterAction>
        ) : (
          <></>
        )}
      </div>
      <ol className="flex-1 flex flex-col gap-2 overflow-y-scroll">
        {captains.map((c, i) => (
          <li
            key={c.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              setDragIndex(i);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setOverIndex(i);
            }}
            onDrop={(e) => {
              e.preventDefault();
              drop(i);
            }}
            onDragEnd={endDrag}
            className={`flex flex-row items-center gap-2 rounded-md border border-2 px-2 ${
              dragIndex === i ? "opacity-50" : ""
            } ${
              overIndex === i && dragIndex !== null && dragIndex !== i
                ? "highlighted"
                : ""
            }`}
          >
            <FontAwesomeIcon
              icon={faGripVertical}
              className="cursor-grab"
              title="Drag to reorder"
            />
            <span className="w-8 text-right">{i + 1}.</span>
            <span className="flex-1 text-left">{c.name}</span>
            <button
              aria-label={`Move ${c.name} up`}
              disabled={i === 0}
              className="disabled:opacity-30"
              onClick={() => dispatch(moveCaptain({ from: i, to: i - 1 }))}
            >
              <FontAwesomeIcon icon={faCaretUp} />
            </button>
            <button
              aria-label={`Move ${c.name} down`}
              disabled={i === captains.length - 1}
              className="disabled:opacity-30"
              onClick={() => dispatch(moveCaptain({ from: i, to: i + 1 }))}
            >
              <FontAwesomeIcon icon={faCaretDown} />
            </button>
            <button
              aria-label={`Remove ${c.name}`}
              onClick={() => dispatch(removeCaptain(c.id))}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </li>
        ))}
        <li className="list-none h-8 placeholder"></li>
      </ol>
    </div>
  );
};
