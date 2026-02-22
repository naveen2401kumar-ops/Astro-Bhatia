import { useState } from 'react';
import { Link } from 'react-router-dom';
import DateOfBirthInput from '../components/DateOfBirthInput';
import ResultsCard from '../components/ResultsCard';
import Loader from '../components/Loader';
import { calculateMulank, calculateBhagyank } from '../utils/numerology';

const Home = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState({ isValid: true, message: '' });

  const handleCalculate = async (dateString) => {
    setResults(null);

    if (!dateString?.trim()) {
      setValidation({ isValid: false, message: 'Please select your date of birth.' });
      return;
    }

    setLoading(true);
    setValidation({ isValid: true, message: '' });
    await new Promise((r) => setTimeout(r, 500));

    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const mulank = calculateMulank(day);
    const bhagyank = calculateBhagyank(day, month, year);

    if (mulank === null || bhagyank === null) {
      setLoading(false);
      setValidation({ isValid: false, message: 'Invalid date. Please try again.' });
      return;
    }

    setLoading(false);
    setResults({ mulank, bhagyank });
  };

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=80"
            alt="Cosmic night sky"
            className="hero-image"
            loading="eager"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1>Welcome to AstroBhatia</h1>
            <p className="hero-subtitle">
              Discover your Mulank & Bhagyank through Vedic Numerology
            </p>
            <p className="hero-desc">
              Unveil your root number and destiny number based on your date of birth.
              Learn about your personality traits, strengths, and areas of growth.
            </p>
          </div>
        </div>
      </section>

      <section className="home-calculator">
        <DateOfBirthInput
          onCalculate={handleCalculate}
          isValid={validation.isValid}
          errorMessage={validation.message}
          isLoading={loading}
        />

        {loading && (
          <section className="loader-section">
            <Loader />
          </section>
        )}

        {results && !loading && (
          <section className="results-section">
            <ResultsCard mulank={results.mulank} bhagyank={results.bhagyank} />
          </section>
        )}
      </section>

      <section className="feature-cards">
        <Link to="/mulank-calculator" className="feature-card feature-card--mulank">
          <div className="feature-card-image">
            <img src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400&q=80" alt="Sun and moon - cosmic root" loading="lazy" />
          </div>
          <h3>Mulank</h3>
          <p>Your Root Number from the day of birth. Reflects core personality and innate qualities.</p>
          <span className="feature-cta">Explore Mulank →</span>
        </Link>
        <Link to="/bhagyank-calculator" className="feature-card feature-card--bhagyank">
          <div className="feature-card-image">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80" alt="Milky way - destiny in the stars" loading="lazy" />
          </div>
          <h3>Bhagyank</h3>
          <p>Your Destiny Number from full DOB. Indicates life path and potential outcomes.</p>
          <span className="feature-cta">Explore Bhagyank →</span>
        </Link>
        <Link to="/numerology-guide" className="feature-card feature-card--guide">
          <div className="feature-card-image">
            <img src="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&q=80" alt="Earth from space - cosmic wisdom" loading="lazy" />
          </div>
          <h3>Numerology Guide</h3>
          <p>Understand the meanings of numbers 1–9 in Vedic numerology tradition.</p>
          <span className="feature-cta">Learn More →</span>
        </Link>
      </section>
    </div>
  );
};

export default Home;
