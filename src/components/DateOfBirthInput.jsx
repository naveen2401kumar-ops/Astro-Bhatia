import { useState } from 'react';

/**
 * Date of Birth input component with date picker and Calculate button.
 * Handles validation and triggers calculation on button click.
 */
const DateOfBirthInput = ({ onCalculate, isValid, errorMessage, isLoading = false }) => {
  const [dateValue, setDateValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoading) {
      onCalculate(dateValue);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="dob-form">
      <div className="input-group">
        <label htmlFor="dob">Date of Birth</label>
        <input
          id="dob"
          type="date"
          value={dateValue}
          onChange={(e) => setDateValue(e.target.value)}
          className={`date-input ${!isValid && errorMessage ? 'input-error' : ''}`}
          max={new Date().toISOString().split('T')[0]}
          disabled={isLoading}
        />
      </div>
      {!isValid && errorMessage && (
        <p className="validation-message" role="alert">
          {errorMessage}
        </p>
      )}
      <button type="submit" className="calculate-btn" disabled={isLoading}>
        {isLoading ? 'Calculating...' : 'Calculate'}
      </button>
    </form>
  );
};

export default DateOfBirthInput;
