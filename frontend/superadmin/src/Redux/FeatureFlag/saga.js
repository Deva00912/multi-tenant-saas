import { all, put, takeEvery } from "redux-saga/effects";
import { toast } from "react-toastify";
import {
  addFeatueFlagApi,
  deleteFeatureFlagApi,
  getOrganisationFeatureFlagsApi,
  updateFeatureFlagApi,
} from "../../Services/Api/featureFlag";
import { getOrganisationFeatureFlags } from "./action";
import { isValidArray, isValidObject } from "../../Utils/Constant";

function* addFeatureFlagWorker(action) {
  try {
    if (!isValidObject(action.payload.featureFlag)) {
      throw new Error("Feature flag data cannot be empty");
    }
    yield addFeatueFlagApi(action.payload.featureFlag, action.payload.token);
    toast.success("Feature flag Added");
    yield getOrganisationFeatureFlags(
      action.payload.featureFlag.organisationId,
      action.payload.token,
    );
  } catch (error) {
    toast.error(error.message);
  }
}

function* getOrganisationFeatureFlagsWorker(action) {
  try {
    if (!action.payload.organisationId) {
      throw new Error("Organisation Id cannot be empty");
    }
    const organisationFeatureFlags = yield getOrganisationFeatureFlagsApi(
      action.payload.organisationId,
      action.payload.token,
    );
    if (isValidArray(organisationFeatureFlags)) {
      yield put({
        type: "SET_ORGANISATION_FEATURE_FLAGS",
        payload: {
          featureFlags: organisationFeatureFlags,
        },
      });
    }
  } catch (error) {
    if (error.message === "No Features") {
      yield put({
        type: "SET_ORGANISATION_FEATURE_FLAGS",
        payload: {
          featureFlags: [],
        },
      });
    }
    toast.error(error.message);
  }
}

function* updateFeatureFlagWorker(action) {
  try {
    if (!isValidObject(action.payload.featureFlag)) {
      throw new Error("Feature flag data cannot be empty");
    }
    if (!action.payload.featureFlag?.featureFlagId) {
      throw new Error("Feature flag Id is required");
    }
    yield updateFeatureFlagApi(
      action.payload.featureFlag.featureFlagId,
      action.payload.featureFlag,
      action.payload.token,
    );
    yield getOrganisationFeatureFlags(
      action.payload.featureFlag.organisationId,
      action.payload.token,
    );
    toast.success("Feature flag Updated");
  } catch (error) {
    toast.error(error.message);
  }
}

function* deleteFeatureFlagWorker(action) {
  try {
    if (!action.payload.featureFlagId) {
      throw new Error("Feature Flag Id is required");
    }

    if (!action.payload.organisationId) {
      throw new Error("Organisaiton Id is required");
    }
    yield deleteFeatureFlagApi(
      action.payload.featureFlagId,
      action.payload.token,
    );
    yield getOrganisationFeatureFlags(
      action.payload.featureFlag.organisationId,
      action.payload.token,
    );
    toast.success("Feature flag deleted");
  } catch (error) {
    toast.error(error.message);
  }
}

function* clearOrganisationFeatureFlagsWorker() {
  try {
    yield put({
      type: "SET_ORGANISATION_FEATURE_FLAGS",
      payload: {
        featureFlags: [],
      },
    });
  } catch (error) {
    toast.error(error.message);
  }
}

function* putOrganisationFeatureFlagsWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATION_FEATURE_FLAGS",
      payload: {
        featureFlags: action.payload.featureFlags,
      },
    });
  } catch (error) {
    toast.error(error.message);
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
    takeEvery(
      "CLEAR_ORGANISATION_FEATURE_FLAGS",
      clearOrganisationFeatureFlagsWorker,
    ),
    takeEvery(
      "PUT_ORGANISATION_FEATURE_FLAGS",
      putOrganisationFeatureFlagsWorker,
    ),
  ]);
}
