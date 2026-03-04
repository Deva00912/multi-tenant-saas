import { ToastContainer } from "react-toastify";
import ErrorBoundary from "./Component/ErrorBoundary/ErrorBoundary";
import Home from "./Screen/Home/Home";

const handleErrorBoundaryOnClick = () => {
  // auth.logOut();
  window.location.reload();
};

function App() {
  return (
    <>
      <ErrorBoundary
        handleErrorBoundaryOnClick={() => {
          handleErrorBoundaryOnClick();
        }}
      >
        <Home />
        <ToastContainer autoClose={1000} theme="dark" />
      </ErrorBoundary>
    </>
  );
}

export default App;
