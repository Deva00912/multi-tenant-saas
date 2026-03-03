const organisationsReducer = (
  state = {
    data: {},
    loading: false,
  },
  action,
) => {
  switch (action.type) {
    case "SET_ORGANISATIONS":
      return {
        ...state,
        data: action.payload.organisations,
        loading: false,
      };

    case "SET_ORGANISATIONS_LOADING":
      return {
        ...state,
        loading: action.payload.loading,
      };

    case "CLEAR_ORGANISATIONS":
      return {
        ...state,
        data: {},
        loading: false,
      };

    default:
      return state;
  }
};

export default organisationsReducer;
