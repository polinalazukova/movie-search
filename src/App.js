import React, { useState } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);  
  const [search, setSearch] = useState('');  
  const [loading, setLoading] = useState(false);

  const API_KEY = '284ff50a'; 

  const searchMovies = async () => {
    if (!search.trim()) return;
    
    setLoading(true);
    
    try {
      const response = await fetch(
        `http://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies();
    }
  };

  return (
    <div className="App">
      <h1>Поиск фильмов</h1>
      
      <div className="search-box">
        <input
          type="text"
          placeholder="Введите название фильма..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={searchMovies}>
          {loading ? 'Ищем...' : 'Найти'}
        </button>
      </div>

      {loading ? (
        <p>Загружаем фильмы...</p>
      ) : movies.length > 0 ? (
        <div className="movies">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img 
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'} 
                alt={movie.Title}
              />
              <h3>{movie.Title}</h3>
              <p>Год: {movie.Year}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Фильмы не найдены. Попробуйте другой запрос.</p>
      )}
    </div>
  );
}

export default App;