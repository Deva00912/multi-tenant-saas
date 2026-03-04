const featureFlagsReducer = (
  state = {
    data: {},
    loading: false,
  },
  action,
) => {
  switch (action.type) {
    case "SET_FEATURE_FLAGS":
      return {
        ...state,
        data: {
          ...state.data,
          [action.payload.userId]: action.payload.featureFlags,
        },
        loading: false,
      };

    case "CLEAR_USER_FEATURE_FLAGS":
      const { [action.payload.userId]: _, ...remainingData } = state.data;
      return {
        ...state,
        data: remainingData,
        loading: false,
      };

    case "SET_FEATURE_FLAGS_LOADING":
      return {
        ...state,
        loading: action.payload.loading,
      };

    case "CLEAR_FEATURE_FLAGS":
      return {
        ...state,
        data: {},
        loading: false,
      };

    default:
      return state;
  }
};

export default featureFlagsReducer;
