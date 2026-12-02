import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Panel = 'search' | 'notifications';

interface UiState {
  openPanel: Panel | null;
  postModalId: string | null;
}

const initialState: UiState = {
  openPanel: null,
  postModalId: null,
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
    postModalOpened(state, action: PayloadAction<string>) {
      state.postModalId = action.payload;
    },
    postModalClosed(state) {
      state.postModalId = null;
    },
  },
  selectors: {
    selectOpenPanel: (state) => state.openPanel,
    selectPostModalId: (state) => state.postModalId,
  },
});

export const { panelToggled, panelClosed, postModalOpened, postModalClosed } = uiSlice.actions;
export const { selectOpenPanel, selectPostModalId } = uiSlice.selectors;
