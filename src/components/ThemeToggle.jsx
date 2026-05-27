import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext'; 

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      id="darkModeToggle" 
      className="dark-mode-btn"
      onClick={toggleTheme}
    >
      {theme === 'light' ? '🌙 Oscuro' : '☀️ Claro'}
    </button>
  );
}

export default ThemeToggle;