import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MulankCalculator from './pages/MulankCalculator';
import BhagyankCalculator from './pages/BhagyankCalculator';
import NumerologyGuide from './pages/NumerologyGuide';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mulank-calculator" element={<MulankCalculator />} />
          <Route path="/bhagyank-calculator" element={<BhagyankCalculator />} />
          <Route path="/numerology-guide" element={<NumerologyGuide />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>AstroBhatia • Based on Vedic Numerology • Root & Destiny Numbers</p>
      </footer>
    </div>
  );
}

export default App;
