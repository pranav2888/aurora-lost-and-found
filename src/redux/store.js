import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "./itemSlice";
import claimsReducer from "./claimsSlice";

const store = configureStore({
  reducer: {
    items: itemReducer,
    claims: claimsReducer
  }
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem("auroraItems", JSON.stringify(state.items.items));
    localStorage.setItem("auroraSavedItems", JSON.stringify(state.items.savedItemIds));
    localStorage.setItem("auroraClaims", JSON.stringify(state.claims.claims));
  } catch (err) {

  }
});

export default store;