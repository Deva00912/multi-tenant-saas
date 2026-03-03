import { all, put, takeEvery } from "redux-saga/effects";
import { toast } from "react-toastify";
import { isValidObject } from "../../Utils/Constant";
import {
  checkUserCredentialsApi,
  checkUserIdAvailabilityApi,
  createUserApi,
} from "../../Services/Api/auth";

function* logInUserWorker(action) {
  try {
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: true,
      },
    });

    if (!action.payload.userId || !action.payload.password) {
      throw new Error("User credentials are required!");
    }
    const response = yield checkUserCredentialsApi({
      userId: action.payload.userId,
      password: action.payload.password,
    });
    if (response?.userRole !== "superadmin") {
      throw new Error("Only Super Admins are allowed in this app");
    }
    if (isValidObject(response)) {
      yield put({
        type: "SET_LOGGED_USER",
        payload: {
          data: response,
        },
      });
      toast.success("Logged in");
    }
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: false,
      },
    });
  }
}

function* registerWorker(action) {
  try {
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: true,
      },
    });

    if (!isValidObject(action.payload.user)) {
      throw new Error("User data cannot be empty");
    }
    if (!action.payload.user?.userId) {
      throw new Error("userId cannot be empty");
    }
    yield checkUserIdAvailabilityApi(action.payload.user.userId);
    const response = yield createUserApi(action.payload.user);
    if (isValidObject(response)) {
      yield put({
        type: "SET_LOGGED_USER",
        payload: {
          data: response,
        },
      });
      toast.success("Registered");
    }
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: false,
      },
    });
  }
}

function* logOutWorker() {
  try {
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: true,
      },
    });

    yield put({
      type: "SET_LOGGED_USER",
      payload: {
        data: {},
      },
    });
    toast.success("Logout successfull");
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_AUTH_LOADING",
      payload: {
        loading: false,
      },
    });
  }
}

export function* authWatcher() {
  yield all([
    takeEvery("LOGIN", logInUserWorker),
    takeEvery("REGISTER", registerWorker),
    takeEvery("LOGOUT", logOutWorker),
  ]);
}
