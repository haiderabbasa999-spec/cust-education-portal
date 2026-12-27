import { Link, useParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { courses } from '../data';

export default function CourseDetails() {
  const { code } = useParams();
  const course = courses.find((c) => c.code === code);
  if (!course) return <p>Course not found. <Link to="/courses">See all courses</Link></p>;

  return (
    <>
      <h1>{course.title}</h1>
      <p>{course.about}</p>
      <div className="grid"><CourseCard course={course} /></div>
      <p><Link to="/courses">Back to courses</Link></p>
    </>
  );
}
