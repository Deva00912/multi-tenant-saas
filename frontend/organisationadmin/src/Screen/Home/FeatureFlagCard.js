import Button from "../../Component/Button/Button";

const FeatureFlagCard = ({ flag, isSelected, onClick, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      true: { text: "Active", class: "status-active" },
      false: { text: "Inactive", class: "status-inactive" },
    };
    return statusMap[status] || { text: "Unknown", class: "status-unknown" };
  };

  const statusDisplay = getStatusDisplay(flag.featureStatus);

  return (
    <div
      className={`org-card ${isSelected ? "org-card-selected" : ""}`}
      onClick={onClick}
      data-cy={`flag-card-${flag.featureId}`}
    >
      <div className="org-card-header">
        <div className="org-card-title">
          <h3
            className="org-card-name"
            data-cy={`flag-name-${flag.featureName}`}
          >
            {flag.featureName}
          </h3>
          <span className="org-card-id" data-cy={`flag-id-${flag.featureId}`}>
            ID: {flag.featureId}
          </span>
        </div>
        <span
          className={`org-status-badge ${statusDisplay.class}`}
          data-cy={`flag-status-${flag.featureStatus}`}
        >
          {statusDisplay.text}
        </span>
      </div>

      <div className="org-card-details">
        <div className="org-detail-row">
          <span className="org-detail-label">Created By:</span>
          <span
            className="org-detail-value"
            data-cy={`flag-created-by-${flag.createdBy}`}
          >
            {flag.createdBy}
          </span>
        </div>
        <div className="org-detail-row">
          <span className="org-detail-label">User ID:</span>
          <span
            className="org-detail-value"
            data-cy={`flag-user-id-${flag.userId}`}
          >
            {flag.userId}
          </span>
        </div>
        <div className="org-detail-row">
          <span className="org-detail-label">Organization:</span>
          <span
            className="org-detail-value"
            data-cy={`flag-org-id-${flag.organisationId}`}
          >
            {flag.organisationId}
          </span>
        </div>
        <div className="org-detail-row">
          <span className="org-detail-label">Created:</span>
          <span
            className="org-detail-value"
            data-cy={`flag-created-at-${formatDate(flag.createdAt)}`}
          >
            {formatDate(flag.createdAt)}
          </span>
        </div>
        {flag.updatedAt && flag.updatedAt !== flag.createdAt && (
          <div
            className="org-detail-row"
            data-cy={`flag-updated-at-${formatDate(flag.updatedAt)}`}
          >
            <span className="org-detail-label">Updated:</span>
            <span className="org-detail-value">
              {formatDate(flag.updatedAt)}
            </span>
          </div>
        )}
      </div>

      {/* Action buttons for selected flag */}
      {isSelected && (
        <div className="org-card-actions">
          <Button
            className="org-action-btn edit-btn"
            value="Edit"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(flag);
            }}
            datacy={`edit-flag-${flag.featureId}`}
          />
          <Button
            className="org-action-btn delete-btn"
            value="Delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(flag);
            }}
            datacy={`delete-flag-${flag.featureId}`}
          />
        </div>
      )}
    </div>
  );
};

export default FeatureFlagCard;
