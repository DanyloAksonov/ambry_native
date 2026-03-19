import {configureStore} from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // Add slices here as the app grows
    // e.g. user: userSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
