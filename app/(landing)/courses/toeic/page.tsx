import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COURSES } from '@/lib/data';
import CourseCard from '@/components/sections/CourseCard';
import Button from '@/components/ui/Button';
import { FiAward, FiBriefcase, FiTrendingUp, FiClock } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Luyện Thi TOEIC - Từ Mất Gốc Đến 650+ | HT Education',
  description: 'Khóa học luyện thi TOEIC 2 kỹ năng & 4 kỹ năng. Cam kết điểm số, lịch học linh hoạt cho người đi làm',
  keywords: 'luyện thi TOEIC, học TOEIC Hà Nội, TOEIC 650, TOEIC 4 kỹ năng',
};

export default function TOEICPage() {
  const toeicCourses = COURSES.filter(course => course.category === 'toeic');

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 to-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23ffffff" fill-opacity="1" fill-rule="evenodd"%3E%3Cpath d="M0 40L40 0H20L0 20M40 40V20L20 40"/%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                💼 Chứng chỉ TOEIC quốc tế
              </div>
              <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
                Luyện Thi TOEIC
                <span className="block text-yellow-300 mt-2">Từ Mất Gốc Đến 650+</span>
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Tối ưu cho người đi làm • Lịch học linh hoạt • Cam kết điểm số
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/contact">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-gray-100 border-0"
                  >
                    Đăng ký học thử
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-orange-600"
                >
                  Xem lịch cuối tuần
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: '800+', label: 'Học viên TOEIC' },
                  { number: '850+', label: 'Điểm cao nhất' },
                  { number: '3 tháng', label: 'Lộ trình nhanh' },
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-3xl font-bold text-yellow-300">{stat.number}</div>
                    <div className="text-sm opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/courses/toeic-hero.jpg"
                  alt="TOEIC Course"
                  width={600}
                  height={700}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOEIC Types */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            2 Loại Chứng Chỉ TOEIC
          </h2>
          <p className="text-xl text-gray-600">
            Chọn loại phù hợp với mục tiêu của bạn
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* TOEIC Listening & Reading */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border-4 border-orange-200">
            <div className="text-5xl mb-4">📖</div>
            <h3 className="text-3xl font-bold mb-4">TOEIC 2 Kỹ Năng</h3>
            <p className="text-xl text-orange-600 font-semibold mb-4">
              Listening + Reading (990 điểm)
            </p>
            <p className="text-gray-600 mb-6">
              Phổ biến nhất, dùng cho tốt nghiệp, xin việc, thăng tiến
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <FiClock className="text-orange-600 mt-1 flex-shrink-0" />
                <div>
                  <strong>Thời gian thi:</strong> 120 phút
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiBriefcase className="text-orange-600 mt-1 flex-shrink-0" />
                <div>
                  <strong>Phù hợp:</strong> Sinh viên, người đi làm cần chứng chỉ nhanh
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <strong className="block mb-2">Cấu trúc bài thi:</strong>
              <ul className="space-y-1 text-sm">
                <li>• Part 1-4: Listening (100 câu - 45 phút)</li>
                <li>• Part 5-7: Reading (100 câu - 75 phút)</li>
              </ul>
            </div>

            <div className="border-t pt-4">
              <strong className="block mb-2">Các khóa học:</strong>
              <div className="flex flex-wrap gap-2">
                {['Pre-TOEIC', 'TOEIC A', 'TOEIC B', 'Cấp tốc'].map((course, idx) => (
                  <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-800 
                                          rounded-full text-sm font-semibold">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* TOEIC 4 Skills */}
          <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white 
                        p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-400 text-gray-900 
                          rounded-full text-xs font-bold">
              ⭐ HOT
            </div>
            
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-3xl font-bold mb-4">TOEIC 4 Kỹ Năng</h3>
            <p className="text-xl text-yellow-300 font-semibold mb-4">
              Listening + Reading + Speaking + Writing
            </p>
            <p className="opacity-90 mb-6">
              Đánh giá toàn diện, cần thiết cho vị trí quản lý, môi trường quốc tế
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <FiClock className="text-yellow-300 mt-1 flex-shrink-0" />
                <div>
                  <strong>Thời gian thi:</strong> 200 phút
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiTrendingUp className="text-yellow-300 mt-1 flex-shrink-0" />
                <div>
                  <strong>Phù hợp:</strong> Quản lý, làm việc môi trường quốc tế
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg mb-6">
              <strong className="block mb-2">Cấu trúc bài thi:</strong>
              <ul className="space-y-1 text-sm">
                <li>• Listening: 100 câu</li>
                <li>• Reading: 100 câu</li>
                <li>• Speaking: 11 câu (20 phút)</li>
                <li>• Writing: 8 câu (60 phút)</li>
              </ul>
            </div>

            <div className="border-t border-white/20 pt-4">
              <strong className="block mb-2">Các khóa học:</strong>
              <div className="flex flex-wrap gap-2">
                {['TOEIC A+ (500+)', 'TOEIC B+ (650+)'].map((course, idx) => (
                  <span key={idx} className="px-3 py-1 bg-white text-orange-600 
                                          rounded-full text-sm font-semibold">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section-container bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Lộ Trình TOEIC Chi Tiết
          </h2>
          <p className="text-xl text-gray-600">
            Từ 300 đến 850+ với 6 cấp độ rõ ràng
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Pre-TOEIC',
                target: '300-350',
                color: 'blue',
                duration: '2 tháng',
                objectives: [
                  'Củng cố nền tảng ngữ pháp',
                  'Học chiến lược làm bài',
                  '500+ từ vựng TOEIC cơ bản',
                  'Làm quen format 7 Parts'
                ]
              },
              {
                name: 'TOEIC A',
                target: '450-500',
                color: 'indigo',
                duration: '3 tháng',
                objectives: [
                  'Mở rộng từ vựng văn phòng',
                  'Luyện Part 1, 2, 3 (Listening)',
                  'Luyện Part 5, 6 (Reading)',
                  'Tốc độ làm bài tăng 30%'
                ]
              },
              {
                name: 'TOEIC B',
                target: '600-650',
                color: 'purple',
                duration: '3 tháng',
                badge: 'Phổ biến',
                objectives: [
                  'Học chuyên sâu tất cả Parts',
                  'Từ vựng chuyên ngành',
                  'Kỹ thuật skimming Part 7',
                  'Mock test hàng tuần'
                ]
              },
              {
                name: 'TOEIC A+ (4 kỹ năng)',
                target: '500+ Speaking/Writing',
                color: 'orange',
                duration: '4 tháng',
                objectives: [
                  'Speaking: 11 dạng câu hỏi',
                  'Writing: Email, Essay',
                  'Phát âm chuẩn Mỹ',
                  'Luyện nói 1-1 với giáo viên'
                ]
              },
              {
                name: 'TOEIC B+ (4 kỹ năng)',
                target: '650+ Speaking/Writing',
                color: 'red',
                duration: '4 tháng',
                objectives: [
                  'Giao tiếp tự tin trong meeting',
                  'Viết báo cáo chuyên nghiệp',
                  'Presentation skills',
                  'Business English nâng cao'
                ]
              },
              {
                name: 'Luyện Thi Cấp Tốc',
                target: 'Ôn tập toàn diện',
                color: 'green',
                duration: '4 tuần',
                objectives: [
                  'Tổng hợp kiến thức cốt lõi',
                  'Luyện đề thật ETS',
                  'Tips & Tricks từng Part',
                  'Thi thử 5 lần/tuần'
                ]
              }
            ].map((level, idx) => (
              <div
                key={idx}
                className={`bg-white p-6 rounded-2xl border-2 ${
                  level.badge ? 'border-yellow-400 shadow-xl' : 'border-gray-200 shadow-lg'
                } hover:shadow-2xl transition-all relative`}
              >
                {level.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 
                                px-3 py-1 bg-yellow-400 text-gray-900 rounded-full 
                                text-xs font-bold">
                    ⭐ {level.badge}
                  </div>
                )}

                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
                  level.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                  level.color === 'indigo' ? 'bg-indigo-100 text-indigo-800' :
                  level.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                  level.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                  level.color === 'red' ? 'bg-red-100 text-red-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {level.duration}
                </div>

                <h3 className="text-xl font-bold mb-2">{level.name}</h3>
                <p className="text-2xl font-bold text-orange-600 mb-4">
                  {level.target}
                </p>

                <ul className="space-y-2">
                  {level.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-orange-600 mt-0.5">✓</span>
                      <span className="text-gray-700">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why TOEIC */}
      <section className="section-container">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          Tại Sao Nên Chọn TOEIC?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: <FiBriefcase size={40} />,
              title: 'Tốt Nghiệp & Xin Việc',
              description: 'Hầu hết trường ĐH yêu cầu TOEIC 450-650 để tốt nghiệp. Nhiều công ty yêu cầu TOEIC khi tuyển dụng.',
              color: 'blue'
            },
            {
              icon: <FiTrendingUp size={40} />,
              title: 'Thăng Tiến Nhanh',
              description: 'TOEIC cao giúp bạn được ưu tiên trong các vị trí quản lý và môi trường làm việc quốc tế.',
              color: 'orange'
            },
            {
              icon: <FiAward size={40} />,
              title: 'Dễ Học & Thi Nhiều',
              description: 'Format cố định, dễ ôn luyện. Thi mỗi tháng, điểm có hiệu lực 2 năm.',
              color: 'green'
            }
          ].map((item, idx) => (
            <div key={idx} className="text-center p-8 bg-white rounded-2xl shadow-lg 
                                    hover:shadow-2xl transition-all">
              <div className={`inline-flex items-center justify-center w-20 h-20 mb-6
                            rounded-full ${
                              item.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                              item.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                              'bg-green-100 text-green-600'
                            }`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course Cards */}
      <section className="section-container bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Các Khóa Học TOEIC
          </h2>
          <p className="text-xl text-gray-600">
            {toeicCourses.length} khóa học đang mở - Lịch linh hoạt
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toeicCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container bg-gradient-to-br from-orange-500 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Đăng Ký Học TOEIC Ngay Hôm Nay
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Nhận ưu đãi lên đến 40% cho học viên đăng ký trong tháng 1/2026
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-orange-600 hover:bg-gray-100 border-0"
              >
                Đăng ký ngay
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-orange-600"
            >
              Tải bộ đề TOEIC miễn phí
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
