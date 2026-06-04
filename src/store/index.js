import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import { pokemonApi } from './pokemonApi';
import teamReducer from './teamSlice';

const storage = {
  getItem: (key) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) => Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key) => Promise.resolve(localStorage.removeItem(key)),
};

const persistedTeam = persistReducer({ key: 'team', storage }, teamReducer);

export const store = configureStore({
  reducer: {
    team: persistedTeam,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false })
      .concat(pokemonApi.middleware),
});

export const persistor = persistStore(store);
