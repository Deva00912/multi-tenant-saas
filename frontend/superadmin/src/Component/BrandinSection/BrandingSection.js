import React from "react";
import PropTypes from "prop-types";

const BrandingSection = ({
  title,
  subtitle,
  features,
  variant = "default",
}) => {
  // Default features by variant
  const featureSets = {
    default: [
      { icon: "✓", text: "Secure Authentication" },
      { icon: "✓", text: "Role-Based Access" },
      { icon: "✓", text: "Multi-Tenant Support" },
    ],
    register: [
      { icon: "✨", text: "Free Trial" },
      { icon: "🔒", text: "No Credit Card Required" },
      { icon: "💬", text: "24/7 Support" },
    ],
    welcome: [
      { icon: "🚀", text: "Get Started Fast" },
      { icon: "📊", text: "Real-time Analytics" },
      { icon: "🔔", text: "Smart Notifications" },
    ],
  };

  const displayFeatures =
    features || featureSets[variant] || featureSets.default;

  return (
    <div className="login-branding" data-cy="login-branding-section">
      <div className="branding-content" data-cy="branding-content-section">
        <h1 className="branding-title" data-cy="branding-title-section">
          {title}
        </h1>
        <p className="branding-subtitle" data-cy="branding-subtitle-section">
          {subtitle}
        </p>

        <div className="branding-features" data-cy="branding-features-section">
          {displayFeatures.map((feature, index) => (
            <div
              className="feature-item"
              data-cy={`branding-feature-item-${index}`}
              key={index}
            >
              <span
                className="feature-icon"
                data-cy={`branding-feature-item-icon-${index}`}
              >
                {feature.icon}
              </span>
              <span data-cy={`branding-feature-item-text-${index}`}>
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="branding-decoration"
        data-cy="branding-decoration-section"
      >
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
    </div>
  );
};

BrandingSection.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  features: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.node,
      text: PropTypes.string.isRequired,
    }),
  ),
  variant: PropTypes.oneOf(["default", "register", "welcome"]),
};

export default BrandingSection;
