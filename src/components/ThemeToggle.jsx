import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      title={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
      aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} mode`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {theme === 'dark' ? '☀️' : '🌙'}
      </span>
      <span className="theme-toggle-label">{theme === 'dark' ? 'Day' : 'Night'}</span>
    </button>
  );
};

export default ThemeToggle;
