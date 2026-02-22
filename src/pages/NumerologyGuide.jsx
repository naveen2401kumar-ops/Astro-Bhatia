import { numberCharacteristics } from '../data/characteristics';

const NumerologyGuide = () => {
  return (
    <div className="page guide-page">
      <header className="page-header">
        <h1>Numerology Guide</h1>
        <p className="page-subtitle">Understanding numbers 1–9 in Vedic numerology</p>
      </header>

      <section className="guide-intro">
        <p>
          In Vedic numerology, single-digit numbers 1–9 carry distinct energies and meanings.
          Mulank (Root Number) reflects your core nature, while Bhagyank (Destiny Number)
          indicates your life path and potential.
        </p>
      </section>

      <div className="guide-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
          const d = numberCharacteristics[num];
          const accent = num % 2 === 1 ? 'mulank' : 'bhagyank';
          return (
            <article key={num} className={`guide-card guide-card--${accent}`}>
              <h3>Number {num}</h3>
              <p className="guide-traits">{d.traits}</p>
              <div className="guide-lists">
                <div>
                  <strong>Strengths:</strong>
                  <ul>
                    {d.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong>Weaknesses:</strong>
                  <ul>
                    {d.weaknesses.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default NumerologyGuide;
