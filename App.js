// src/App.js

/*import React, { useState, useEffect } from 'react';

function App() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(true);

  // Function to fetch cat fact
  const fetchAnimalFact = () => {
    setLoading(true);
    fetch('https://catfact.ninja/fact')
      .then(response => response.json())
      .then(data => {
        setFact(data.fact);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching fact:', error);
        setLoading(false);
      });
  };

  // Run when page first loads
  useEffect(() => {
    fetchAnimalFact();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1>🐱 Random Animal Fact</h1>

      {loading ? <p>Loading...</p> : <p>{fact}</p>}

      <button onClick={fetchAnimalFact}>Get Another Fact</button>
    </div>
  );
}

export default App;*/

/*import React, { useState, useEffect } from 'react';

function App() {
  const [fact, setFact] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);

    // Fetch cat fact
    fetch('https://catfact.ninja/fact')
      .then(res => res.json())
      .then(data => {
        setFact(data.fact);

        // Generate a new image URL with random timestamp
        const randomTimestamp = new Date().getTime();
        const newImageUrl = `https://unsplash.com/s/photos/wild-animal`;
        setImageUrl(newImageUrl);

        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData(); // Fetch data on first load
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1>🌿 Nature + Cat Fact App</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <p><strong>🐱 Fact:</strong> {fact}</p>
          <img
            src={imageUrl}
            alt="Random Nature"
            width="400"
            style={{ marginTop: '20px', borderRadius: '12px', boxShadow: '0 0 10px #ccc' }}
          />
        </>
      )}

      <br /><br />
      <button onClick={fetchData}>Refresh</button>
    </div>
  );
}

export default App;*/

// App.js

/*import React, { useState, useEffect } from 'react';
//-----img not working---
function App() {
  const [duckImage, setDuckImage] = useState('');
  const [loading, setLoading] = useState(true);

  // Function to fetch a random duck image
  const fetchDuck = () => {
    setLoading(true);
    fetch('https://random-d.uk/api/v2')
      .then(res => res.json())
      .then(data => {
        setDuckImage(data.url);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching duck image:', err);
        setLoading(false);
      });
  };

  // Fetch one duck image when the page first loads
  useEffect(() => {
    fetchDuck();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1>🦆 Random Duck Generator</h1>

      {loading ? (
        <p>Loading duck...</p>
      ) : (
        <img
          src={duckImage}
          alt="Random Duck"
          width="300"
          style={{
            borderRadius: '10px',
            marginTop: '20px',
            boxShadow: '0 0 10px rgba(0,0,0,0.2)'
          }}
        />
      )}

      <br /><br />
      <button onClick={fetchDuck}>Show Another Duck</button>
    </div>
  );
}

export default App;*/


// App.js
import React, { useState, useEffect } from 'react';

function App() {
  const [duckImage, setDuckImage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchDuck = () => {
    setLoading(true);
    // ✅ Correct endpoint — returns JSON with URL
    fetch('https://random-d.uk/api/random')
      .then(res => res.json())
      .then(data => {
        setDuckImage(data.url); // ✅ image URL is in data.url
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching duck image:', err);
        setDuckImage('https://random-d.uk/api/duck/100.jpg'); // Fallback
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDuck();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1>🦆 Random Duck Generator</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <img
          src={duckImage}
          alt="Random Duck"
          width="300"
          style={{
            borderRadius: '10px',
            marginTop: '20px',
            boxShadow: '0 0 10px rgba(0,0,0,0.2)'
          }}
        />
      )}
      <br /><br />
      <button onClick={fetchDuck}>Show Another Duck</button>
    </div>
  );
}

export default App;
