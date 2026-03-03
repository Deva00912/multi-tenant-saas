import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "../Authentication/reducer";
import featureFlagsReducer from "../FeatureFlag/reducer";
import organisationsReducer from "../Organisation/reducer";

const authPersistConfig = {
  key: "auth",
  storage: storage,
  blacklist: ["auth"],
};
const featureFlagsPersistConfig = {
  key: "featureFlags",
  storage: storage,
  blacklist: [],
};

const organisationsPersistConfig = {
  key: "organisations",
  storage: storage,
  blacklist: [],
};

const rootPersistConfig = {
  key: "root",
  storage: storage,
  blacklist: ["auth ", "featureFlags", "organisations"],
};

//root reducer
const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  featureFlags: persistReducer(featureFlagsPersistConfig, featureFlagsReducer),
  organisations: persistReducer(
    organisationsPersistConfig,
    organisationsReducer,
  ),
});

export const persistedReducer = persistReducer(rootPersistConfig, rootReducer);
