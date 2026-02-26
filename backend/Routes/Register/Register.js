const express = require("express");
require("dotenv").config();

const {
  createUser,
  getAllUsers,
  isUserIdExist,
} = require("../../Repository/Controller.js");
const { validateSchema } = require("../../ApiValidation/ApiValidator.js");

const identifyAuthError = (error) => {
  if (error.code === 11000) {
    return { statusCode: 400, message: "User already exists" };
  }
  if (error.name === "AuthError") {
    return { statusCode: 400, message: error.message };
  } else {
    console.log({ error });
    return { statusCode: 500, message: error.message };
  }
};

const registerRouter = express.Router();

registerRouter.put(
  "/createUser",
  validateSchema("registerUser"),
  async (req, res) => {
    try {
      const {
        userId,
        password,
        fullName,
        confirmPassword,
        userRole,
        organisationId,
      } = req.body;
      const response = await createUser({
        userId,
        password,
        fullName,
        confirmPassword,
        userRole,
        organisationId,
      });

      return res.status(201).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyAuthError(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

registerRouter.get("/getUsers", async (req, res) => {
  try {
    console.log("getUsers called");
    const response = await getAllUsers();
    console.log("get all users ended");
    return res.status(200).json({ ...response, ackStatus: "completed" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: error.message, ackStatus: "completed" });
  }
});

registerRouter.post(
  "/isUserIdAvailable",
  validateSchema("isUserIdAvailable"),
  async (req, res) => {
    try {
      const { userId } = req.body;
      const response = await isUserIdExist(userId);
      const statusCode = response.message === "userId is available" ? 200 : 400;
      return res
        .status(statusCode)
        .json({ ...response, ackStatus: "completed" });
    } catch (error) {
      const result = identifyAuthError(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

module.exports = { registerRouter };
