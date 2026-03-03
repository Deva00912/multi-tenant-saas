// index.js
import React from "react";
import ReactDOM from "react-dom/client"; // Change this import
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import App from "./App";
import store, { persistor } from "./Redux/Store/store";
import "./index.css";
// import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

// Create root and render
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </BrowserRouter>,
);

// serviceWorkerRegistration.register();
