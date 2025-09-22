import React from 'react';
import CharacterCard from './CharacterCard';
import { Character } from '../App';
import './CharacterList.css';

interface Props {
  characters: Character[];
  favorites: number[];
  onCharacterClick: (character: Character) => void;
  onFavoriteToggle: (id: number) => void;
  onLoadMore: () => void;
  loading: boolean;
  hasMore: boolean;
}

const CharacterList: React.FC<Props> = ({
  characters,
  favorites,
  onCharacterClick,
  onFavoriteToggle,
  onLoadMore,
  loading,
  hasMore
}) => {
  return (
    <div className="character-list">
      <div className="character-grid">
        {characters.map(character => (
          <CharacterCard
            key={character.id}
            character={character}
            isFavorite={favorites.includes(character.id)}
            onFavoriteToggle={() => onFavoriteToggle(character.id)}
            onClick={() => onCharacterClick(character)}
          />
        ))}
      </div>

      {loading && <div className="loading">Loading...</div>}
      
      {!loading && hasMore && (
        <button className="load-more-btn" onClick={onLoadMore}>
          Load More Characters
        </button>
      )}

      {!loading && characters.length === 0 && (
        <div className="no-results">No characters found</div>
      )}
    </div>
  );
};

export default CharacterList;