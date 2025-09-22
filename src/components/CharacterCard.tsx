import React from 'react';
import { Character } from '../App';
import './CharacterCard.css';

interface Props {
  character: Character;
  isFavorite: boolean;
  onFavoriteToggle: () => void;
  onClick: () => void;
}

const CharacterCard: React.FC<Props> = ({ 
  character, 
  isFavorite, 
  onFavoriteToggle, 
  onClick 
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavoriteToggle();
  };

  return (
    <div className="character-card" onClick={onClick}>
      <img src={character.image} alt={character.name} />
      <div className="card-content">
        <h3>{character.name}</h3>
        <button 
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
};

export default CharacterCard;