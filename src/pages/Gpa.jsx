import { courses } from '../data';
import useSaved from '../useSaved';

// Common 4.0 scale. Check your university's official scale.
const points = { A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, D: 1, F: 0 };

export default function Gpa() {
  const [grades, setGrades] = useSaved('grades', {});
  const graded = courses.filter((c) => grades[c.code]);
  const credits = graded.reduce((sum, c) => sum + c.credits, 0);
  const gpa = credits ? graded.reduce((sum, c) => sum + points[grades[c.code]] * c.credits, 0) / credits : 0;

  return (
    <>
      <h1>GPA calculator</h1>
      <section className="panel result"><b>{gpa.toFixed(2)}</b> GPA from {credits} credit hours (estimate, 4.0 scale)</section>
      <div className="grid">
        {courses.map(({ code, title, credits: hours }) => (
          <label className="card" key={code}>
            <h3>{title}</h3>
            <p>{code}, {hours} credit hours</p>
            <select value={grades[code] ?? ''} onChange={(e) => setGrades({ ...grades, [code]: e.target.value })}>
              <option value="">No grade</option>
              {Object.keys(points).map((g) => <option key={g}>{g}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p><button className="quiet" onClick={() => setGrades({})}>Clear grades</button></p>
    </>
  );
}
