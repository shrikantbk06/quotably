import { useEffect, useState } from 'react'
import './App.css'
import { motion } from 'framer-motion';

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
        <motion.p
          key={quote}
          className="quote"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {quote}
        </motion.p>

        <motion.p
          key={author}
          className="author"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          — {author}
        </motion.p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05 }}
          onClick={fetchQuote}
        >
          New Quote
        </motion.button>

      </div>
    </div>
  );
}

export default App;
