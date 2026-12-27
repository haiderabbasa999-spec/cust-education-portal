import { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';

export default function Courses() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const depts = ['All', ...new Set(courses.map((c) => c.dept))];
  const shown = courses.filter((c) =>
    (dept === 'All' || c.dept === dept) &&
    `${c.code} ${c.title}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h1>Courses</h1>
      <div className="row">
        <input aria-label="Search courses" placeholder="Search by name or code" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Department" value={dept} onChange={(e) => setDept(e.target.value)}>
          {depts.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      {shown.length === 0 && <p>No course matches. Try another search.</p>}
      <div className="grid">{shown.map((c) => <CourseCard key={c.code} course={c} />)}</div>
    </>
  );
}
