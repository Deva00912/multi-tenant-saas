import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./Home.css";
import { connect } from "react-redux";
import { logOut } from "../../Redux/Authentication/action";
import {
  addFeatureFlag,
  updateFeatureFlag,
  deleteFeatureFlag,
  getOrganisationFeatureFlags,
} from "../../Redux/FeatureFlag/action";
import Button from "../../Component/Button/Button";
import Header from "../../Component/Header/Header";
import FeatureFlagForm from "./FeatureFlagForm";
import FeatureFlagCard from "./FeatureFlagCard";

const Home = (props) => {
  const [selectedFlag, setSelectedFlag] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editData, setEditData] = useState(null);

  const { auth, featureFlags, loading } = props;

  useEffect(() => {
    if (!auth) return;
    if (
      auth.userRole === "organisationadmin" &&
      auth.organisationId &&
      auth.token
    ) {
      props.getOrganisationFeatureFlags(auth.organisationId, auth.token);
    }
    // eslint-disable-next-line
  }, [auth?.userId, auth?.userRole, auth?.token, auth?.organisationId]);

  const flagsList = featureFlags;

  const validateFlagForm = useCallback((formData, isEdit = false) => {
    const errors = [];
    if (!formData.featureName?.trim()) {
      errors.push("Feature name is required");
    }
    return errors;
  }, []);

  const handleCreateSubmit = async (formData) => {
    const errors = validateFlagForm(formData, false);
    if (errors.length > 0) {
      errors.forEach((error) => toast.error(error));
      return;
    }

    // Prepare data according to AddFeatureSchema
    const flagData = {
      userId: auth.userId,
      featureName: formData.featureName,
      featureStatus: formData.featureStatus,
      organisationId: auth.organisationId, // From auth, not from form
    };

    setIsSubmitting(true);
    try {
      await props.addFeatureFlag(flagData, auth.token);
      setIsCreating(false);
    } catch (error) {
      toast.error(error.message || "Failed to create feature flag");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    const errors = validateFlagForm(formData, true);
    if (errors.length > 0) {
      errors.forEach((error) => toast.error(error));
      return;
    }

    // Prepare data according to UpdateFeatureSchema
    const flagData = {
      userId: auth.userId,
      featureName: formData.featureName,
      featureStatus: formData.featureStatus,
      featureId: editData.featureId,
      createdBy: editData.createdBy,
      organisationId: auth.organisationId,
      createdAt: editData.createdAt,
      updatedAt: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      await props.updateFeatureFlag(flagData, auth.token);
      setIsEditing(false);
      setEditData(null);
      setSelectedFlag(null);
    } catch (error) {
      toast.error(error.message || "Failed to update feature flag");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (flag) => {
    if (
      window.confirm(`Are you sure you want to delete "${flag.featureName}"?`)
    ) {
      try {
        await props.deleteFeatureFlag(flag, auth.token);
        setSelectedFlag(null);
      } catch (error) {
        toast.error(error.message || "Failed to delete feature flag");
      }
    }
  };

  const handleEdit = (flag) => {
    setEditData(flag);
    setIsEditing(true);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setEditData(null);
  };

  const handleLogout = () => {
    props.logOut();
  };

  if (!auth) {
    return <div className="loading-container">Loading auth...</div>;
  }

  if (loading) {
    return <div className="loading-container">Loading feature flags...</div>;
  }

  // Determine which form to show
  const showForm = isCreating || isEditing;
  const formInitialData = isEditing ? editData : null;
  const formSubmitHandler = isEditing ? handleEditSubmit : handleCreateSubmit;

  return (
    <div className="org-management-container">
      <Header
        title="Feature Flag Dashboard"
        userName={auth.userId}
        onLogout={handleLogout}
      />

      <div className="org-main-content">
        {/* Left Side - Feature Flags List */}
        <div className="org-list-section">
          <div className="org-list-header">
            <h2>Feature Flags</h2>
            <span className="org-count" data-cy="feature-flags-count">
              {flagsList.length} total
            </span>
          </div>

          <div className="org-list" data-cy="feature-flags-list-section">
            {flagsList.length > 0 ? (
              flagsList.map((flag) => (
                <FeatureFlagCard
                  key={flag.featureId}
                  flag={flag}
                  isSelected={selectedFlag?.featureId === flag.featureId}
                  onClick={() => setSelectedFlag(flag)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <div
                className="org-empty-state"
                data-cy="no-feature-flags-fallback"
              >
                <p>No feature flags found</p>
                <Button
                  className="org-create-btn-empty"
                  onClick={() => setIsCreating(true)}
                  value="Create Your First Feature Flag"
                  datacy="no-flag-fallback-create-button"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Create/Edit Feature Flag Form */}
        <div className="org-form-section" data-cy="create-feature-flag-form">
          {!showForm ? (
            <EmptyState onAction={() => setIsCreating(true)} />
          ) : (
            <FeatureFlagForm
              initialData={formInitialData}
              onSubmit={formSubmitHandler}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ onAction, actionLabel, icon, title, description }) => {
  return (
    <div className="org-form-placeholder">
      <div className="placeholder-icon" data-cy="create-flag-placeholder-icon">
        {icon || "🏷️"}
      </div>
      <h3>{title || "Create New Feature Flag"}</h3>
      <p>
        {description || "Add a new feature flag to control your application"}
      </p>
      <Button
        className="org-create-btn"
        onClick={onAction}
        value={actionLabel || "+ New Feature Flag"}
        datacy="empty-state-create-flag-button"
      />
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    featureFlags: state.featureFlags?.data?.[state.auth?.data?.userId] || [], // Get flags for current user
    auth: state.auth?.data,
    isLoading: state.featureFlags?.loading,
  };
};

const mapDispatchToProps = () => {
  return {
    addFeatureFlag: (featureFlag, token) => addFeatureFlag(featureFlag, token),
    updateFeatureFlag: (newFeatureFlagData, token) =>
      updateFeatureFlag(newFeatureFlagData, token),
    deleteFeatureFlag: (featureFlag, token) =>
      deleteFeatureFlag(featureFlag, token),
    getOrganisationFeatureFlags: (organisationId, token) =>
      getOrganisationFeatureFlags(organisationId, token),
    logOut,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
