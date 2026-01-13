import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ( { activeTab, setActiveTab, favoritesCount }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkTheme]);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🎬</span>
          <h1 className="logo-text">ФильмоПоиск</h1>
        </div>

        <nav className="nav">
          <button 
            className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            Поиск фильмов
          </button>
          <button 
            className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}>
            Избранное {favoritesCount > 0 && `(${favoritesCount})`}
          </button>
        </nav>

        <button className="theme-toggle" onClick={toggleTheme}>
          {isDarkTheme ? '☀️ Светлая' : '🌙 Темная'}
        </button>
      </div>
    </header>
  );
};

export default Header;