import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Panel = 'search' | 'notifications';

interface UiState {
  openPanel: Panel | null;
  postModalId: string | null;
  isCreatePostOpen: boolean;
  editPostId: string | null;
}

const initialState: UiState = {
  openPanel: null,
  postModalId: null,
  isCreatePostOpen: false,
  editPostId: null,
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
    editPostOpened(state, action: PayloadAction<string>) {
      state.editPostId = action.payload;
    },
    editPostClosed(state) {
      state.editPostId = null;
    },
  },
  selectors: {
    selectOpenPanel: (state) => state.openPanel,
    selectPostModalId: (state) => state.postModalId,
    selectIsCreatePostOpen: (state) => state.isCreatePostOpen,
    selectEditPostId: (state) => state.editPostId,
  },
});

export const {
  panelToggled,
  panelClosed,
  postModalOpened,
  postModalClosed,
  createPostOpened,
  createPostClosed,
  editPostOpened,
  editPostClosed,
} = uiSlice.actions;
export const { selectOpenPanel, selectPostModalId, selectIsCreatePostOpen, selectEditPostId } =
  uiSlice.selectors;
