const headersList = (token) => {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Access-Control-Allow-Origin": "*",
    "x-access-token": token,
  };
};

export const addFeatueFlagApi = async (featureFlag, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/featureFlags/addFeatureFlag`,
    {
      method: "PUT",
      body: JSON.stringify(featureFlag),
      headers: headersList(token),
    },
  );
  const res = await response.json();
  if (res.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 201) {
    throw new Error(res.message + " Enter correctly");
  }
};

export const deleteFeatureFlagApi = async (featureFlagId, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/featureFlags/deleteFeatureFlag/${featureFlagId}`,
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

export const getOrganisationFeatureFlagsApi = async (organisationId, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/featureFlags/findOrganisationFeatureFlags`,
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
  return data?.data;
};

export const updateFeatureFlagApi = async (newFeatureFlagData, token) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/featureFlags/updateFeatureFlag`,
    {
      method: `PATCH`,
      body: JSON.stringify(newFeatureFlagData),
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

export const checkOrganisationFeatureFlagApi = async (
  organisationId,
  featureName,
) => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/featureFlags/checkfeatureFlag`,
    {
      method: `POST`,
      body: JSON.stringify({ organisationId, featureName }),
      headers: headersList(null),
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
