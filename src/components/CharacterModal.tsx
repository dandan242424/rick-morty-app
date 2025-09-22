import React, { useEffect } from 'react';
import { Character } from '../App';
import './CharacterModal.css';

interface Props {
  character: Character;
  isOpen: boolean;
  onClose: () => void;
}

const CharacterModal: React.FC<Props> = ({ character, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{character.name}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <img src={character.image} alt={character.name} />
          
          <div className="character-details">
            <p><strong>Status:</strong> {character.status}</p>
            <p><strong>Species:</strong> {character.species}</p>
            <p><strong>Gender:</strong> {character.gender}</p>
            <p><strong>Episodes:</strong> {character.episode.length}</p>
            
            <div className="origin-details">
              <h3>Origin</h3>
              <p><strong>Name:</strong> {character.origin.name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterModal;