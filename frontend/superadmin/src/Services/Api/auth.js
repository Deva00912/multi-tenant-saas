import * as bcrypt from "bcryptjs-react";

const headersList = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

export const getUsers = async () => {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/register/getUsers`,
    {
      method: "GET",
      headers: headersList,
    },
  );

  const userData = response.json();
  if (userData.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  return userData.data;
};

export async function createUserApi(user) {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/register/createUser`,
    {
      method: "PUT",
      body: JSON.stringify({ ...user }),
      headers: headersList,
    },
  );
  const createdUser = await response.json();
  if (createdUser?.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 201) {
    throw new Error(createdUser?.message);
  }
  return createdUser?.data;
}

export async function checkUserIdAvailabilityApi(userId) {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/register/isUserIdAvailable`,
    {
      method: "POST",
      body: JSON.stringify({ userId: userId }),
      headers: headersList,
    },
  );
  const findUser = await response.json();
  if (findUser.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(findUser.message);
  }
}

export async function checkUserCredentialsApi(user) {
  const response = await fetch(
    `${process.env.REACT_APP_BASE_URL}/login/authUserAndLogin`,
    {
      method: "POST",
      body: JSON.stringify({ ...user }),
      headers: headersList,
    },
  );
  const findUser = await response.json();
  if (findUser?.ackStatus !== "completed") {
    throw new Error("Something went wrong!");
  }
  if (response.status !== 200) {
    throw new Error(findUser?.message);
  }
  if (!Object.values(findUser?.data).length > 0) {
    throw new Error("User does not exists!");
  }
  if (
    findUser &&
    (await bcrypt.compare(user.password, findUser?.data.password))
  ) {
    return findUser?.data;
  } else {
    throw new Error("Invalid credentials");
  }
}
