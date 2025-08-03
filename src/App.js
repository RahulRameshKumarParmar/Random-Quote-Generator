import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import {quotes} from './Data/Quotes';

function App() {
  let [showQuote, setShowQuote] = useState(null);

  const generateQuote = () => {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    setShowQuote(quotes[randomIndex]);
  };
  return (
    <div className="App">
      <QuoteGenerator handleClick={generateQuote}/>

      {showQuote && (
        <div style={{ marginTop: "20px", fontSize: "20px" }}>
          <p>"{showQuote.quote}"</p>
          <p>— {showQuote.author}</p>
        </div>
      )}
    </div>
  );
}

function QuoteGenerator({ handleClick }) {
  return (
    <button onClick={handleClick}>
      Click Here To Show A Quote
    </button>
  );
}

export default App;
