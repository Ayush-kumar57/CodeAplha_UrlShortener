import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [url, setUrl] = useState('');

  const [shortUrl, setShortUrl] = useState('');

  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    const res = await axios.get('http://localhost:5000/all');

    setUrls(res.data);
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const shortenUrl = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/shorten',

        {
          url,
        },
      );

      setShortUrl(res.data.shortUrl);

      fetchUrls();

      setUrl('');
    } catch (err) {
      alert('Error');
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(shortUrl);

    alert('Copied');
  };

  return (
    <div className="container">
      <h1>URL SHORTENER</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={shortenUrl}>Shorten</button>

      {shortUrl && (
        <div className="result">
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>

          <button onClick={copyUrl}>Copy</button>
        </div>
      )}

      <h2>All URLs</h2>

      <table>
        <thead>
          <tr>
            <th>Original URL</th>

            <th>Short Code</th>

            <th>Clicks</th>
          </tr>
        </thead>

        <tbody>
          {urls.map((item) => (
            <tr key={item._id}>
              <td>{item.originalUrl}</td>

              <td>{item.shortCode}</td>

              <td>{item.clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
