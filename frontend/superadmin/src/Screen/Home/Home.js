import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./Home.css";
import { connect } from "react-redux";
import { logOut } from "../../Redux/Authentication/action";
import {
  addOrganisation,
  clearOrganisations,
  deleteOrganisation,
  updateOrganisation,
  getOrganisations,
} from "../../Redux/Organisation/action";
import Button from "../../Component/Button/Button";
import OrganisationForm from "./OrganisationForm";
import OrganisationCard from "./OrganisationCard";
import Header from "../../Component/Header/Header";

const Home = (props) => {
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { auth, organisations, loading } = props;

  useEffect(() => {
    if (!auth) return;
    if (auth.userRole === "superadmin" && auth.userId && auth.token) {
      props.getOrganisations(auth.userId, auth.token);
    }
    // eslint-disable-next-line
  }, [auth?.userId, auth?.userRole, auth?.token, props.getOrganisations]);

  const organisationsList = Object.values(organisations?.data || {});

  const validateOrganisationForm = useCallback((formData) => {
    const errors = [];
    if (!formData.organisationName?.trim()) {
      errors.push("Organization name is required");
    }
    if (!formData.organisationId?.trim()) {
      errors.push("Organization ID is required");
    }
    return errors;
  }, []);

  const handleCreateSubmit = async (formData) => {
    const errors = validateOrganisationForm(formData);
    if (errors.length > 0) {
      errors.forEach((error) => toast.error(error));
      return;
    }

    const organisationData = {
      ...formData,
      organisationSuperAdminId: auth.userId,
    };

    setIsSubmitting(true);
    try {
      await props.addOrganisation(organisationData, auth.token);
      setIsCreating(false);
    } catch (error) {
      toast.error(error.message || "Failed to create organization");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    props.logOut();
  };

  if (!auth) {
    return <div className="loading-container">Loading auth...</div>;
  }

  if (loading) {
    return <div className="loading-container">Loading organisations...</div>;
  }

  return (
    <div className="org-management-container">
      <Header
        title="Multi-Tenant SaaS Dashboard"
        userName={auth.userId}
        onLogout={handleLogout}
      />

      <div className="org-main-content">
        {/* Left Side - Organizations List */}
        <div className="org-list-section">
          <div className="org-list-header">
            <h2>Organizations</h2>
            <span className="org-count" data-cy={`organisations-count`}>
              {organisationsList.length} total
            </span>
          </div>

          <div className="org-list" data-cy={`organisations-list-section`}>
            {organisationsList.length > 0 ? (
              organisationsList.map((org) => (
                <OrganisationCard
                  key={org.organisationId}
                  org={org}
                  isSelected={
                    selectedOrg?.organisationId === org.organisationId
                  }
                  onClick={() => setSelectedOrg(org)}
                />
              ))
            ) : (
              <div
                className="org-empty-state"
                data-cy="no-organizations-found-fallback"
              >
                <p>No organizations found</p>
                <Button
                  className="org-create-btn-empty"
                  onClick={() => setIsCreating(true)}
                  value="Create Your First Organization"
                  datacy="no-org-fallback-form-create-your-organisation-button"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Create Organization Form */}
        <div className="org-form-section" data-cy="create-organization-form">
          {!isCreating ? (
            <EmptyState onAction={() => setIsCreating(true)} />
          ) : (
            <OrganisationForm
              onSubmit={handleCreateSubmit}
              onCancel={() => setIsCreating(false)}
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
      <div className="placeholder-icon" data-cy="create-org-placeholder-icon">
        {icon || "🏢"}
      </div>
      <h3>{title || "Create New Organization"}</h3>
      <p>
        {description || "Add a new organization to your multi-tenant platform"}
      </p>
      <Button
        className="org-create-btn"
        onClick={onAction}
        value={actionLabel || "+ New Organization"}
        datacy="empty-state-form-create-organisation-button"
      />
    </div>
  );
};

const mapStateToProps = (state) => ({
  organisations: state.organisations,
  auth: state.auth?.data,
  loading: state.auth?.loading,
});

const mapDispatchToProps = function () {
  return {
    addOrganisation: (organisation, token) =>
      addOrganisation(organisation, token),
    updateOrganisation: (newOrganisationData, token) =>
      updateOrganisation(newOrganisationData, token),
    deleteOrganisation: (organisation, token) =>
      deleteOrganisation(organisation, token),
    getOrganisations: (superAdminId, token) =>
      getOrganisations(superAdminId, token),
    clearOrganisations: () => clearOrganisations(),
    logOut: () => logOut(),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
