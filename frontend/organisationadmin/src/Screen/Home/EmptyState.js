import React from "react";
import Button from "../../Component/Button/Button";

const EmptyState = ({ type = "form", onAction }) => {
  const config = {
    list: {
      containerClass: "org-empty-state",
      icon: "🏷️",
      title: "No Feature Flags Found",
      description: "Get started by creating your first feature flag",
      buttonText: "Create Your First Feature Flag",
      iconCy: "empty-list-icon",
      buttonCy: "empty-list-create-button",
    },
    form: {
      containerClass: "org-form-placeholder",
      icon: "🏷️",
      title: "Create New Feature Flag",
      description: "Add a new feature flag to control your application",
      buttonText: "+ New Feature Flag",
      iconCy: "create-flag-placeholder-icon",
      buttonCy: "empty-state-create-flag-button",
    },
  };

  const {
    containerClass,
    icon,
    title,
    description,
    buttonText,
    iconCy,
    buttonCy,
  } = config[type];

  return (
    <div className={containerClass} data-cy={`empty-state-${type}`}>
      <div className="placeholder-icon" data-cy={iconCy}>
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Button
        className={type === "list" ? "org-create-btn-empty" : "org-create-btn"}
        onClick={onAction}
        value={buttonText}
        datacy={buttonCy}
      />
    </div>
  );
};

export default EmptyState;
