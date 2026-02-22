import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/mulank-calculator', label: 'Mulank' },
  { path: '/bhagyank-calculator', label: 'Bhagyank' },
  { path: '/numerology-guide', label: 'Numerology Guide' },
  { path: '/about', label: 'About' },
];

const Navbar = () => {
  return (
    <nav className="navbar">
      <Logo />
      <ul className="navbar-nav">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
