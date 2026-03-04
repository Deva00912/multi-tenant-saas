import { useState } from "react";
import PropTypes from "prop-types";
import { regex } from "../../Utils/Constant";
import "./InputBox.css";

export default function InputBox(props) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);

  function formValidation(value) {
    if (!touched && !value) return errors;

    let newErrors = { ...errors };

    switch (props?.name) {
      case "fullName":
        if (props?.required && !value) {
          newErrors.fullName = "Full name can't be blank";
        } else if (value && !regex.text.test(value)) {
          console.log("name regex failed & called");
          newErrors.fullName = "Name is invalid";
        } else {
          delete newErrors.fullName;
        }
        break;
      case "userId":
        if (props?.required && !value) {
          newErrors.userId = "User ID can't be blank";
        } else if (value && !regex.userId.test(value)) {
          newErrors.userId = "User ID is invalid";
        } else {
          delete newErrors.userId;
        }
        break;
      case "password":
        if (props?.required && !value) {
          newErrors.password = "Password can't be blank";
        } else if (value && !regex.password.test(value)) {
          newErrors.password = "Invalid Password Format";
        } else {
          delete newErrors.password;
        }
        break;
      case "confirmPassword":
        if (props?.required && !value) {
          newErrors.confirmPassword = "Confirm password can't be blank";
        } else if (value && !regex.password.test(value)) {
          newErrors.confirmPassword = "Invalid Password Format";
        } else {
          delete newErrors.confirmPassword;
        }
        break;
      case "organisationName":
        if (props?.required && !value) {
          newErrors.organisationName = "Organization name can't be blank";
        } else if (value && !regex.organisationName?.test(value)) {
          newErrors.organisationName = "Organization name is invalid";
        } else {
          delete newErrors.organisationName;
        }
        break;
      case "organisationId":
        if (props?.required && !value) {
          newErrors.organisationId = "Organization ID can't be blank";
        } else if (value && !regex.organisationId?.test(value)) {
          newErrors.organisationId = "Organization ID is invalid";
        } else {
          delete newErrors.organisationId;
        }
        break;
      case "organisationSuperAdminId":
        if (props?.required && !value) {
          newErrors.organisationSuperAdminId = "Super Admin ID can't be blank";
        } else {
          delete newErrors.organisationSuperAdminId;
        }
        break;
      case "organisationAdminId":
        if (props?.required && !value) {
          newErrors.organisationAdminId = "Admin ID can't be blank";
        } else {
          delete newErrors.organisationAdminId;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  }

  const handleChange = (e) => {
    const { value } = e.target;
    formValidation(value);
    if (props?.onChange) {
      props?.onChange(e);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    formValidation(props?.value || "");
  };

  const inputId = `input-${props?.name}-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div
      className={`inputbox-container ${props?.className}`}
      data-cy={`${props?.name}-inputbox-container`}
    >
      {props?.label && (
        <label
          htmlFor={inputId}
          className="input-label"
          data-cy={`${props?.name}-label`}
        >
          {props?.label}
          {props?.required && (
            <span className="required" data-cy={`${props?.name}-required`}>
              {" "}
              *
            </span>
          )}
        </label>
      )}

      <div className={`input-wrapper ${props?.noIcon ? "no-icon" : ""}`}>
        {props?.icon && !props?.noIcon && (
          <span className="input-icon" data-cy={`${props?.name}-icon`}>
            {props?.icon}
          </span>
        )}

        <input
          id={inputId}
          className={`inputbox-field ${errors[props?.name] ? "input-error" : ""} ${props?.noIcon ? "no-icon-input" : ""}`}
          disabled={props?.disabled}
          value={props?.value}
          name={props?.name}
          type={
            props?.showPasswordToggle && props?.showPassword
              ? "text"
              : props?.type
          }
          placeholder={props?.placeholder}
          data-cy={props?.datacy || "textInputBox"}
          onChange={handleChange}
          onBlur={handleBlur}
          required={props?.required}
          {...props?.rest}
        />

        {props?.showPasswordToggle && (
          <button
            type="button"
            className="password-toggle"
            onClick={props?.onTogglePassword}
            tabIndex="-1"
            data-cy={`${props?.name}-toggle-password-button`}
          >
            {props?.showPassword ? "👁️" : "👁️‍🗨️"}
          </button>
        )}
      </div>

      {props?.hint && !errors[props?.name] && (
        <small className="input-hint" data-cy={`${props?.name}-input-hint`}>
          {props?.hint}
        </small>
      )}
      {errors[props?.name] && (
        <div className="input-error-message" data-cy={`${props?.name}-error`}>
          {errors[props?.name]}
        </div>
      )}
    </div>
  );
}

InputBox.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  datacy: PropTypes.string,
  icon: PropTypes.node,
  hint: PropTypes.string,
  showPasswordToggle: PropTypes.bool,
  onTogglePassword: PropTypes.func,
  showPassword: PropTypes.bool,
  error: PropTypes.string,
  noIcon: PropTypes.bool,
};

InputBox.defaultProps = {
  label: "",
  type: "text",
  placeholder: "",
  value: "",
  onChange: () => {},
  required: false,
  disabled: false,
  className: "",
  datacy: undefined,
  icon: null,
  hint: "",
  showPasswordToggle: false,
  onTogglePassword: () => {},
  showPassword: false,
  error: "",
  noIcon: false,
};
