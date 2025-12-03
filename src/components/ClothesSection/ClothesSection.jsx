import { useContext } from "react";
import ItemCard from "../ItemCard/ItemCard";
import "./ClothesSection.css";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function ClothesSection({ clothingItems, onCardClick, onAddClick }) {
  const currentUser = useContext(CurrentUserContext);

 
  const userItems = clothingItems.filter(
    (item) => item.owner === currentUser?._id
  );

  return (
    <div className="clothes-section">
      <div className="clothes__section-header">
        <p className="clothes__section-title">Your items</p>
        <button className="clothes__section-button" onClick={onAddClick}>
          + Add New
        </button>
      </div>

      <ul className="cards__list">
        {userItems.map((item) => (
          <li key={item._id} className="cards__list-item">
            <ItemCard
              key={item._id}
              item={item}
              onCardClick={onCardClick}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClothesSection;
