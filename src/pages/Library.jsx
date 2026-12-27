import { useEffect, useState } from 'react';

const topics = ['computer science', 'software engineering', 'mathematics', 'pakistan history'];

export default function Library() {
  const [topic, setTopic] = useState(topics[0]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController(); // cancels old requests
    const loadBooks = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(topic)}&limit=12`, { signal: controller.signal });
        if (!res.ok) throw new Error();
        const { docs } = await res.json();
        setBooks(docs);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError('Books could not load. Check your internet and pick the topic again.');
        setBooks([]);
        setLoading(false);
      }
    };
    loadBooks();
    return () => controller.abort();
  }, [topic]);

  return (
    <>
      <h1>Library</h1>
      <select aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
        {topics.map((t) => <option key={t}>{t}</option>)}
      </select>
      {loading && <p>Loading books...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <div className="grid">
          {books.map(({ key, title, author_name, first_publish_year }) => (
            <article className="card" key={key}>
              <h3>{title}</h3>
              <p>{author_name?.[0] ?? 'Unknown author'}</p>
              <small>{first_publish_year ?? 'Year unknown'}</small>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
