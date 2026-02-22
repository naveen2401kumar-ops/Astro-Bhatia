import { numberCharacteristics } from '../data/characteristics';

/**
 * Displays single numerology number result with full characteristics.
 * Used for Mulank-only or Bhagyank-only calculator pages.
 */
const SingleResultCard = ({ number, label, accent = 'mulank' }) => {
  const data = numberCharacteristics[number];
  if (!data) return null;

  return (
    <div className="results-card single-result-card">
      <h2 className="results-title">Your {label}</h2>
      <div className={`character-block character-block--${accent} character-block--single`}>
        <div className="character-header">
          <span className="character-number">{number}</span>
          <span className="character-label">{label}</span>
        </div>
        <p className="character-traits">{data.traits}</p>
        <div className="character-details">
          <div className="detail-section">
            <h4>Strengths</h4>
            <ul>
              {data.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="detail-section">
            <h4>Weaknesses</h4>
            <ul>
              {data.weaknesses.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleResultCard;
