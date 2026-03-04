import { connect } from "react-redux";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ErrorBoundary from "./Component/ErrorBoundary/ErrorBoundary.js";
import Home from "./Screen/Home/Home.js";
import Login from "./Screen/Login/Login.js";
import Register from "./Screen/Register/Register.js";

const ProtectedRoute = ({ children, isLogged }) => {
  if (!isLogged) {
    return <Navigate to="/login" />;
  } else {
    return children;
  }
};

const PublicRoute = ({ children, isLogged }) => {
  if (isLogged) {
    return <Navigate to="/" />;
  }
  return children;
};

function App(props) {
  const navigate = useNavigate();

  const handleErrorBoundaryOnClick = () => {
    // auth.logOut();
    window.location.reload();
  };

  const checkedLoggedUser = () => {
    return props.auth.data && typeof props.auth.data.userId === "string"
      ? true
      : false;
  };

  return (
    <>
      <ErrorBoundary
        handleErrorBoundaryOnClick={() => {
          handleErrorBoundaryOnClick();
        }}
        navigate={navigate}
      >
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute isLogged={checkedLoggedUser()}>
                <Login navigate={navigate} auth={props?.auth} />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute isLogged={checkedLoggedUser()}>
                <Register navigate={navigate} auth={props?.auth} />
              </PublicRoute>
            }
          />

          <Route
            path="/"
            element={
              <ProtectedRoute isLogged={checkedLoggedUser()}>
                <Home navigate={navigate} auth={props.auth} />
              </ProtectedRoute>
            }
          />
        </Routes>
        <ToastContainer autoClose={1000} theme="dark" />
      </ErrorBoundary>
    </>
  );
}

const mapStateToProps = function (state) {
  return {
    auth: state.auth,
  };
};

const mapDispatchToProps = function () {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(App);
