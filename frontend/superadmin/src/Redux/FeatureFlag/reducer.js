const featureFlagsReducer = (
  state = {
    featureFlags: [],
  },
  action,
) => {
  switch (action.type) {
    case "SET_ORGANISATION_FEATURE_FLAGS":
      return {
        ...state,
        featureFlags: action.payload.featureFlags,
      };

    default:
      return state;
  }
};

export default featureFlagsReducer;
