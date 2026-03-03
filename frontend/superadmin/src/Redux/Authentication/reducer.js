const authReducer = (
  state = {
    data: {},
    loading: false, // Add loading state
  },
  action,
) => {
  switch (action.type) {
    case "SET_LOGGED_USER":
      return {
        ...state,
        data: action.payload.data,
        loading: false,
      };

    case "SET_AUTH_LOADING":
      return {
        ...state,
        loading: action.payload.loading,
      };

    default:
      return state;
  }
};

export default authReducer;
