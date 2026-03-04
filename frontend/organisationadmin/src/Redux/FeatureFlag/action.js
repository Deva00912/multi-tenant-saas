import store from "../Store/store";

const actionTypes = {
  ADD_FEATURE_FLAG: "ADD_FEATURE_FLAG",
  UPDATE_FEATURE_FLAG: "UPDATE_FEATURE_FLAG",
  DELETE_FEATURE_FLAG: "DELETE_FEATURE_FLAG",
  GET_ORGANISATION_FEATURE_FLAGS: "GET_ORGANISATION_FEATURE_FLAGS",
  CLEAR_FEATURE_FLAGS: "CLEAR_FEATURE_FLAGS",
  CLEAR_USER_FEATURE_FLAGS: "CLEAR_USER_FEATURE_FLAGS", // New action
  PUT_FEATURE_FLAGS: "PUT_FEATURE_FLAGS",
  SET_FEATURE_FLAGS_LOADING: "SET_FEATURE_FLAGS_LOADING",
};

export const addFeatureFlag = (featureFlag, token) => {
  store.dispatch({
    type: actionTypes.ADD_FEATURE_FLAG,
    payload: {
      featureFlag: { ...featureFlag },
      token: token,
    },
  });
};

export const updateFeatureFlag = (newFeatureFlagData, token) => {
  store.dispatch({
    type: actionTypes.UPDATE_FEATURE_FLAG,
    payload: {
      updateFeatureFlag: { ...newFeatureFlagData },
      token: token,
    },
  });
};

export const deleteFeatureFlag = (featureFlag, token) => {
  store.dispatch({
    type: actionTypes.DELETE_FEATURE_FLAG,
    payload: {
      featureFlagId: featureFlag.featureId,
      organisationId: featureFlag.organisationId,
      token: token,
    },
  });
};

export const getOrganisationFeatureFlags = (organisationId, token) => {
  store.dispatch({
    type: actionTypes.GET_ORGANISATION_FEATURE_FLAGS,
    payload: {
      organisationId: organisationId,
      token: token,
    },
  });
};

export const putFeatureFlags = (featureFlags) => {
  store.dispatch({
    type: actionTypes.PUT_FEATURE_FLAGS,
    payload: {
      featureFlags: featureFlags,
    },
  });
};

export const clearUserFeatureFlags = (userId) => {
  store.dispatch({
    type: actionTypes.CLEAR_USER_FEATURE_FLAGS,
    payload: {
      userId: userId,
    },
  });
};

export const clearFeatureFlags = () => {
  store.dispatch({
    type: actionTypes.CLEAR_FEATURE_FLAGS,
  });
};

export const setFeatureFlagsLoading = (loading) => {
  store.dispatch({
    type: actionTypes.SET_FEATURE_FLAGS_LOADING,
    payload: {
      loading,
    },
  });
};
