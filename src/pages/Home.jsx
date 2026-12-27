import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';
import { usePortal } from '../PortalContext';

export default function Home() {
  const { students, enrolled } = usePortal();
  const mine = courses.filter((c) => enrolled.includes(c.code));
  const credits = mine.reduce((sum, c) => sum + c.credits, 0);

  return (
    <>
      <section className="hero">
        <h1>Capital University of Science and Technology</h1>
        <p>Manage student records, explore courses and find books in one place.</p>
        <Link className="button" to="/courses">Explore courses</Link>
      </section>
      <p className="summary">{students.length} student records. {mine.length} courses enrolled ({credits} credit hours).</p>
      <h2>My courses</h2>
      {mine.length === 0
        ? <p>No courses yet. Open Courses and press Enroll.</p>
        : <div className="grid">{mine.map((c) => <CourseCard key={c.code} course={c} />)}</div>}
    </>
  );
}
