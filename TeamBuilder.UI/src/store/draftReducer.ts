import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PlayerDto } from "../dtos/players/PlayerDto";

export const DefaultDraftRounds = 4;
export const MinDraftRounds = 1;
export const MaxDraftRounds = 20;

export interface DraftState {
  captains: PlayerDto[];
  rounds: number;
}

export const initialDraftState: DraftState = {
  captains: [],
  rounds: DefaultDraftRounds,
};

export const draftSlice = createSlice({
  name: "draft",
  initialState: initialDraftState,
  reducers: {
    addCaptain(state, action: PayloadAction<PlayerDto>) {
      if (!state.captains.some((c) => c.id === action.payload.id)) {
        state.captains.push(action.payload);
      }
    },
    removeCaptain(state, action: PayloadAction<number>) {
      state.captains = state.captains.filter((c) => c.id !== action.payload);
    },
    moveCaptain(state, action: PayloadAction<{ from: number; to: number }>) {
      const { from, to } = action.payload;
      if (
        from === to ||
        from < 0 ||
        to < 0 ||
        from >= state.captains.length ||
        to >= state.captains.length
      ) {
        return;
      }
      const [moved] = state.captains.splice(from, 1);
      state.captains.splice(to, 0, moved);
    },
    clearCaptains(state) {
      state.captains = [];
    },
    setDraftRounds(state, action: PayloadAction<number>) {
      state.rounds = Math.min(
        MaxDraftRounds,
        Math.max(MinDraftRounds, Math.round(action.payload))
      );
    },
  },
});

export const draftReducer = draftSlice.reducer;
export const {
  addCaptain,
  removeCaptain,
  moveCaptain,
  clearCaptains,
  setDraftRounds,
} = draftSlice.actions;
