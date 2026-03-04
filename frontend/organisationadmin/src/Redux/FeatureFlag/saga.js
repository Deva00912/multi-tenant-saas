import { all, put, takeEvery, select } from "redux-saga/effects";
import { toast } from "react-toastify";
import {
  addFeatueFlagApi,
  deleteFeatureFlagApi,
  getOrganisationFeatureFlagsApi,
  updateFeatureFlagApi,
} from "../../Services/Api/featureFlag";
import { getOrganisationFeatureFlags } from "./action";
import { isValidArray, isValidObject } from "../../Utils/Constant";

// Selector to get current user ID
const getCurrentUserId = (state) => state.auth?.data?.userId;

function* addFeatureFlagWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    const featureFlagData = { ...action.payload.featureFlag };
    if (!isValidObject(featureFlagData) || !featureFlagData?.featureName) {
      throw new Error("Feature flag data cannot be empty");
    }

    yield addFeatueFlagApi(featureFlagData, action.payload.token);
    toast.success("Feature flag Added");

    yield getOrganisationFeatureFlags(
      featureFlagData?.organisationId,
      action.payload.token,
    );
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

function* getOrganisationFeatureFlagsWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    if (!action.payload.organisationId) {
      throw new Error("Organisation Id cannot be empty");
    }

    // Get current user ID from auth state
    const userId = yield select(getCurrentUserId);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    const organisationFeatureFlags = yield getOrganisationFeatureFlagsApi(
      action.payload.organisationId,
      action.payload.token,
    );

    if (isValidArray(organisationFeatureFlags)) {
      yield put({
        type: "SET_FEATURE_FLAGS",
        payload: {
          userId: userId,
          featureFlags: organisationFeatureFlags,
        },
      });
    } else {
      yield put({
        type: "SET_FEATURE_FLAGS",
        payload: {
          userId: userId,
          featureFlags: [],
        },
      });
    }
  } catch (error) {
    if (error.message === "No Features") {
      const userId = yield select(getCurrentUserId);
      yield put({
        type: "SET_FEATURE_FLAGS",
        payload: {
          userId: userId,
          featureFlags: [],
        },
      });
    } else {
      toast.error(error.message);
      yield put({
        type: "SET_FEATURE_FLAGS_LOADING",
        payload: { loading: false },
      });
    }
  }
}

function* updateFeatureFlagWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    if (!isValidObject(action.payload.updateFeatureFlag)) {
      throw new Error("Feature flag data cannot be empty");
    }
    if (!action.payload.updateFeatureFlag?.featureId) {
      throw new Error("Feature flag Id is required");
    }

    yield updateFeatureFlagApi(
      action.payload.updateFeatureFlag,
      action.payload.token,
    );

    yield getOrganisationFeatureFlags(
      action.payload.updateFeatureFlag.organisationId,
      action.payload.token,
    );

    toast.success("Feature flag Updated");
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

function* deleteFeatureFlagWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    if (!action.payload.featureFlagId) {
      throw new Error("Feature Flag Id is required");
    }

    if (!action.payload.organisationId) {
      throw new Error("Organisation Id is required");
    }

    yield deleteFeatureFlagApi(
      action.payload.featureFlagId,
      action.payload.token,
    );

    yield getOrganisationFeatureFlags(
      action.payload.organisationId,
      action.payload.token,
    );

    toast.success("Feature flag deleted");
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

function* clearUserFeatureFlagsWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    const userId = action.payload?.userId || (yield select(getCurrentUserId));

    yield put({
      type: "CLEAR_USER_FEATURE_FLAGS",
      payload: {
        userId: userId,
      },
    });

    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

function* clearAllFeatureFlagsWorker() {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    yield put({
      type: "CLEAR_FEATURE_FLAGS",
    });
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

function* putOrganisationFeatureFlagsWorker(action) {
  try {
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: true },
    });

    const userId = yield select(getCurrentUserId);

    yield put({
      type: "SET_FEATURE_FLAGS",
      payload: {
        userId: userId,
        featureFlags: action.payload.featureFlags,
      },
    });
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_FEATURE_FLAGS_LOADING",
      payload: { loading: false },
    });
  }
}

export function* featureFlagWatcher() {
  yield all([
    takeEvery(
      "GET_ORGANISATION_FEATURE_FLAGS",
      getOrganisationFeatureFlagsWorker,
    ),
    takeEvery("ADD_FEATURE_FLAG", addFeatureFlagWorker),
    takeEvery("UPDATE_FEATURE_FLAG", updateFeatureFlagWorker),
    takeEvery("DELETE_FEATURE_FLAG", deleteFeatureFlagWorker),
    takeEvery("CLEAR_USER_FEATURE_FLAGS", clearUserFeatureFlagsWorker),
    takeEvery("CLEAR_FEATURE_FLAGS", clearAllFeatureFlagsWorker),
    takeEvery("PUT_FEATURE_FLAGS", putOrganisationFeatureFlagsWorker),
  ]);
}
