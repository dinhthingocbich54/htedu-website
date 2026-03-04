import Link from 'next/link';
import { COURSES } from '@/lib/data';
import CourseCard from './CourseCard';
import Button from '@/components/ui/Button';

export default function CoursesPreview() {
  const featuredCourses = COURSES.slice(0, 3);

  return (
    <section className="section-container">
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
          Khóa Học <span className="text-ht-red">Nổi Bật</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Lựa chọn lộ trình phù hợp với mục tiêu của bạn
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {featuredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <div className="text-center">
        <Link href="/courses">
          <Button variant="primary" size="lg">
            Xem tất cả khóa học
          </Button>
        </Link>
      </div>
    </section>
  );
}
