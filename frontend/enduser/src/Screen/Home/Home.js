import { useState } from "react";
import { toast } from "react-toastify";
import Button from "../../Component/Button/Button";
import InputBox from "../../Component/InputBox/InputBox";
import { checkOrganisationFeatureFlagApi } from "../../Services/Api/featureFlag";
import "./Home.css";
import { regex } from "../../Utils/Constant";

const Home = () => {
  const [formData, setFormData] = useState({
    featureName: "",
    organisationId: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const validateForm = () => {
    return (
      formData?.featureName &&
      formData?.organisationId &&
      regex.organisationId.test(formData?.organisationId)
    );
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (!formData?.organisationId.trim()) {
        throw new Error("Organization ID is required");
      }
      if (!formData?.featureName.trim()) {
        throw new Error("Feature name is required");
      }
      setIsLoading(true);
      setResult(null);
      const response = await checkOrganisationFeatureFlagApi(
        formData?.organisationId,
        formData?.featureName,
      );
      // Check if feature data exists
      if (!response.data || response.data.length === 0) {
        setResult(null);
        throw new Error(
          `Feature "${formData?.featureName}" not found for this organization`,
        );
      }
      const resultData = {
        featureName: formData?.featureName,
        organisationId: formData?.organisationId,
        enabled: response.data[0].featureStatus || false,
        message: response.data[0].featureStatus
          ? "Feature is enabled"
          : "Feature is disabled",
        timestamp: new Date().toISOString(),
        featureId: response.data[0].featureId,
        createdBy: response.data[0].createdBy,
      };
      setResult(resultData);
      if (response.data[0].featureStatus) {
        toast.success(
          `Feature "${formData?.featureName}" is enabled for your organization!`,
        );
      } else {
        toast.info(
          `Feature "${formData?.featureName}" is disabled for your organization.`,
        );
      }
    } catch (error) {
      toast.error(error.message || "Failed to check feature status");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="user-check-container">
      <div className="user-check-card">
        <div className="user-check-header">
          <h1 className="user-check-title">Feature Flag Check</h1>
          <p className="user-check-subtitle">
            Check if a feature is enabled for your organization
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          onChange={(e) => {
            setFormData({
              ...formData,
              [e.target.name]: e.target.value,
            });
          }}
          className="user-check-form"
        >
          <InputBox
            label="Organization ID"
            name="organisationId"
            type="text"
            placeholder="Enter your organization ID"
            value={formData?.organisationId}
            required
            datacy="organisation-id-input-box"
            noIcon
            hint="Your unique organization identifier"
          />

          <InputBox
            label="Feature Name"
            name="featureName"
            type="text"
            placeholder="e.g., dark_mode, beta_features"
            value={formData?.featureName}
            required
            datacy="feature-name-input-box"
            noIcon
            hint="Enter the feature name you want to check"
          />

          <Button
            type="submit"
            value={isLoading ? "Checking..." : "Check Feature"}
            datacy="check-feature-button"
            disabled={!validateForm() || isLoading}
            variant="primary"
            size="large"
            fullWidth
          />
        </form>

        {result && (
          <div
            className={`result-container ${result.enabled ? "enabled" : "disabled"}`}
          >
            <div className="result-header">
              <span className="result-icon">
                {result.enabled ? "✅" : "❌"}
              </span>
              <h3 className="result-title">
                {result.enabled ? "Feature Enabled" : "Feature Disabled"}
              </h3>
            </div>

            <div className="result-details">
              <div className="result-item">
                <span className="result-label">Feature:</span>
                <span className="result-value">{result.featureName}</span>
              </div>

              <div className="result-item">
                <span className="result-label">Organization:</span>
                <span className="result-value">{result.organisationId}</span>
              </div>

              <div className="result-item">
                <span className="result-label">Status:</span>
                <span
                  className={`result-status ${result.enabled ? "status-enabled" : "status-disabled"}`}
                >
                  {result.enabled ? "ENABLED" : "DISABLED"}
                </span>
              </div>

              {result.featureId && (
                <div className="result-item">
                  <span className="result-label">Feature ID:</span>
                  <span className="result-value">{result.featureId}</span>
                </div>
              )}

              <div className="result-item timestamp">
                <span className="result-label">Checked at:</span>
                <span className="result-value">
                  {new Date(result.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="user-check-footer">
          <p className="footer-text">
            Check feature flag status for your organization. Enter your
            Organization ID and Feature Name to verify if a feature is enabled.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
