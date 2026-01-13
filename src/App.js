import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);  
  const [search, setSearch] = useState('');  
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('movie-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const API_KEY = '284ff50a'; 

  useEffect(() => {
    localStorage.setItem('movie-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const searchMovies = async () => {
    if (!search.trim()) return;
    
    setLoading(true);
    
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
      );
      const data = await response.json();
      
      if (data.Search) {
        setMovies(data.Search); 
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error('Ошибка:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (movie) => {
    const isAlreadyFavorite = favorites.some(fav => fav.imdbID === movie.imdbID);
    
    if (isAlreadyFavorite) {
      setFavorites(prev => prev.filter(fav => fav.imdbID !== movie.imdbID));
    } else {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`
        );
        const detailedMovie = await response.json();

        const movieWithDetails = {
          ...detailedMovie,
          addedAt: new Date().toISOString()
        };
        
        setFavorites(prev => [...prev, movieWithDetails]);
      } catch (error) {
        const movieBasic = {
          ...movie,
          addedAt: new Date().toISOString()
        };
        setFavorites(prev => [...prev, movieBasic]);
      }
    }
  };

  const isMovieFavorite = (movieId) => {
    return favorites.some(fav => fav.imdbID === movieId);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setActiveTab('search');
      searchMovies();
    }
  };


  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies();
    }
  };

  const clearFavorites = () => {
    if (window.confirm('Очистить все избранное?')) {
      setFavorites([]);
    }
  };

  return (
    <div className="App">
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}/>
      
      <main className="main-content">

        {activeTab === 'search' ? (
          <div className="search-tab">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Введите название фильма..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={handleKeyPress}
                className="search-input"
              />
              <button 
                type="submit" 
                className="search-btn"
                disabled={loading}
              >
                {loading ? 'Поиск...' : 'Найти'}
              </button>
            </form>
            
            {loading ? (
              <p>Загружаем фильмы...</p>
            ) : movies.length > 0 ? (
              <div className="movies-grid">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    isFavorite={isMovieFavorite(movie.imdbID)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : search && !loading ? (
              <p className="no-results">Фильмы не найдены</p>
            ) : (
              <p className="welcome">Начните поиск фильмов</p>
            )}
          </div>
        ) : (
          <div className="favorites-tab">
            <div className="favorites-header">
              <h2>Избранные фильмы</h2>
              {favorites.length > 0 && (
                <button 
                  className="clear-btn"
                  onClick={clearFavorites}
                >
                  Очистить все
                </button>
              )}
            </div>
            
            {favorites.length === 0 ? (
              <div className="empty-favorites">
                <p>Нет избранных фильмов</p>
                <p>Добавляйте фильмы, нажимая на кнопку "Добавить в избранное"</p>
              </div>
            ) : (
              <div className="movies-grid">
                {favorites.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    isFavorite={true}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;