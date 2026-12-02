import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Panel = 'search' | 'notifications';

interface UiState {
  openPanel: Panel | null;
  postModalId: string | null;
  isCreatePostOpen: boolean;
}

const initialState: UiState = {
  openPanel: null,
  postModalId: null,
  isCreatePostOpen: false,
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
    createPostOpened(state) {
      state.isCreatePostOpen = true;
    },
    createPostClosed(state) {
      state.isCreatePostOpen = false;
    },
  },
  selectors: {
    selectOpenPanel: (state) => state.openPanel,
    selectPostModalId: (state) => state.postModalId,
    selectIsCreatePostOpen: (state) => state.isCreatePostOpen,
  },
});

export const {
  panelToggled,
  panelClosed,
  postModalOpened,
  postModalClosed,
  createPostOpened,
  createPostClosed,
} = uiSlice.actions;
export const { selectOpenPanel, selectPostModalId, selectIsCreatePostOpen } = uiSlice.selectors;
