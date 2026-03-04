import Link from 'next/link';
import Image from 'next/image';
import { Course } from '@/types';
import { FiClock, FiCalendar, FiUsers, FiArrowRight } from 'react-icons/fi';
import Badge from '@/components/ui/Badge';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white rounded-xl border-2 border-gray-100 
                    hover:border-ht-red hover:shadow-2xl transition-all duration-300 
                    group h-full overflow-hidden">

      {/* Badge */}
      {course.badge && (
        <div className="absolute top-4 right-4 z-10">
          <Badge variant="warning">{course.badge}</Badge>
        </div>
      )}

      {/* Image */}
      {/* Image */}
<div className="relative h-48 w-full overflow-hidden">

  <Image
  src={course.coverImage || course.image || '/images/og-image.jpg'}
  alt={course.title}
  fill
  className="object-cover opacity-90"
  priority
/>


  {/* overlay mờ cho chữ nổi */}
  <div className="absolute inset-0 bg-black/20" />

  {/* icon category */}
  <div className="absolute inset-0 bg-black/20" />

  <div className="absolute inset-0 flex items-center justify-center">
    <div className="text-6xl opacity-20 text-white">
      {course.category === 'ielts' }
      {course.category === 'toeic'}
      {course.category === 'kids-box'}
    </div>
  </div>
</div>


      <div className="p-6 flex-1 flex flex-col rounded-b-xl">

        {/* Header */}
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-2 group-hover:text-ht-red transition-colors">
            {course.title}
          </h3>
          <p className="text-gray-600 text-sm">{course.description}</p>
        </div>

        {/* Info Grid */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <FiClock className="text-ht-red" />
            <span>{course.duration} • {course.schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FiCalendar className="text-ht-red" />
            <span>Khai giảng: {course.nextClass}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FiUsers className="text-ht-red" />
            <span>Còn {course.spotsLeft} chỗ</span>
          </div>
        </div>

        {/* Instructors */}
        <div className="flex items-center gap-2 mb-4 pt-4 border-t border-gray-100">
          <div className="flex -space-x-2">
            {course.instructor.map((instructor, idx) => (
              <div
                key={instructor.id}
                className="w-8 h-8 rounded-full bg-gray-200 ring-2 ring-white 
                         overflow-hidden"
              >
                {instructor.avatar && (
                  <Image
                    src={instructor.avatar}
                    alt={instructor.name}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {course.instructor.map(i => i.name).join(', ')}
          </span>
        </div>

        {/* CTA */}
        <div className="mt-auto pt-4">
          <Link
            href={`/courses/${course.category}/${course.slug}`}
            className="flex items-center justify-center gap-2 w-full 
                     py-3 bg-ht-red text-white rounded-lg font-semibold 
                     hover:bg-red-600 transition-colors group"
          >
            Xem chi tiết
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
  
}
