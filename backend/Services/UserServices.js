const { User } = require("./Models/UserModel");

const createUserInDB = async (user) => {
  return await User.create({
    ...user,
  });
};

const getAllUsersFromDB = async () => {
  return await User.find({}).maxTimeMS(5000);
};

const getUserFromDB = async (userId) => {
  return await User.findOne({ userId: userId }).maxTimeMS(5000);
};

module.exports = {
  createUserInDB,
  getAllUsersFromDB,
  getUserFromDB,
};
