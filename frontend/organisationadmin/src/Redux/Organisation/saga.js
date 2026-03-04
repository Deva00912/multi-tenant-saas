import { all, put, takeEvery } from "redux-saga/effects";
import { toast } from "react-toastify";
import { isValidArray, isValidObject } from "../../Utils/Constant";
import {
  addOrganisationApi,
  deleteOrganisationApi,
  getSuperAdminOrganisationsApi,
  updateOrganisationApi,
} from "../../Services/Api/organisation";
import { putOrganisations } from "./action";

function* addOrganisationWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });
    if (!isValidObject(action.payload.organisation)) {
      throw new Error("Organisation data cannot be empty");
    }

    if (!action.payload.organisation.organisationSuperAdminId) {
      throw new Error("Super Admin Id is required");
    }

    yield addOrganisationApi(action.payload.organisation, action.payload.token);
    toast.success("Organisation Added");

    yield put({
      type: "GET_ORGANISATIONS",
      payload: {
        organisationSuperAdminId:
          action.payload.organisation.organisationSuperAdminId,
        token: action.payload.token,
      },
    });
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: false },
    });
  }
}

function* getOrganisationsWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });
    if (!action.payload.organisationSuperAdminId) {
      throw new Error("Super admin Id cannot be empty");
    }

    const response = yield getSuperAdminOrganisationsApi(
      action.payload.organisationSuperAdminId,
      action.payload.token,
    );
    const organisations = response?.data || response;

    if (isValidArray(organisations)) {
      // Use organisationId as the key
      const organisationsMap = {};
      organisations.forEach((org) => {
        organisationsMap[org.organisationId] = { ...org };
      });
      yield put({
        type: "SET_ORGANISATIONS",
        payload: {
          organisations: organisationsMap,
        },
      });
    } else {
      yield put({
        type: "SET_ORGANISATIONS",
        payload: {
          organisations: {},
        },
      });
    }
  } catch (error) {
    if (error.message === "No Organisations") {
      yield put({
        type: "SET_ORGANISATIONS",
        payload: {
          organisations: {},
        },
      });
    } else {
      toast.error(error.message);
      yield put({
        type: "SET_ORGANISATIONS_LOADING",
        payload: { loading: false },
      });
    }
  }
}

function* updateOrganisationWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });

    if (!isValidObject(action.payload.organisation)) {
      throw new Error("Organisation data cannot be empty");
    }
    if (!action.payload.organisation?.organisationId) {
      throw new Error("Organisation Id is required");
    }

    yield updateOrganisationApi(
      action.payload.organisation.organisationId,
      action.payload.organisation,
      action.payload.token,
    );

    yield put({
      type: "GET_ORGANISATIONS",
      payload: {
        organisationSuperAdminId:
          action.payload.organisation.organisationSuperAdminId,
        token: action.payload.token,
      },
    });

    toast.success("Organisation Updated");
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: false },
    });
  }
}

function* deleteOrganisationWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });

    if (!action.payload.organisationId) {
      throw new Error("Organisation Id is required");
    }

    if (!action.payload.organisationSuperAdminId) {
      throw new Error("Super admin Id is required");
    }

    yield deleteOrganisationApi(
      action.payload.organisationId,
      action.payload.token,
    );

    yield put({
      type: "GET_ORGANISATIONS",
      payload: {
        organisationSuperAdminId: action.payload.organisationSuperAdminId,
        token: action.payload.token,
      },
    });

    toast.success("Organisation deleted");
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: false },
    });
  }
}

function* clearOrganisationsWorker() {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });

    yield put(putOrganisations({}));
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: false },
    });
  }
}

function* putOrganisationsWorker(action) {
  try {
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: true },
    });
    yield put({
      type: "SET_ORGANISATIONS",
      payload: {
        organisations: action.payload.organisations,
      },
    });
  } catch (error) {
    toast.error(error.message);
    yield put({
      type: "SET_ORGANISATIONS_LOADING",
      payload: { loading: false },
    });
  }
}

export function* organisationsWatcher() {
  yield all([
    takeEvery("GET_ORGANISATIONS", getOrganisationsWorker),
    takeEvery("ADD_ORGANISATION", addOrganisationWorker),
    takeEvery("UPDATE_ORGANISATION", updateOrganisationWorker),
    takeEvery("DELETE_ORGANISATION", deleteOrganisationWorker),
    takeEvery("CLEAR_ORGANISATIONS", clearOrganisationsWorker),
    takeEvery("PUT_ORGANISATIONS", putOrganisationsWorker),
  ]);
}
