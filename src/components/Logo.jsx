import { NavLink } from 'react-router-dom';

const Logo = () => {
  return (
    <NavLink to="/" className="navbar-brand navbar-brand-with-logo">
      <span className="logo-icon" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 40 40"
          fill="none"
          width="36"
          height="36"
        >
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <line x1="20" y1="6" x2="20" y2="34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="8" y1="12" x2="32" y2="28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="8" y1="28" x2="32" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="6" y1="20" x2="34" y2="20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </svg>
      </span>
      <span className="logo-text">Astro Bhatia</span>
    </NavLink>
  );
};

export default Logo;
