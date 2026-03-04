import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { INSTRUCTORS, COURSES, TESTIMONIALS } from '@/lib/data';
import { Instructor } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import CourseCard from '@/components/sections/CourseCard';
import { 
  FiAward, 
  FiBook, 
  FiUsers, 
  FiStar,
  FiCalendar,
  FiArrowLeft,
  FiMail,
  FiLinkedin
} from 'react-icons/fi';

// Generate static params for all instructors
export async function generateStaticParams() {
  return INSTRUCTORS.map((instructor) => ({
    slug: instructor.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}): Promise<Metadata> {
  const instructor = INSTRUCTORS.find((i) => i.slug === params.slug);

  if (!instructor) {
    return {
      title: 'Giảng viên không tồn tại',
    };
  }

  return {
    title: `${instructor.name} - Giảng viên ${instructor.title} | HT Education`,
    description: instructor.bio.substring(0, 160),
    openGraph: {
      title: instructor.name,
      description: instructor.bio.substring(0, 160),
      images: [instructor.avatar],
    },
  };
}

export default function InstructorDetailPage({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const instructor = INSTRUCTORS.find((i) => i.slug === params.slug);

  if (!instructor) {
    notFound();
  }

  // Get courses taught by this instructor
  const instructorCourses = COURSES.filter(course => 
    course.instructor.some(i => i.id === instructor.id)
  );

  // Get testimonials mentioning this instructor
  const instructorTestimonials = TESTIMONIALS.filter(t => 
    instructorCourses.some(c => c.title === t.course)
  ).slice(0, 3);

  return (
    <div className="pt-24">
      {/* Back Button */}
      <div className="section-container">
        <Link 
          href="/instructors"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-ht-red 
                   transition-colors mb-8"
        >
          <FiArrowLeft />
          <span>Quay lại danh sách giảng viên</span>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="section-container">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Image & Quick Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Profile Image */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden 
                            shadow-2xl mb-6 ring-4 ring-ht-red/20">
                {instructor.avatar && (
                  <Image
                    src={instructor.avatar}
                    alt={instructor.name}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>

              {/* Quick Stats */}
              <div className="bg-gradient-to-br from-ht-red to-orange-500 text-white 
                            rounded-2xl p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FiUsers size={24} />
                    <div>
                      <div className="text-2xl font-bold">2,000+</div>
                      <div className="text-sm opacity-90">Học viên đã đào tạo</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FiBook size={24} />
                    <div>
                      <div className="text-2xl font-bold">{instructor.experience}</div>
                      <div className="text-sm opacity-90">Kinh nghiệm</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FiStar size={24} />
                    <div>
                      <div className="text-2xl font-bold">4.9/5.0</div>
                      <div className="text-sm opacity-90">Đánh giá học viên</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-4">Muốn học với {instructor.name.split(' ').pop()}?</h3>
                <Link href="/contact">
                  <Button variant="primary" size="lg" className="w-full mb-3">
                    Đăng ký tư vấn
                  </Button>
                </Link>
                <p className="text-xs text-gray-500 text-center">
                  Nhận lộ trình học cá nhân hóa trong 24h
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Info */}
          <div className="lg:col-span-2">
            {/* Name & Title */}
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-3">
                {instructor.name}
              </h1>
              <p className="text-2xl text-ht-red font-semibold mb-4">
                {instructor.title}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {instructor.specialties.map((specialty, idx) => (
                  <Badge key={idx} variant="default">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Quote */}
            {instructor.quote && (
              <blockquote className="bg-gradient-to-br from-red-50 to-orange-50 
                                   border-l-4 border-ht-red p-6 rounded-r-2xl mb-8">
                <div className="text-6xl text-ht-red/20 mb-2">&ldquo;</div>
                <p className="text-xl italic text-gray-700 leading-relaxed">
                  {instructor.quote}
                </p>
                <div className="text-6xl text-ht-red/20 text-right">&rdquo;</div>
              </blockquote>
            )}

            {/* Credentials */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <FiAward className="text-ht-red" size={28} />
                <h2 className="text-2xl font-bold">Chứng Chỉ & Trình Độ</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {instructor.credentials.map((cred, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg 
                             hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-ht-red/10 rounded-full flex items-center 
                                  justify-center flex-shrink-0 mt-0.5">
                      <span className="text-ht-red font-bold text-sm">{idx + 1}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{cred}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Về {instructor.name.split(' ').pop()}</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  {instructor.bio}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Với {instructor.experience}, {instructor.name.split(' ').pop()} đã đào tạo 
                  hơn 2,000 học viên thành công, giúp họ đạt được mục tiêu học tập và 
                  sự nghiệp. Phương pháp giảng dạy của {instructor.name.split(' ').pop()} 
                  luôn tập trung vào việc phát triển năng lực thực chiến và tạo động lực 
                  học tập bền vững cho học viên.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Thành Tựu Nổi Bật</h2>
              <div className="space-y-4">
                {instructor.achievements.map((achievement, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-4 p-4 bg-gradient-to-r from-red-50 to-orange-50 
                             rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-ht-red text-white rounded-full 
                                  flex items-center justify-center flex-shrink-0 text-lg font-bold">
                      ✓
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-2">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Teaching Philosophy */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Triết Lý Giảng Dạy</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: '🎯',
                    title: 'Định hướng mục tiêu rõ ràng',
                    description: 'Mỗi học viên có lộ trình riêng phù hợp với năng lực và mục tiêu cá nhân'
                  },
                  {
                    icon: '💡',
                    title: 'Học qua thực hành',
                    description: 'Tối thiểu 70% thời gian luyện tập, áp dụng kiến thức vào tình huống thực tế'
                  },
                  {
                    icon: '🤝',
                    title: 'Đồng hành tận tâm',
                    description: 'Luôn sẵn sàng hỗ trợ học viên cả trong và ngoài giờ học'
                  },
                  {
                    icon: '📊',
                    title: 'Theo dõi tiến độ liên tục',
                    description: 'Đánh giá định kỳ và điều chỉnh phương pháp để tối ưu kết quả'
                  }
                ].map((philosophy, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-4xl">{philosophy.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{philosophy.title}</h3>
                      <p className="text-gray-600">{philosophy.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses Taught */}
            {instructorCourses.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    Các Khóa Học Giảng Dạy ({instructorCourses.length})
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {instructorCourses.slice(0, 4).map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
                {instructorCourses.length > 4 && (
                  <div className="text-center mt-6">
                    <Link href="/courses">
                      <Button variant="outline">
                        Xem tất cả {instructorCourses.length} khóa học
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Student Testimonials */}
            {instructorTestimonials.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-6">Học Viên Nói Gì?</h2>
                <div className="space-y-6">
                  {instructorTestimonials.map((testimonial) => (
                    <div 
                      key={testimonial.id}
                      className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl 
                               transition-all"
                    >
                      {/* Rating */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <FiStar key={i} className="text-yellow-400 fill-current" size={20} />
                        ))}
                      </div>

                      {/* Review */}
                      <blockquote className="text-gray-700 mb-4 leading-relaxed italic">
                        &quot;{testimonial.review}&quot;
                      </blockquote>

                      {/* Result Badge */}
                      <div className="inline-block px-4 py-2 bg-green-100 text-green-800 
                                    rounded-full text-sm font-semibold mb-4">
                        ✨ {testimonial.result}
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                        {testimonial.avatar && (
                          <div className="w-12 h-12 rounded-full overflow-hidden">
                            <Image
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <div className="font-bold">{testimonial.name}</div>
                          <div className="text-sm text-gray-600">{testimonial.course}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <FiCalendar className="text-ht-red" size={28} />
                <h2 className="text-2xl font-bold">Lịch Giảng Dạy</h2>
              </div>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { day: 'Thứ 2, 4, 6', time: '18:00 - 20:00', class: 'IELTS Foundation' },
                    { day: 'Thứ 3, 5, 7', time: '18:00 - 20:00', class: 'TOEIC B' },
                    { day: 'Thứ 7', time: '14:00 - 17:00', class: 'IELTS Intensive' },
                    { day: 'Chủ nhật', time: '09:00 - 12:00', class: 'TOEIC Cấp tốc' },
                  ].map((schedule, idx) => (
                    <div 
                      key={idx}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <FiCalendar className="text-ht-red" />
                        <span className="font-semibold">{schedule.day}</span>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{schedule.time}</div>
                      <div className="text-sm text-gray-500">{schedule.class}</div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 text-center pt-4 border-t">
                  * Lịch có thể thay đổi. Vui lòng liên hệ để xác nhận lớp còn chỗ.
                </p>
              </div>
            </div>

            {/* Social Links (if available) */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Kết Nối</h2>
              <div className="flex gap-4">
                <a
                  href={`mailto:${instructor.slug}@htedu.vn`}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-100 
                           hover:bg-ht-red hover:text-white rounded-lg transition-colors"
                >
                  <FiMail />
                  <span>Email</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 px-6 py-3 bg-gray-100 
                           hover:bg-blue-600 hover:text-white rounded-lg transition-colors"
                >
                  <FiLinkedin />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container bg-gradient-to-br from-ht-red to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Học Cùng {instructor.name.split(' ').pop()}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Đăng ký tư vấn để nhận lộ trình học cá nhân hóa và được sắp xếp lớp phù hợp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-ht-red hover:bg-gray-100 border-0"
              >
                Đăng ký tư vấn ngay
              </Button>
            </Link>
            <Link href="/courses">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-ht-red"
              >
                Xem các khóa học
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
            {[
              { icon: '🎯', text: 'Cam kết đầu ra' },
              { icon: '📋', text: 'Lộ trình cá nhân' },
              { icon: '💯', text: 'Học lại miễn phí' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-center gap-3">
                <span className="text-3xl">{item.icon}</span>
                <span className="font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Instructors */}
      <section className="section-container bg-gray-50">
        <h2 className="text-3xl font-heading font-bold text-center mb-12">
          Các Giảng Viên Khác
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {INSTRUCTORS.filter(i => i.id !== instructor.id).map((otherInstructor) => (
            <Link 
              key={otherInstructor.id}
              href={`/instructors/${otherInstructor.slug}`}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl 
                       transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 
                              ring-2 ring-gray-200 group-hover:ring-ht-red transition-all">
                  {otherInstructor.avatar && (
                    <Image
                      src={otherInstructor.avatar}
                      alt={otherInstructor.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-ht-red 
                               transition-colors">
                    {otherInstructor.name}
                  </h3>
                  <p className="text-sm text-ht-red font-semibold mb-2">
                    {otherInstructor.title}
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    {otherInstructor.experience}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {otherInstructor.specialties.slice(0, 2).map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
