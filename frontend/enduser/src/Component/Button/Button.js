import React from "react";
import PropTypes from "prop-types";
import "./Button.css";

export default function Button(props) {
  const getButtonClass = () => {
    let baseClass = "button-base";

    if (props.disabled) {
      baseClass += " button-disabled";
    } else if (props.className?.includes("btn-primary")) {
      baseClass += " button-primary";
    } else if (props.className?.includes("btn-secondary")) {
      baseClass += " button-secondary";
    } else {
      baseClass += " button-default";
    }

    return `${baseClass} ${props.className || ""}`;
  };

  return (
    <button
      className={getButtonClass()}
      type={props.type}
      onClick={props.onClick}
      disabled={props.disabled}
      data-cy={props.datacy || "buttonType"}
    >
      {props.value}
      {props.children}
    </button>
  );
}

Button.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  datacy: PropTypes.string,
  value: PropTypes.string,
  children: PropTypes.node,
};

Button.defaultProps = {
  className: "",
  type: "button",
  onClick: () => {},
  disabled: false,
  datacy: undefined,
  value: undefined,
  children: null,
};
