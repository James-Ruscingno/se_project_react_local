import { useState, useContext } from "react";
import "./ItemModal.css";
import closeIcon from "../../assets/close.svg";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function ItemModal({
  activeModal,
  handleCloseClick,
  card,
  handleDeleteItem,
}) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const currentUser = useContext(CurrentUserContext);

  
  const isOwn = card?.owner === currentUser?._id;

  const openConfirmModal = () => {
    setIsConfirmOpen(true);
    handleCloseClick();
  };

  const closeConfirmModal = () => setIsConfirmOpen(false);

  const handleDeleteConfirm = () => {
    handleDeleteItem(card._id);
    handleCloseClick();
    setIsConfirmOpen(false);
  };

  return (
    <>
      <div className={`modal ${activeModal === "preview" ? "modal_opened" : ""}`}>
        <div className="modal__content modal__content_type_image">
          <div className="modal__image-wrapper">
            <button
              onClick={handleCloseClick}
              type="button"
              className="modal__close"
            >
              <img src={closeIcon} alt="close" />
            </button>

            <img src={card.imageUrl} alt={card.name} className="modal__image" />

            <div className="modal__footer">
              <h2 className="modal__caption">{card.name}</h2>
              <p className="modal__weather">Weather: {card.weather}</p>

      
              {isOwn && (
                <button
                  className="modal__delete-button"
                  onClick={openConfirmModal}
                >
                  Delete Item
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {isConfirmOpen && (
        <div className="modal modal_opened modal__confirm">
          <div className="modal__content modal__content_type_confirm">
            <p className="modal__confirm-text">
              Are you sure you want to delete this item? This action is
              irreversible.
            </p>

            <button
              className="modal__confirm-delete"
              onClick={handleDeleteConfirm}
            >
              Yes, delete item
            </button>

            <button
              className="modal__confirm-cancel"
              onClick={closeConfirmModal}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ItemModal;
