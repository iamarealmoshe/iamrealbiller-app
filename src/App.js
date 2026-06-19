import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);
  const [darkMode, setDarkMode] = useState(false);

  const billAmount = Number(bill) || 0;

  const tipAmount = (billAmount * tip) / 100;
  const totalAmount = billAmount + tipAmount;
  const perPerson = people > 0 ? totalAmount / people : 0;

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <div className="app">
      <div className="calculator">

        <div className="header">
          <h1> Smart Bill Splitter</h1>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "" : ""}
          </button>
        </div>

        <div className="input-group">
          <label>Bill Amount</label>
          <input
            type="number"
            placeholder="Enter bill amount"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Select Tip</label>

          <div className="tip-buttons">
            {[5, 10, 15, 20].map((value) => (
              <button
                key={value}
                className={tip === value ? "active" : ""}
                onClick={() => setTip(value)}
              >
                {value}%
              </button>
            ))}
          </div>

          <input
            type="number"
            placeholder="Custom Tip %"
            value={tip}
            onChange={(e) => setTip(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Number of People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
          />
        </div>

        <div className="results">
          <div className="card">
            <h3>Tip Amount</h3>
            <p>₹{tipAmount.toFixed(2)}</p>
          </div>

          <div className="card">
            <h3>Total Bill</h3>
            <p>₹{totalAmount.toFixed(2)}</p>
          </div>

          <div className="card highlight">
            <h3>Per Person</h3>
            <p>₹{perPerson.toFixed(2)}</p>
          </div>
        </div>

      </div>
    </div>
  );
}