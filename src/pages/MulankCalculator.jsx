import { useState } from 'react';
import DateOfBirthInput from '../components/DateOfBirthInput';
import SingleResultCard from '../components/SingleResultCard';
import Loader from '../components/Loader';
import { calculateMulank } from '../utils/numerology';

const MulankCalculator = () => {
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

    const day = new Date(dateString).getDate();
    const mulank = calculateMulank(day);

    if (mulank === null) {
      setLoading(false);
      setValidation({ isValid: false, message: 'Invalid date. Please try again.' });
      return;
    }

    setLoading(false);
    setResult(mulank);
  };

  return (
    <div className="page calculator-page">
      <header className="page-header">
        <h1>Mulank</h1>
        <p className="page-subtitle">Your Root Number • Based on day of birth</p>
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
            label="Mulank (Root Number)"
            accent="mulank"
          />
        </section>
      )}
    </div>
  );
};

export default MulankCalculator;
