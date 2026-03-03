import React from "react";

const OrganisationCard = ({ org, isSelected, onClick }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      pending_admin: { text: "Pending Admin", class: "status-pending" },
      active: { text: "Active", class: "status-active" },
      inactive: { text: "Inactive", class: "status-inactive" },
    };
    return statusMap[status] || { text: status, class: "status-unknown" };
  };

  const statusDisplay = getStatusDisplay(org.status);

  return (
    <div
      className={`org-card ${isSelected ? "org-card-selected" : ""}`}
      onClick={onClick}
      data-cy={`org-card-${org.organisationId}`}
    >
      <div className="org-card-header">
        <div className="org-card-title">
          <h3
            className="org-card-name"
            data-cy={`$org-card-name-${org.organisationName}`}
          >
            {org.organisationName}
          </h3>
          <span
            className="org-card-id"
            data-cy={`$org-card-id-${org.organisationId}`}
          >
            ID: {org.organisationId}
          </span>
        </div>
        <span
          className={`org-status-badge ${statusDisplay.class}`}
          data-cy={`$org-card-status-text-${statusDisplay.text}`}
        >
          {statusDisplay.text}
        </span>
      </div>

      <div className="org-card-details">
        <div className="org-detail-row">
          <span className="org-detail-label">Super Admin:</span>
          <span
            className="org-detail-value"
            data-cy={`$org-card-super-admin-id-${org.organisationSuperAdminId}`}
          >
            {org.organisationSuperAdminId}
          </span>
        </div>
        <div className="org-detail-row">
          <span className="org-detail-label">Admin:</span>
          <span
            className="org-detail-value"
            data-cy={`$org-card-super-admin-id-${org.organisationAdminId || "Not assigned"}`}
          >
            {org.organisationAdminId || "Not assigned"}
          </span>
        </div>
        <div className="org-detail-row">
          <span className="org-detail-label">Created:</span>
          <span
            className="org-detail-value"
            data-cy={`$org-card-created-at-${formatDate(org.createdAt)}`}
          >
            {formatDate(org.createdAt)}
          </span>
        </div>
        {org.updatedAt && org.updatedAt !== org.createdAt && (
          <div
            className="org-detail-row"
            data-cy={`$org-card-updated-at-${formatDate(org.updatedAt)}`}
          >
            <span className="org-detail-label">Updated:</span>
            <span className="org-detail-value">
              {formatDate(org.updatedAt)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganisationCard;
