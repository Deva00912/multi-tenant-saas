import { useState } from "react";
import Button from "../../Component/Button/Button";
import InputBox from "../../Component/InputBox/InputBox";

const OrganisationForm = ({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting,
}) => {
  const [formData, setFormData] = useState(
    initialData || {
      organisationName: "",
      organisationId: "",
      organisationAdminId: "",
      status: true,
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
        <h2>{initialData ? "Edit Organization" : "Create Organization"}</h2>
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
            label="Organization Name"
            name="organisationName"
            type="text"
            value={formData.organisationName}
            onChange={handleInputChange}
            placeholder="Enter organization name"
            required
            className="form-input"
            datacy="organisation-name-input-box"
          />
        </div>

        <div className="form-group">
          <InputBox
            label="Organization ID"
            name="organisationId"
            type="text"
            value={formData.organisationId}
            onChange={handleInputChange}
            placeholder="e.g., org_1234"
            required
            hint="Unique identifier for the organization"
            className="form-input"
            datacy="organisation-id-input-box"
          />
        </div>

        <div className="form-group">
          <InputBox
            label="Organization Admin ID"
            name="organisationAdminId"
            type="text"
            value={formData.organisationAdminId}
            onChange={handleInputChange}
            placeholder="Enter admin ID (optional)"
            className="form-input"
            datacy="organisation-admin-id-input-box"
          />
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="status"
              checked={formData.status}
              onChange={handleInputChange}
              className="form-checkbox"
              datacy="organisation-status-input-box"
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
            datacy="create-organisation-button"
            disabled={isSubmitting}
          />
        </div>
      </form>
    </div>
  );
};

export default OrganisationForm;
