import { useState } from 'react';
import DateOfBirthInput from '../components/DateOfBirthInput';
import SingleResultCard from '../components/SingleResultCard';
import Loader from '../components/Loader';
import { calculateBhagyank } from '../utils/numerology';

const BhagyankCalculator = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState({ isValid: true, message: '' });

  const handleCalculate = async (dateString) => {
    setResult(null);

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
    const bhagyank = calculateBhagyank(day, month, year);

    if (bhagyank === null) {
      setLoading(false);
      setValidation({ isValid: false, message: 'Invalid date. Please try again.' });
      return;
    }

    setLoading(false);
    setResult(bhagyank);
  };

  return (
    <div className="page calculator-page">
      <header className="page-header">
        <h1>Bhagyank</h1>
        <p className="page-subtitle">Your Destiny Number • Based on full date of birth</p>
      </header>

      <section className="input-section">
        <DateOfBirthInput
          onCalculate={handleCalculate}
          isValid={validation.isValid}
          errorMessage={validation.message}
          isLoading={loading}
        />
      </section>

      {loading && (
        <section className="loader-section">
          <Loader />
        </section>
      )}

      {result && !loading && (
        <section className="results-section">
          <SingleResultCard
            number={result}
            label="Bhagyank (Destiny Number)"
            accent="bhagyank"
          />
        </section>
      )}
    </div>
  );
};

export default BhagyankCalculator;
