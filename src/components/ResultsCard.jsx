import { numberCharacteristics } from '../data/characteristics';

/**
 * Displays Mulank and Bhagyank results with their characteristics.
 * Animated entrance for smooth UX.
 */
const ResultsCard = ({ mulank, bhagyank }) => {
  const mulankData = numberCharacteristics[mulank];
  const bhagyankData = numberCharacteristics[bhagyank];

  if (!mulankData || !bhagyankData) return null;

  const CharacterBlock = ({ number, label, data, accent }) => (
    <div className={`character-block character-block--${accent}`}>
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
  );

  return (
    <div className="results-card">
      <h2 className="results-title">Your Numerology Profile</h2>
      <div className="results-grid">
        <CharacterBlock
          number={mulank}
          label="Mulank (Root Number)"
          data={mulankData}
          accent="mulank"
        />
        <CharacterBlock
          number={bhagyank}
          label="Bhagyank (Destiny Number)"
          data={bhagyankData}
          accent="bhagyank"
        />
      </div>
    </div>
  );
};

export default ResultsCard;
