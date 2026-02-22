import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="page about-page">
      <header className="page-header">
        <h1>About AstroBhatia</h1>
        <p className="page-subtitle">Vedic Numerology at your fingertips</p>
      </header>

      <section className="about-content">
        <p>
          AstroBhatia brings the ancient wisdom of Vedic numerology into the modern age.
          Our tools help you discover your <strong>Mulank</strong> (Root Number) and{' '}
          <strong>Bhagyank</strong> (Destiny Number) based on your date of birth.
        </p>
        <h3>What We Offer</h3>
        <ul>
          <li>Mulank Calculator — Find your root number from your day of birth</li>
          <li>Bhagyank Calculator — Discover your destiny number from your full DOB</li>
          <li>Numerology Guide — Learn the meanings of numbers 1–9</li>
          <li>Personality traits — Strengths, weaknesses, and insights for each number</li>
        </ul>
        <h3>How It Works</h3>
        <p>
          Mulank is derived by adding the digits of your birth day until you reach a single digit
          (e.g., 24 → 2+4 = 6). Bhagyank is calculated by summing all digits of your full date
          (DD/MM/YYYY) and reducing to a single digit.
        </p>
        <p>
          <Link to="/" className="about-link">Return to Home</Link> or explore our{' '}
          <Link to="/numerology-guide" className="about-link">Numerology Guide</Link> to learn more.
        </p>
      </section>
    </div>
  );
};

export default About;
