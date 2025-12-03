import "./Header.css";
import logo from "../../assets/logo.svg";
import avatarPlaceholder from "../../assets/avatar.svg";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import { Link } from "react-router-dom";

import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function Header({ handleAddClick, weatherData, loggedIn, setActiveModal }) {
  const currentUser = useContext(CurrentUserContext);

  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  const handleLoginClick = () => setActiveModal("login");
  const handleRegisterClick = () => setActiveModal("register");

  const renderAvatar = () => {
    if (currentUser?.avatar) {
      return (
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="header__avatar"
        />
      );
    }

    
    const firstLetter = currentUser?.name?.[0]?.toUpperCase() || "?";

    return (
      <div className="header__avatar-placeholder">
        {firstLetter}
      </div>
    );
  };

  return (
    <header className="header">
      <Link to="/">
        <img className="header__logo" alt="WTWR Logo" src={logo} />
      </Link>

      <p className="header__date-and-location">
        {currentDate}, {weatherData.city}
      </p>

      <div className="header__controls">
        <ToggleSwitch />
        {loggedIn && (
          <button
            onClick={handleAddClick}
            type="button"
            className="header__add-clothes-btn"
          >
            + Add clothes
          </button>
        )}
      </div>

      
      {loggedIn && currentUser ? (
        <div className="header__user-container">
          <Link to="/profile" className="header__user-container">
            <p className="header__username">{currentUser.name}</p>
            {renderAvatar()}
          </Link>
        </div>
      ) : (
        <div className="header__auth-buttons">
          <button
            className="header__login-btn"
            onClick={handleLoginClick}
          >
            Log in
          </button>
          <button
            className="header__register-btn"
            onClick={handleRegisterClick}
          >
            Sign up
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
