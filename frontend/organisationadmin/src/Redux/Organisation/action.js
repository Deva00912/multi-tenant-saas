import store from "../Store/store";

const actionTypes = {
  ADD_ORGANISATION: "ADD_ORGANISATION",
  UPDATE_ORGANISATION: "UPDATE_ORGANISATION",
  DELETE_ORGANISATION: "DELETE_ORGANISATION",
  GET_ORGANISATIONS: "GET_ORGANISATIONS",
  CLEAR_ORGANISATIONS: "CLEAR_ORGANISATIONS",
  PUT_ORGANISATIONS: "PUT_ORGANISATIONS",
  SET_ORGANISATIONS_LOADING: "SET_ORGANISATIONS_LOADING",
};

export const addOrganisation = (organisation, token) => {
  store.dispatch({
    type: actionTypes.ADD_ORGANISATION,
    payload: {
      organisation: { ...organisation },
      token: token,
    },
  });
};

export const updateOrganisation = (newOrganisationData, token) => {
  store.dispatch({
    type: actionTypes.UPDATE_ORGANISATION,
    payload: {
      organisation: { ...newOrganisationData },
      token: token,
    },
  });
};

export const deleteOrganisation = (organisation, token) => {
  store.dispatch({
    type: actionTypes.DELETE_ORGANISATION,
    payload: {
      organisationId: organisation.organisationId,
      organisationSuperAdminId: organisation.organisationSuperAdminId,
      token: token,
    },
  });
};

export const getOrganisations = (superAdminId, token) => {
  store.dispatch({
    type: actionTypes.GET_ORGANISATIONS,
    payload: {
      organisationSuperAdminId: superAdminId,
      token: token,
    },
  });
};

export const putOrganisations = (organisations) => {
  return store.dispatch({
    type: actionTypes.PUT_ORGANISATIONS,
    payload: {
      organisations: organisations,
    },
  });
};

export const clearOrganisations = () => {
  store.dispatch({
    type: actionTypes.CLEAR_ORGANISATIONS,
  });
};

export const setOrganisationsLoading = (loading) => {
  store.dispatch({
    type: actionTypes.SET_ORGANISATIONS_LOADING,
    payload: {
      loading,
    },
  });
};
