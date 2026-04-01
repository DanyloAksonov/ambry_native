import {configureStore, combineReducers} from '@reduxjs/toolkit';

const rootReducer = combineReducers({
  // Add slices here as the app grows
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
