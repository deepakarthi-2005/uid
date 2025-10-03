import React, { useState, useEffect, useCallback } from 'react';
import './experiments.css';

const Experiment5 = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [isAutoIncrementing, setIsAutoIncrementing] = useState(false);
  const [history, setHistory] = useState([0]);
  const [autoSpeed, setAutoSpeed] = useState(1000);

  // Auto increment functionality
  useEffect(() => {
    let interval;
    if (isAutoIncrementing) {
      interval = setInterval(() => {
        setCount(prevCount => {
          const newCount = prevCount + step;
          setHistory(prevHistory => [...prevHistory, newCount]);
          return newCount;
        });
      }, autoSpeed);
    }
    return () => clearInterval(interval);
  }, [isAutoIncrementing, step, autoSpeed]);

  const increment = useCallback(() => {
    const newCount = count + step;
    setCount(newCount);
    setHistory(prevHistory => [...prevHistory, newCount]);
  }, [count, step]);

  const decrement = useCallback(() => {
    const newCount = count - step;
    setCount(newCount);
    setHistory(prevHistory => [...prevHistory, newCount]);
  }, [count, step]);

  const reset = () => {
    setCount(0);
    setHistory([0]);
    setIsAutoIncrementing(false);
  };

  const undo = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCount(newHistory[newHistory.length - 1]);
    }
  };

  const setPreset = (value) => {
    setCount(value);
    setHistory(prevHistory => [...prevHistory, value]);
  };

  const toggleAutoIncrement = () => {
    setIsAutoIncrementing(!isAutoIncrementing);
  };

  const presetValues = [10, 25, 50, 100, -10, -25];

  return (
    <div className="experiment5">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 5: Advanced Counter Application</h1>
        <p className="experiment-description">
          Feature-rich counter with increment/decrement, step control, auto-increment, history, and presets
        </p>
      </div>

      <div className="counter-app">
        <div className="counter-main">
          <div className="counter-display">
            <div className="count-value">{count}</div>
            <div className="count-info">
              {isAutoIncrementing && (
                <div className="auto-indicator">
                  🔄 Auto-incrementing by {step} every {autoSpeed}ms
                </div>
              )}
            </div>
          </div>

          <div className="counter-controls">
            <div className="primary-controls">
              <button 
                className="counter-btn decrement-btn" 
                onClick={decrement}
                disabled={isAutoIncrementing}
              >
                - {step}
              </button>
              <button 
                className="counter-btn increment-btn" 
                onClick={increment}
                disabled={isAutoIncrementing}
              >
                + {step}
              </button>
            </div>

            <div className="step-control">
              <label>Step Size:</label>
              <input
                type="number"
                value={step}
                onChange={(e) => setStep(parseInt(e.target.value) || 1)}
                min="1"
                max="100"
                disabled={isAutoIncrementing}
              />
            </div>

            <div className="action-buttons">
              <button className="btn btn-secondary" onClick={reset}>
                Reset
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={undo}
                disabled={history.length <= 1}
              >
                Undo
              </button>
              <button 
                className={`btn ${isAutoIncrementing ? 'btn-danger' : 'btn-primary'}`}
                onClick={toggleAutoIncrement}
              >
                {isAutoIncrementing ? 'Stop Auto' : 'Start Auto'}
              </button>
            </div>
          </div>
        </div>

        <div className="counter-features">
          <div className="feature-section">
            <h3>Auto Increment Settings</h3>
            <div className="auto-controls">
              <div className="speed-control">
                <label>Speed (ms):</label>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  value={autoSpeed}
                  onChange={(e) => setAutoSpeed(parseInt(e.target.value))}
                  disabled={isAutoIncrementing}
                />
                <span>{autoSpeed}ms</span>
              </div>
            </div>
          </div>

          <div className="feature-section">
            <h3>Preset Values</h3>
            <div className="preset-buttons">
              {presetValues.map(value => (
                <button
                  key={value}
                  className="preset-btn"
                  onClick={() => setPreset(value)}
                  disabled={isAutoIncrementing}
                >
                  {value > 0 ? '+' : ''}{value}
                </button>
              ))}
            </div>
          </div>

          <div className="feature-section">
            <h3>Statistics</h3>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-label">Current Value:</span>
                <span className="stat-value">{count}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">History Length:</span>
                <span className="stat-value">{history.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Max Value:</span>
                <span className="stat-value">{Math.max(...history)}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Min Value:</span>
                <span className="stat-value">{Math.min(...history)}</span>
              </div>
            </div>
          </div>

          <div className="feature-section">
            <h3>History</h3>
            <div className="history-container">
              <div className="history-list">
                {history.slice(-10).map((value, index) => (
                  <div 
                    key={history.length - 10 + index} 
                    className={`history-item ${index === history.slice(-10).length - 1 ? 'current' : ''}`}
                  >
                    {value}
                  </div>
                ))}
              </div>
              {history.length > 10 && (
                <div className="history-info">
                  Showing last 10 of {history.length} values
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="counter-info">
          <h3>Counter Features</h3>
          <ul>
            <li>✓ Basic increment/decrement operations</li>
            <li>✓ Customizable step size (1-100)</li>
            <li>✓ Auto-increment with adjustable speed</li>
            <li>✓ Complete operation history</li>
            <li>✓ Undo functionality</li>
            <li>✓ Preset value buttons</li>
            <li>✓ Real-time statistics</li>
            <li>✓ Visual feedback and indicators</li>
          </ul>

          <div className="keyboard-shortcuts">
            <h4>Keyboard Shortcuts:</h4>
            <div className="shortcut-list">
              <div className="shortcut-item">
                <kbd>↑</kbd> Increment
              </div>
              <div className="shortcut-item">
                <kbd>↓</kbd> Decrement
              </div>
              <div className="shortcut-item">
                <kbd>R</kbd> Reset
              </div>
              <div className="shortcut-item">
                <kbd>U</kbd> Undo
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment5;
