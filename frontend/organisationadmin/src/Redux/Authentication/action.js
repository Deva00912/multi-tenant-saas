import store from "../Store/store";

const actionTypes = {
  REGISTER: "REGISTER",
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
  SET_AUTH_LOADING: "SET_AUTH_LOADING",
};

export const logInUser = (user) => {
  store.dispatch({
    type: actionTypes.LOGIN,
    payload: {
      ...user,
    },
  });
};

export const register = (user) => {
  store.dispatch({
    type: actionTypes.REGISTER,
    payload: {
      user: { ...user },
    },
  });
};

export const logOut = () => {
  store.dispatch({
    type: actionTypes.LOGOUT,
  });
};

export const setAuthLoading = (loading) => {
  store.dispatch({
    type: actionTypes.SET_AUTH_LOADING,
    payload: {
      loading,
    },
  });
};
