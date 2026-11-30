import { baseApi } from '@/shared/api';
import { configureStore } from '@reduxjs/toolkit';
import { uiSlice } from '@/shared/model';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    [uiSlice.reducerPath]: uiSlice.reducer,
  },

  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});
