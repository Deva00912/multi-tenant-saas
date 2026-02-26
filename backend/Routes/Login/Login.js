const express = require("express");
const { validateSchema } = require("../../ApiValidation/ApiValidator");
const { validateLogin } = require("../../Repository/Controller");

const identifyAuthError = (error) => {
  if (error.name === "AuthError") {
    return { statusCode: 400, message: error.message };
  } else {
    return { statusCode: 500, message: error.message };
  }
};

const loginRouter = express.Router();

loginRouter.post(
  "/authUserAndLogin",
  validateSchema("loginUser"),
  async (req, res) => {
    try {
      const { userId, password } = req.body;
      const response = await validateLogin(userId, password);
      return res.status(200).json({ ...response, ackStatus: "completed" });
    } catch (error) {
      console.log("error", error);
      const result = identifyAuthError(error);
      return res
        .status(result.statusCode)
        .json({ message: result.message, ackStatus: "completed" });
    }
  },
);

module.exports = {
  loginRouter,
};
