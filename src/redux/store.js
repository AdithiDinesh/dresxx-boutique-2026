import { configureStore } from "@reduxjs/toolkit";
import propertiesReducer, {
  initialPropertiesState,
} from "./slices/propertiesSlice";
import offersReducer, { initialOffersState } from "./slices/offersSlice";

const STORAGE_KEY = "real_estate_app_state_v1";

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return undefined;

    return {
      propertiesReducer: {
        ...initialPropertiesState,
        savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      },
      offersReducer: {
        ...initialOffersState,
        offers: Array.isArray(parsed.offers) ? parsed.offers : [],
      },
    };
  } catch {
    return undefined;
  }
}

const store = configureStore({
  reducer: {
    propertiesReducer,
    offersReducer,
  },
  preloadedState: loadPersistedState(),
});

store.subscribe(() => {
  try {
    const state = store.getState();
    const payload = {
      savedIds: state.propertiesReducer.savedIds,
      offers: state.offersReducer.offers,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
});

export default store;
