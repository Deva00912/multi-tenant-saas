import { all, put, takeEvery } from "redux-saga/effects";
import { toast } from "react-toastify";
import { isValidArray, isValidObject } from "../../Utils/Constant";
import {
  checkUserCredentialsApi,
  checkUserIdAvailabilityApi,
  createUserApi,
} from "../../Services/Api/auth";
import {
  checkOrganisationAvailabilityApi,
  updateOrganisationApi,
} from "../../Services/Api/organisation";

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
    if (response?.userRole !== "organisationadmin") {
      throw new Error("Only Organisation Admins are allowed in this app");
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

    const userData = { ...action.payload.user };

    if (!isValidObject(userData)) {
      throw new Error("User data cannot be empty");
    }
    if (!userData?.userId) {
      throw new Error("userId cannot be empty");
    }

    //logic to verify that an organisaiton with the organisaitonId exists or not
    const isValidOrganisation = yield checkOrganisationAvailabilityApi(
      userData?.organisationId,
    );
    if (!isValidArray(isValidOrganisation)) {
      throw new Error("No organisation found for the entered organisation ID");
    }
    console.log({
      isValidOrganisation,
    });

    //if organisaiton found and there is no organisaitonAdminId assigned then we add this userId as organisaitonAdminId
    if (
      typeof isValidOrganisation[0]?.organisationAdminId === "string" &&
      isValidOrganisation[0]?.organisationAdminId?.length > 0
    ) {
      throw new Error("Organisaiton admin already exists! Contact superadmin");
    }

    userData.userRole = "organisationadmin";
    yield checkUserIdAvailabilityApi(userData.userId);
    console.log("before createUserApi");
    const response = yield createUserApi(userData);
    if (isValidObject(response)) {
      //updating the organisation details with the organisationAdminId as the self user
      yield updateOrganisationApi(
        { ...isValidOrganisation[0], organisationAdminId: response?.userId },
        response?.token,
      );
      yield put({
        type: "SET_LOGGED_USER",
        payload: {
          data: response,
        },
      });
      toast.success("User Registered");
    }
  } catch (error) {
    console.log({ error });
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
