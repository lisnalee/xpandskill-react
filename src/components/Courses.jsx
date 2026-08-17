import CourseCard from './CourseCard'
import { courses } from '../data'

function Courses() {
  return (
    <div>
      <h2 className="text-2xl pb-5">Discover Popular Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-10">
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </div>
  )
}

export default Courses