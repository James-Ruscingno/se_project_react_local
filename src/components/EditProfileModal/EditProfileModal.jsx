import React, { useState, useEffect } from "react";

export default function EditProfileModal({ isOpen, onClose, user, onSave }) {
  const [name, setName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  
  useEffect(() => {
    if (isOpen && user) {
      setName(user.name || "");
      setAvatarUrl(user.avatarUrl || "");
    }
  }, [isOpen, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const updatedData = { name, avatarUrl };

    await onSave(updatedData); 
    onClose();                  
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Edit Profile</h2>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)} 
              required
            />
          </div>

          <div>
            <label>Avatar URL:</label>
            <input 
              type="text"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
            />
          </div>

          <div className="modal-buttons">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}