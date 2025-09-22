import React, { useState } from 'react';
import { Character } from '../App';
import './FavoritesList.css';

interface Props {
  characters: Character[];
  onRemove: (id: number) => void;
}

const FavoritesList: React.FC<Props> = ({ characters, onRemove }) => {
  const [bgColor, setBgColor] = useState('#f5f5f5');

  return (
    <div className="favorites-list" style={{ backgroundColor: bgColor }}>
      <div className="color-picker-container">
        <label htmlFor="bg-color">Background Color:</label>
        <input
          type="color"
          id="bg-color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </div>

      {characters.length === 0 ? (
        <div className="empty-favorites">No favorites yet</div>
      ) : (
        <div className="favorites-grid">
          {characters.map(character => (
            <div key={character.id} className="favorite-item">
              <img src={character.image} alt={character.name} />
              <div className="favorite-info">
                <h4>{character.name}</h4>
                <button 
                  className="remove-btn"
                  onClick={() => onRemove(character.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesList;