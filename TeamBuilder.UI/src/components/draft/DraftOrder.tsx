import { FunctionComponent, useMemo, useState } from "react";
import { Navigate } from "react-router";
import { Paths } from "../../constants/Paths";
import { useAppSelector } from "../../store/store";
import { generateDraftRounds } from "../../mapping/draftSequence";
import { NavBarLayout } from "../layout/NavbarLayout";
import { LinkBack } from "../shared/LinkBack";

export const DraftOrder: FunctionComponent = () => {
  const captains = useAppSelector((state) => state.draft.captains);
  const rounds = useAppSelector((state) => state.draft.rounds);
  const [highlighted, setHighlighted] = useState<Set<string>>(new Set());

  const order = useMemo(
    () => generateDraftRounds(captains.length, rounds),
    [captains.length, rounds]
  );

  if (captains.length === 0) {
    return <Navigate to={Paths.DraftPath} replace />;
  }

  const toggle = (key: string) => {
    setHighlighted((current) => {
      const next = new Set(current);
      if (!next.delete(key)) {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <NavBarLayout navigation={<LinkBack to={Paths.DraftPath} />}>
      <div className="size-full overflow-auto">
        <table className="w-full border-separate border-spacing-2">
          <thead>
            <tr>
              <th>Pick</th>
              {order.map((_, r) => (
                <th key={`round-${r}`}>Round {r + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {captains.map((_, pick) => (
              <tr key={`pick-${pick}`}>
                <th>{pick + 1}</th>
                {order.map((round, r) => {
                  const key = `${r}-${pick}`;
                  return (
                    <td
                      key={key}
                      onClick={() => toggle(key)}
                      className={`${
                        highlighted.has(key) ? "highlighted" : ""
                      } cursor-pointer select-none rounded-md border border-2 px-2`}
                    >
                      {captains[round[pick]].name}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </NavBarLayout>
  );
};
