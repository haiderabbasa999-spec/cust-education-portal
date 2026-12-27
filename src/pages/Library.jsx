import { useEffect, useState } from 'react';
import { usePortal } from '../PortalContext';

const topics = ['computer science', 'software engineering', 'mathematics', 'pakistan history'];

export default function Library() {
  const [topic, setTopic] = useState(topics[0]);
  const [text, setText] = useState('');
  const [attempt, setAttempt] = useState(0);
  const { saved, toggleBook } = usePortal();
  const search = (e) => { e.preventDefault(); if (text.trim()) setTopic(text.trim()); };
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
  }, [topic, attempt]);

  return (
    <>
      <h1>Library</h1>
      <form className="row" onSubmit={search}>
        <input aria-label="Search books" placeholder="Search any book or subject" value={text} onChange={(e) => setText(e.target.value)} />
        <button>Search</button>
      </form>
      <div className="row">
        {topics.map((t) => <button key={t} className={t === topic ? '' : 'quiet'} onClick={() => setTopic(t)}>{t}</button>)}
      </div>
      {saved.length > 0 && (
        <details>
          <summary>My reading list ({saved.length})</summary>
          <ul>{saved.map((b) => <li key={b.key}>{b.title} <button className="quiet" onClick={() => toggleBook(b)}>Remove</button></li>)}</ul>
        </details>
      )}
      {loading && (
        <div className="grid" aria-label="Loading books">
          {[1, 2, 3, 4].map((n) => <div key={n} className="card skeleton" />)}
        </div>
      )}
      {error && <p className="error">{error} <button onClick={() => setAttempt(attempt + 1)}>Try again</button></p>}
      {!loading && !error && books.length === 0 && <p>No books found.</p>}
      {!loading && !error && (
        <div className="grid">
          {books.map(({ key, title, author_name, first_publish_year, cover_i }) => (
            <article className="card" key={key}>
              {cover_i && <img className="cover" src={`https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`} alt={`Cover of ${title}`} />}
              <h3>{title}</h3>
              <p>{author_name?.[0] ?? 'Unknown author'}</p>
              <p><small>{first_publish_year ?? 'Year unknown'}</small></p>
              <button className="quiet" onClick={() => toggleBook({ key, title })}>
                {saved.some((b) => b.key === key) ? 'Remove from list' : 'Save book'}
              </button>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
