import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import CharacterList from './components/CharacterList';
import FavoritesList from './components/FavoritesList';
import SearchBar from './components/SearchBar';
import CharacterModal from './components/CharacterModal';
import { fetchCharacters, searchCharacters } from './api/rickAndMortyAPI';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
}

function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    loadCharacters(1);
  }, []);

  const loadCharacters = async (page: number) => {
    setLoading(true);
    try {
      const data = await fetchCharacters(page);
      if (page === 1) {
        setCharacters(data.results);
      } else {
        setCharacters(prev => [...prev, ...data.results]);
      }
      setHasMore(data.info.next !== null);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error fetching characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = useCallback(async (term: string) => {
    setSearchTerm(term);
    if (!term.trim()) {
      loadCharacters(1);
      return;
    }

    setLoading(true);
    try {
      const data = await searchCharacters(term);
      setCharacters(data.results || []);
      setHasMore(false);
    } catch (error) {
      console.error('Error searching characters:', error);
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFavoriteToggle = (characterId: number) => {
    setFavorites(prev => {
      if (prev.includes(characterId)) {
        return prev.filter(id => id !== characterId);
      } else {
        return [...prev, characterId];
      }
    });
  };

  const handleLoadMore = () => {
    if (!searchTerm && hasMore && !loading) {
      loadCharacters(currentPage + 1);
    }
  };

  const favoriteCharacters = characters.filter(char => 
    favorites.includes(char.id)
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rick and Morty Character Browser</h1>
        <SearchBar value={searchTerm} onChange={handleSearch} />
      </header>
      
      <div className="main-container">
        <div className="characters-section">
          <h2>Characters</h2>
          <CharacterList
            characters={characters}
            favorites={favorites}
            onCharacterClick={setSelectedCharacter}
            onFavoriteToggle={handleFavoriteToggle}
            onLoadMore={handleLoadMore}
            loading={loading}
            hasMore={hasMore && !searchTerm}
          />
        </div>

        <div className="favorites-section">
          <h2>Favorites</h2>
          <FavoritesList
            characters={favoriteCharacters}
            onRemove={handleFavoriteToggle}
          />
        </div>
      </div>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          isOpen={!!selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}

export default App;