const regex = {
  userId: /^[a-zA-Z0-9._]{8,12}$/,
  organisationId: /^[a-zA-Z0-9._]{8}$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
  text: /^[a-zA-Z ]{1,}$/,
};

module.exports = { regex };
