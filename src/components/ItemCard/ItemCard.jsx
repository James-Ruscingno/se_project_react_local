import "./ItemCard.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function ItemCard({ item, onCardClick, onCardLike, loggedIn }) {
  const currentUser = useContext(CurrentUserContext);

  const handleCardClick = () => {
    onCardClick(item);
  };

  
  const isLiked =
    currentUser && item.likes && item.likes.some(id => id === currentUser._id);

  
  const itemLikeButtonClassName = `card__like-button ${
    isLiked ? "card__like-button_liked" : "card__like-button_unliked"
  }`;

  
  const handleLike = () => {
    onCardLike({ id: item._id, isLiked });
  };

  return (
    <div className="card">
      <h2 className="card__name">{item.name}</h2>

      <img
        onClick={handleCardClick}
        className="card__image"
        src={item.imageUrl}
        alt={item.name}
      />

      
      {loggedIn && (
        <button
          className={itemLikeButtonClassName}
          onClick={handleLike}
          type="button"
        ></button>
      )}
    </div>
  );
}

export default ItemCard;
