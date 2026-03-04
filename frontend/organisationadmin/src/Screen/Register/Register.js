import { useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BrandingSection from "../../Component/BrandingSection/BrandingSection";
import Button from "../../Component/Button/Button";
import InputBox from "../../Component/InputBox/InputBox";
import { register } from "../../Redux/Authentication/action";
import { regex } from "../../Utils/Constant";
import "./Register.css";

function Register(props) {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    userId: "",
    password: "",
    fullName: "",
    confirmPassword: "",
    organisationId: "",
    userRole: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = (userData) => {
    const isValid =
      userData?.userId &&
      userData?.password &&
      userData?.fullName &&
      userData?.confirmPassword &&
      userData?.organisationId &&
      userData?.password === userData?.confirmPassword &&
      regex.userId?.test(userData?.userId) &&
      regex.password?.test(userData?.password) &&
      regex.text?.test(userData?.fullName) &&
      regex.organisationId?.test(userData?.organisationId);
    return isValid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm(user)) {
      toast.error("Please fill all fields correctly");
      return;
    }
    props.register(user);
    navigate("/");
  };

  return (
    <div className="register-container">
      {/* Left side - Branding */}
      <BrandingSection
        title="Create Account"
        subtitle="Join our platform and start managing your organizations."
        variant="default"
      />

      {/* Right side - Register Form */}
      <div className="login-form-wrapper">
        <div className="login-form-container">
          <div className="login-header">
            <h2 className="login-title">Sign Up</h2>
            <p className="login-subtitle">
              Please fill in your details to create an account
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <InputBox
              label="User ID"
              name="userId"
              type="text"
              placeholder="Enter user ID"
              value={user.userId}
              onChange={handleInputChange}
              required
              datacy="userId"
              noIcon
              hint="8-12 characters, letters, numbers, _ or ."
            />

            <InputBox
              label="Full Name"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={user.fullName}
              onChange={handleInputChange}
              required
              datacy="fullName"
              noIcon
              hint="Only letters and spaces allowed"
            />

            <InputBox
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={user.password}
              onChange={handleInputChange}
              required
              datacy="password"
              noIcon
              showPasswordToggle
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <InputBox
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              value={user.confirmPassword}
              onChange={handleInputChange}
              required
              datacy="confirmPassword"
              noIcon
              showPasswordToggle
              showPassword={showConfirmPassword}
              onTogglePassword={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            />

            <InputBox
              label="Organization ID"
              name="organisationId"
              type="text"
              placeholder="Enter organization ID"
              value={user.organisationId}
              onChange={handleInputChange}
              required
              datacy="organisationId"
              noIcon
              hint="Unique identifier for your organization"
            />

            <Button
              type="submit"
              value="Register"
              datacy="registerButton"
              disabled={!validateForm(user)}
              variant="primary"
              size="large"
              fullWidth
            />

            <div className="login-footer">
              <p className="signup-prompt">
                Already have an account?{" "}
                <a
                  href="/login"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/login");
                  }}
                >
                  Sign in
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const mapStateToProps = (state) => ({
  auth: state.auth,
});

const mapDispatchToProps = () => ({
  register: (user) => register(user),
});

export default connect(mapStateToProps, mapDispatchToProps)(Register);
