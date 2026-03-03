const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const {
  createUserInDB,
  getAllUsersFromDB,
  getUserFromDB,
} = require("../Services/UserServices");
const {
  regex,
  isValidObject,
  isValidArray,
} = require("../Services/Utils/Constant");

const validateUserData = (userData) => {
  return isValidObject(userData) &&
    userData.userId &&
    userData.fullName &&
    userData.confirmPassword &&
    userData.password &&
    userData.organisationId &&
    userData.userRole &&
    userData.password === userData.confirmPassword &&
    regex.userId.test(userData.userId) &&
    regex.organisationId.test(userData.organisationId) &&
    regex.password.test(userData.password) &&
    regex.text.test(userData.userRole) &&
    regex.text.test(userData.fullName)
    ? true
    : false;
};

const validateUserId = (userId) => {
  return regex?.userId.test(userId) ? true : false;
};

const validateOrganisationId = (organisationId) => {
  return regex?.organisationId.test(organisationId) ? true : false;
};

const throwAuthError = (message) => {
  const error = new Error(message);
  error.name = "AuthError";
  throw error;
};

const putCreateUser = async (userData) => {
  const encryptedPassword = await bcrypt.hash(userData.password, 10);
  userData.password = encryptedPassword;
  const user = await createUserInDB(userData);
  user.token = generateJwtToken(
    user.userId,
    user.userRole,
    user.organisationId,
  );

  return { message: "User created", data: user };
};

const getGetAllUsers = async () => {
  const allUsers = await getAllUsersFromDB();

  if (!isValidArray(allUsers)) {
    throwAuthError("No users");
  }
  return {
    message: "All Users",
    data: allUsers,
  };
};

const postIsUserIdExists = async (userId) => {
  const response = await getUserFromDB(userId);
  const message = !response
    ? "userId is available"
    : "userId is already in use";
  return {
    message: message,
    data: !response ? [] : response,
  };
};

const checkPasswordAndLogin = async (userId, password) => {
  const superadminId = process.env.SUPERADMIN_USER_ID;
  const superadminPassword = process.env.SUPERADMIN_PASSWORD;

  if (userId === superadminId && password === superadminPassword) {
    const encryptedPassword = await bcrypt.hash(superadminPassword, 10);
    const superadminUser = {
      userId: superadminId,
      userRole: "superadmin",
      organisationId: "organ123",
      password: encryptedPassword,
      token: generateJwtToken(superadminId, "superadmin", "org_superadmin"),
    };

    return {
      message: "Logged in as Superadmin",
      data: superadminUser,
    };
  } else if (userId === superadminId && password !== superadminPassword) {
    throwAuthError("Invalid credentials");
  }

  const user = await getUserFromDB(userId);

  if (!isValidObject(user)) {
    throwAuthError("User does not exists");
  }

  if (isValidObject(user) && (await bcrypt.compare(password, user.password))) {
    user.token = generateJwtToken(
      user.userId,
      user.userRole,
      user.organisationId,
    );
  } else {
    throwAuthError("Invalid credentials");
  }
  return {
    message: "Logged in",
    data: user,
  };
};

const generateJwtToken = (userId, userRole, organisationId) => {
  const token = jwt.sign(
    { userId, userRole, organisationId },
    process.env.TOKEN_KEY,
    {
      expiresIn: "1h",
    },
  );
  return token;
};

module.exports = {
  validateUserData,
  validateUserId,
  validateOrganisationId,
  putCreateUser,
  getGetAllUsers,
  postIsUserIdExists,
  checkPasswordAndLogin,
};
