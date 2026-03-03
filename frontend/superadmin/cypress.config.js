const { defineConfig } = require("cypress");
const dotenvPlugin = require("cypress-dotenv");

module.exports = defineConfig({
  allowCypressEnv: true,
  env: {
    TEST_SUPERADMIN_USER_ID: "superadmin12",
    TEST_SUPERADMIN_PASSWORD: "SuperAdminPass123!",
    TEST_NON_SUPERADMIN_USER_ID: "johndoe123_",
    TEST_NON_SUPERADMIN_PASSWORD: "JohnDoe@*123",
  },

  e2e: {
    baseUrl: "http://localhost:3000",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config = dotenvPlugin(config);
      return config;
    },
  },
});
