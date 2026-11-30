import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Panel = 'search' | 'notifications';

interface UiState {
  openPanel: Panel | null;
}

const initialState: UiState = {
  openPanel: null,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    panelToggled(state, action: PayloadAction<Panel>) {
      state.openPanel = state.openPanel === action.payload ? null : action.payload;
    },
    panelClosed(state) {
      state.openPanel = null;
    },
  },
  selectors: {
    selectOpenPanel: (state) => state.openPanel,
  },
});

export const { panelToggled, panelClosed } = uiSlice.actions;
export const { selectOpenPanel } = uiSlice.selectors;
