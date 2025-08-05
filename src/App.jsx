import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');

  // Function to fetch a quote
  const fetchQuote = async () => {
    try{
      const response = await fetch('https://api.quotable.io/random');
      const data = await response.json();
      setQuote(data.content);
      setAuthor(data.author);
    } catch(error) {
      console.error('Error fetching quote: ', quote);
      setQuote('Failed to fetch quote.');
      setAuthor('');
    }
  };

  // Fetch a quote initially
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className='app-container'>
      <h1>Quotably</h1>
      <div className='quote-box'>
        <p className='quote'>"{quote}"</p>
        <p className='author'>- {author}</p>
        <button onClick={fetchQuote}>New Quote</button>
      </div>
    </div>
  );
}

export default App;
