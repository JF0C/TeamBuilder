import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import { setupStore } from "../src/store/store";
import { initialTestState } from "./store/initialTestState";
import { DraftOrder } from "../src/components/draft/DraftOrder";
import { MainMenu } from "../src/components/home/MainMenu";

const captains = ["Ann", "Bob", "Cid"].map((name, id) => ({ id, name, groups: [] }));

const renderWithState = (ui: React.ReactElement, draft = initialTestState.draft) =>
  render(
    <MemoryRouter>
      <Provider store={setupStore({ ...initialTestState, draft })}>{ui}</Provider>
    </MemoryRouter>
  );

describe("Draft", () => {
  it("is listed in the main menu after the match entries", () => {
    renderWithState(<MainMenu />);
    const labels = screen.getAllByRole("link").map((l) => l.textContent);
    expect(labels.indexOf("Draft")).toBeGreaterThan(labels.indexOf("Resume Matches"));
  });

  it("shows the draft order with the captain order in round one and highlights clicked cells", () => {
    renderWithState(<DraftOrder />, { captains, rounds: 2 });

    expect(screen.getByText("Round 1")).toBeInTheDocument();
    expect(screen.getByText("Round 2")).toBeInTheDocument();
    const firstColumn = screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => row.querySelectorAll("td")[0].textContent);
    expect(firstColumn).toEqual(["Ann", "Bob", "Cid"]);

    const cell = screen.getAllByRole("cell")[0];
    expect(cell).not.toHaveClass("highlighted");
    fireEvent.click(cell);
    expect(cell).toHaveClass("highlighted");
    fireEvent.click(cell);
    expect(cell).not.toHaveClass("highlighted");
  });
});
