import { useState } from "react";
import Button from "../../Component/Button/Button";
import InputBox from "../../Component/InputBox/InputBox";

const FeatureFlagForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const [formData, setFormData] = useState(
    initialData || {
      featureName: "",
      featureStatus: true, // Note: featureStatus, not status
      organisationId: "", // Added organisationId
    },
  );

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="org-form-container">
      <div className="org-form-header">
        <h2>{initialData ? "Edit Feature Flag" : "Create Feature Flag"}</h2>
        <Button
          className="org-form-close"
          onClick={onCancel}
          value="✕"
          datacy="close-x-icon-button"
        />
      </div>

      <form onSubmit={handleSubmit} className="org-form">
        <div className="form-group">
          <InputBox
            label="Feature Name"
            name="featureName" // Changed from flagName to featureName
            type="text"
            value={formData.featureName}
            onChange={handleInputChange}
            placeholder="Enter feature name"
            required
            className="form-input"
            datacy="feature-name-input-box"
          />
        </div>

        {/* organisationId field - hidden but required, will be set from auth */}
        <input
          type="hidden"
          name="organisationId"
          value={formData.organisationId}
        />

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="featureStatus" // Changed from status to featureStatus
              checked={formData.featureStatus}
              onChange={handleInputChange}
              className="form-checkbox"
              datacy="feature-status-input-box"
            />
            <span>Active Status</span>
          </label>
        </div>

        <div className="form-actions">
          <Button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            value="Cancel"
            datacy="form-cancel-button"
            disabled={isSubmitting}
          />
          <Button
            type="submit"
            className="btn-primary"
            value={
              isSubmitting ? "Saving..." : initialData ? "Update" : "Create"
            }
            datacy="create-flag-button"
            disabled={isSubmitting}
          />
        </div>
      </form>
    </div>
  );
};

export default FeatureFlagForm;
