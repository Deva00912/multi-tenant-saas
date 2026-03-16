import { useState } from "react";
import { connect } from "react-redux";
import { toast } from "react-toastify";
import BrandingSection from "../../Component/BrandingSection/BrandingSection";
import Button from "../../Component/Button/Button";
import InputBox from "../../Component/InputBox/InputBox";
import { logInUser } from "../../Redux/Authentication/action";
import { regex } from "../../Utils/Constant";
import "./Login.css";

function Login(props) {
  const [user, setUser] = useState({ userId: "", password: "" });

  const validateLoginData = () => {
    return (
      user.userId &&
      user.password &&
      regex.userId.test(user.userId) &&
      regex.password.test(user.password)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateLoginData()) {
      return toast.error("Entered details is wrong!");
    }
    props.logInUser(user);
    props.navigate("/");
  };

  const handleInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="login-container">
      {/* Left side - Branding */}
      <BrandingSection
        title="Welcome Back!"
        subtitle="Access your dashboard, manage tasks, and collaborate with your team."
        variant="default"
      />

      {/* Right side - Login Form */}
      <div className="login-form-wrapper">
        <div className="login-form-container">
          <div className="login-header">
            <h2 className="login-title">Sign In</h2>
            <p className="login-subtitle">
              Please enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <InputBox
              label="User ID"
              name="userId"
              type="text"
              placeholder="Enter user ID (8-12 chars, letters, numbers, _ .)"
              value={user.userId}
              onChange={handleInputChange}
              required
              datacy="userId"
              noIcon
              hint="8-12 characters, letters, numbers, _ or ."
            />

            <InputBox
              label="Password"
              name="password"
              type="password"
              placeholder="Enter password"
              value={user.password}
              onChange={handleInputChange}
              required
              datacy="password"
              noIcon
            />

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" /> Remember me
              </label>
              <a href="/forgot-password" className="forgot-password">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              value="Sign In"
              datacy="logInButton"
              className="login-button"
            />

            <div className="login-footer">
              <p className="signup-prompt">
                Don't have an account? <a href="/signup">Sign up</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const mapStateToProps = function (state) {
  return {
    auth: state.auth,
  };
};

const mapDispatchToProps = function () {
  return {
    logInUser: (user) => logInUser(user),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);
