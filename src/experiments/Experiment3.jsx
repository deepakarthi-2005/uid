import React, { useState } from 'react';
import './experiments.css';

const Experiment3 = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const handleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const Button = ({ onClick, className = '', children, ...props }) => (
    <button
      className={`calc-button ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="experiment3">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 3: Calculator Application</h1>
        <p className="experiment-description">
          Interactive calculator performing basic arithmetic operations using React state management
        </p>
      </div>

      <div className="calculator-container">
        <div className="calculator">
          <div className="calculator-display">
            <div className="display-value">{display}</div>
            {operation && (
              <div className="operation-indicator">
                {previousValue} {operation}
              </div>
            )}
          </div>

          <div className="calculator-keypad">
            <div className="button-row">
              <Button onClick={clear} className="function-button">
                AC
              </Button>
              <Button onClick={handleSign} className="function-button">
                ±
              </Button>
              <Button onClick={handlePercentage} className="function-button">
                %
              </Button>
              <Button onClick={() => performOperation('÷')} className="operator-button">
                ÷
              </Button>
            </div>

            <div className="button-row">
              <Button onClick={() => inputNumber(7)} className="number-button">
                7
              </Button>
              <Button onClick={() => inputNumber(8)} className="number-button">
                8
              </Button>
              <Button onClick={() => inputNumber(9)} className="number-button">
                9
              </Button>
              <Button onClick={() => performOperation('×')} className="operator-button">
                ×
              </Button>
            </div>

            <div className="button-row">
              <Button onClick={() => inputNumber(4)} className="number-button">
                4
              </Button>
              <Button onClick={() => inputNumber(5)} className="number-button">
                5
              </Button>
              <Button onClick={() => inputNumber(6)} className="number-button">
                6
              </Button>
              <Button onClick={() => performOperation('-')} className="operator-button">
                −
              </Button>
            </div>

            <div className="button-row">
              <Button onClick={() => inputNumber(1)} className="number-button">
                1
              </Button>
              <Button onClick={() => inputNumber(2)} className="number-button">
                2
              </Button>
              <Button onClick={() => inputNumber(3)} className="number-button">
                3
              </Button>
              <Button onClick={() => performOperation('+')} className="operator-button">
                +
              </Button>
            </div>

            <div className="button-row">
              <Button onClick={() => inputNumber(0)} className="number-button zero-button">
                0
              </Button>
              <Button onClick={inputDecimal} className="number-button">
                .
              </Button>
              <Button onClick={handleEquals} className="equals-button">
                =
              </Button>
            </div>
          </div>
        </div>

        <div className="calculator-info">
          <h3>Calculator Features</h3>
          <ul>
            <li>✓ Basic arithmetic operations (+, −, ×, ÷)</li>
            <li>✓ Decimal number support</li>
            <li>✓ Percentage calculations</li>
            <li>✓ Sign toggle (+/−)</li>
            <li>✓ Clear function (AC)</li>
            <li>✓ Continuous calculations</li>
            <li>✓ Real-time display updates</li>
            <li>✓ Operation indicator</li>
          </ul>

          <div className="state-info">
            <h4>Current State:</h4>
            <div className="state-item">
              <strong>Display:</strong> {display}
            </div>
            <div className="state-item">
              <strong>Previous Value:</strong> {previousValue || 'None'}
            </div>
            <div className="state-item">
              <strong>Operation:</strong> {operation || 'None'}
            </div>
            <div className="state-item">
              <strong>Waiting for Operand:</strong> {waitingForOperand ? 'Yes' : 'No'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment3;
