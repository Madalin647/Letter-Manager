"use client";
import { useContext } from 'react';
import { ThemeContext } from '../components/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className='button'>
      <img src={theme === "light" ? '/sun.svg' : '/moon.svg'} alt={theme === "light" ? "Sun" : "Moon"} />
    </button>
  );
};

export default ThemeToggle;