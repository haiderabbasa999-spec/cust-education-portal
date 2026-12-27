import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';
import { usePortal } from '../PortalContext';

// Number that counts up when the page opens
function CountUp({ value }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown === value) return;
    const timer = setTimeout(() => setShown(shown + Math.sign(value - shown)), 40);
    return () => clearTimeout(timer);
  }, [shown, value]);
  return <b>{shown}</b>;
}

export default function Home() {
  const { students, enrolled, saved, activity } = usePortal();
  const mine = courses.filter((c) => enrolled.includes(c.code));
  const credits = mine.reduce((sum, c) => sum + c.credits, 0);
  const total = courses.reduce((sum, c) => sum + c.credits, 0);
  const percent = Math.round((credits / total) * 100);
  const tiles = [['Students', students.length, '/students'], ['Courses enrolled', mine.length, '/courses'],
    ['Credit hours', credits, '/courses'], ['Saved books', saved.length, '/library']];

  return (
    <div className="dashboard">
      <div>
        <section className="hero">
          <div>
            <h1>Capital University of Science and Technology</h1>
            <p>Manage student records, explore courses and find books in one place.</p>
            <Link className="button" to="/courses">Explore courses</Link>
          </div>
          <div className="ring" style={{ '--p': `${percent}%` }}><span>{percent}%<small>of listed credits</small></span></div>
        </section>
        <div className="stats">
          {tiles.map(([label, number, to]) => <Link key={label} to={to} className="stat"><CountUp value={number} />{label}</Link>)}
        </div>
        <h2>My courses</h2>
        {mine.length === 0
          ? <p>No courses yet. Open Courses and press Enroll.</p>
          : <div className="grid">{mine.map((c) => <CourseCard key={c.code} course={c} />)}</div>}
      </div>
      <aside>
        <section className="panel">
          <h2>Students by program</h2>
          {[...new Set(students.map((s) => s.program))].map((program) => {
            const count = students.filter((s) => s.program === program).length;
            return (
              <div key={program}>
                <span>{program}: {count}</span>
                <div className="track"><i style={{ width: `${(count / students.length) * 100}%` }} /></div>
              </div>
            );
          })}
        </section>
        <section className="panel">
          <h2>Recent activity</h2>
          {activity.length === 0 && <p>Your actions will show here.</p>}
          {activity.map((a) => (
            <p className="event" key={a.id}>{a.text}<small>{new Date(a.id).toLocaleString()}</small></p>
          ))}
        </section>
      </aside>
    </div>
  );
}
