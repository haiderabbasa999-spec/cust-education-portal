import { Link } from 'react-router-dom';
import { usePortal } from '../PortalContext';

export default function CourseCard({ course }) {
  const { code, title, dept, credits } = course; // destructuring
  const { enrolled, toggleCourse } = usePortal();
  const isEnrolled = enrolled.includes(code);

  return (
    <article className={`card ${dept.split(' ')[0].toLowerCase()}`}>
      <small>{code}, {credits} credit hours</small>
      <h3><Link to={`/courses/${code}`}>{title}</Link></h3>
      <p>{dept}</p>
      <button className={isEnrolled ? 'quiet' : ''} onClick={() => toggleCourse(code)}>
        {isEnrolled ? 'Drop course' : 'Enroll'}
      </button>
    </article>
  );
}
