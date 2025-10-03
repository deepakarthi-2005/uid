import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Experiment1 from './experiments/Experiment1';
import Experiment2 from './experiments/Experiment2';
import Experiment3 from './experiments/Experiment3';
import Experiment4 from './experiments/Experiment4';
import Experiment5 from './experiments/Experiment5';
import Experiment6 from './experiments/Experiment6';
import Experiment7 from './experiments/Experiment7';
import Experiment8 from './experiments/Experiment8';
import Experiment9 from './experiments/Experiment9';
import Experiment10 from './experiments/Experiment10';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experiment1" element={<Experiment1 />} />
            <Route path="/experiment2" element={<Experiment2 />} />
            <Route path="/experiment3" element={<Experiment3 />} />
            <Route path="/experiment4/*" element={<Experiment4 />} />
            <Route path="/experiment5" element={<Experiment5 />} />
            <Route path="/experiment6" element={<Experiment6 />} />
            <Route path="/experiment7" element={<Experiment7 />} />
            <Route path="/experiment8" element={<Experiment8 />} />
            <Route path="/experiment9" element={<Experiment9 />} />
            <Route path="/experiment10" element={<Experiment10 />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
