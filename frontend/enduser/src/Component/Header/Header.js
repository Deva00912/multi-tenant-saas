import Button from "../Button/Button";

const Header = ({ title, userName, onLogout }) => {
  return (
    <div className="org-header" data-cy="header-container-section">
      <h1 className="org-title" data-cy="header-title-section">
        {title}
      </h1>
      <div className="header-right" data-cy="header-right-container-section">
        <span className="welcome-text" data-cy="header-welcome-text-section">
          Welcome, {userName}
        </span>
        <Button
          className="logout-button"
          onClick={onLogout}
          value="Logout"
          datacy="header-logout-button"
        />
      </div>
    </div>
  );
};

export default Header;
