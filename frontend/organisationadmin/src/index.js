import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import App from "./App";
import store, { persistor } from "./Redux/Store/store";
import "./index.css";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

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

// Register service worker
serviceWorkerRegistration.register({
  onUpdate: (registration) => {
    const shouldUpdate = window.confirm(
      "New version available! Reload to update?",
    );
    if (shouldUpdate) {
      if (registration.waiting) {
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      window.location.reload();
    }
  },
  onSuccess: () => {
    console.log("Service worker registered successfully");
  },
});
