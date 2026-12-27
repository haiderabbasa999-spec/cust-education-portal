import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { courses } from '../data';
import { usePortal } from '../PortalContext';

// Search courses, students and pages from anywhere (Ctrl + K)
export default function QuickSearch({ pages }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const { students } = usePortal();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const items = [
    ...pages.map(([to, label]) => ({ to, label })),
    ...courses.map((c) => ({ to: `/courses/${c.code}`, label: `${c.code} ${c.title}` })),
    ...students.map((s) => ({ to: '/students', label: `${s.regNo} ${s.name}` })),
  ];
  const results = items.filter((i) => i.label.toLowerCase().includes(text.toLowerCase())).slice(0, 8);
  const go = (to) => { navigate(to); setOpen(false); setText(''); };

  return (
    <>
      <button className="quiet" onClick={() => setOpen(true)}><Search size={16} /> Search (Ctrl+K)</button>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <form className="panel palette" onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); if (results[0]) go(results[0].to); }}>
            <input autoFocus aria-label="Search portal" placeholder="Type a course, student or page" value={text} onChange={(e) => setText(e.target.value)} />
            {results.map((r) => <button type="button" className="quiet" key={r.label} onClick={() => go(r.to)}>{r.label}</button>)}
            {results.length === 0 && <p>Nothing found.</p>}
          </form>
        </div>
      )}
    </>
  );
}
