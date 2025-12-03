import "./Sidebar.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function SideBar({ onEditProfile, onSignOut }) {
  const currentUser = useContext(CurrentUserContext);

  const placeholderInitial = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "?";

  return (
    <div className="sidebar">
      {currentUser?.avatar ? (
        <img
          className="sidebar__avatar"
          src={currentUser.avatar}
          alt={currentUser.name}
        />
      ) : (
        <div className="sidebar__avatar sidebar__avatar_placeholder">
          {placeholderInitial}
        </div>
      )}

      <p className="sidebar__username">{currentUser?.name || "User"}</p>

      <button className="sidebar__edit-button" onClick={onEditProfile}>
        Edit Profile
      </button>

      <button className="sidebar__signout-button" onClick={onSignOut}>
        Sign Out
      </button>
    </div>
  );
}

export default SideBar;