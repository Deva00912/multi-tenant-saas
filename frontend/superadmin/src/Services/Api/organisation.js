const headersList = (token) => {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Access-Control-Allow-Origin": "*",
    "x-access-token": token,
  };
};

export const addOrganisationApi = async (organisation, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/organisation/addOrganisation`,
    {
      method: "PUT",
      body: JSON.stringify(organisation),
      headers: headersList(token),
    },
  );
  const res = await response.json();
  if (res.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 201) {
    throw new Error(res.message);
  }
};

export const deleteOrganisationApi = async (organisaitonId, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/organisation/deleteOrganisation/${organisaitonId}`,
    {
      method: `DELETE`,
      headers: headersList(token),
    },
  );

  const res = await response.json();
  if (res.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(res.message);
  }
};

export const getSuperAdminOrganisationsApi = async (superAdminId, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/organisation/getSuperAdminOrganisations`,
    {
      method: `POST`,
      headers: headersList(token),
      body: JSON.stringify({ superAdminId }),
    },
  );
  const data = await response.json();
  if (data.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(data.message);
  }
  return data.data;
};

export const checkOrganisationAvailabilityApi = async (
  organisationId,
  token,
) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/organisation/checkOrganisationId`,
    {
      method: `POST`,
      headers: headersList(token),
      body: JSON.stringify({ organisationId }),
    },
  );
  const data = await response.json();
  if (data.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(data.message);
  }
  return data.data;
};

export const updateOrganisationApi = async (newOrganisationData, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/organisation/updateOrganisation`,
    {
      method: `PATCH`,
      body: JSON.stringify(newOrganisationData),
      headers: headersList(token),
    },
  );
  const res = await response.json();
  if (res.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(res.message);
  }
  return res;
};
