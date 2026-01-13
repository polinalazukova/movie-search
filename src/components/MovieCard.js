import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, isFavorite, onToggleFavorite }) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(movie);
  };

  return (
    <div className="movie-card">
      <img 
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
        alt={movie.Title}
        className="movie-poster"
      />
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">Год: {movie.Year}</p>
        <p className="movie-type">Тип: {movie.Type}</p>
        
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? '❤️ В избранном' : '🤍 Добавить в избранное'}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;