import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COURSES, INSTRUCTORS } from '@/lib/data';
import CourseCard from '@/components/sections/CourseCard';
import Button from '@/components/ui/Button';
import { FiCheckCircle, FiClock, FiUsers, FiTrendingUp } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Luyện Thi IELTS - Từ Mất Gốc Đến 6.5+ | HT Education',
  description: 'Khóa học luyện thi IELTS với phương pháp 4T độc quyền. Cam kết đầu ra, lộ trình cá nhân hóa từ Pre-IELTS đến 6.5+',
  keywords: 'luyện thi IELTS, học IELTS Hà Nội, IELTS 6.5, IELTS 7.0',
};

export default function IELTSPage() {
  const ieltsCourses = COURSES.filter(course => course.category === 'ielts');
  const msHuong = INSTRUCTORS[0];

  const stages = [
    {
      level: 'Pre-IELTS',
      target: 'Nền tảng từ 0',
      duration: '2-3 tháng',
      description: 'Xây dựng nền tảng từ vựng & ngữ pháp từ con số 0',
      color: 'blue',
      objectives: [
        '500+ từ vựng cơ bản theo chủ đề',
        '12 thì cơ bản trong tiếng Anh',
        'Phát âm chuẩn với Pronunciation Workshop',
        'Nghe hiểu câu đơn giản'
      ],
      suitable: 'Học viên mất gốc hoàn toàn, chưa từng học IELTS'
    },
    {
      level: 'Introduction',
      target: '3.0 - 3.5',
      duration: '2-3 tháng',
      description: 'Làm quen với format bài thi chuẩn quốc tế',
      color: 'indigo',
      objectives: [
        'Hiểu cấu trúc 4 kỹ năng IELTS',
        'Làm quen với dạng bài Listening Part 1, 2',
        'Reading: Scan & Skim cơ bản',
        'Writing Task 1: Mô tả biểu đồ đơn giản',
        'Speaking Part 1: Trả lời câu hỏi cá nhân'
      ],
      suitable: 'Học viên có nền tảng cơ bản, cần làm quen bài thi'
    },
    {
      level: 'Foundation & Preparation',
      target: '4.0 - 5.5',
      duration: '4-6 tháng',
      description: 'Tăng tốc kỹ năng, luyện theo dạng bài',
      color: 'purple',
      badge: 'Phổ biến nhất',
      objectives: [
        '800+ từ vựng học thuật theo chủ đề',
        'Listening: Note-taking strategies',
        'Reading: 8 dạng bài phổ biến',
        'Writing Task 2: 12 dạng đề',
        'Speaking Part 2: Cue card strategies'
      ],
      suitable: 'Học sinh lớp 11-12, sinh viên năm 1-2'
    },
    {
      level: 'Intensive',
      target: '6.0 - 6.5+',
      duration: '3-4 tháng',
      description: 'Luyện đề chuyên sâu, tối ưu điểm số',
      color: 'green',
      objectives: [
        'Luyện đề thật IELTS Cambridge 15-19',
        'Chiến thuật làm bài nhanh cho mỗi kỹ năng',
        'Chữa bài Writing 1-1 với giảng viên',
        'Mock test hàng tuần với chấm điểm chuẩn',
        'Tips & Tricks cho từng dạng bài'
      ],
      suitable: 'Học viên đã có IELTS 5.5+, cần band cao du học/làm việc'
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                🎓 Chứng chỉ IELTS quốc tế
              </div>
              <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
                Luyện Thi IELTS
                <span className="block text-yellow-300 mt-2">Từ Mất Gốc Đến 6.5+</span>
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Phương pháp 4T độc quyền • Cam kết band điểm • Lộ trình cá nhân hóa 100%
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 border-0">
                    Đăng ký test miễn phí
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Xem lịch khai giảng
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: '500+', label: 'Học viên IELTS' },
                  { number: '7.5+', label: 'Điểm cao nhất' },
                  { number: '98%', label: 'Đạt mục tiêu' },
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
                <Image src="/images/courses/ielts-hero.jpg" alt="IELTS Course" width={600} height={700} className="w-full h-auto" />
                <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <Image src={msHuong.avatar} alt={msHuong.name} width={48} height={48} className="w-12 h-12 rounded-full" />
                    <div>
                      <div className="font-bold text-gray-900">{msHuong.name}</div>
                      <div className="text-sm text-gray-600">IELTS 7.5 • TOEIC 990</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4">Lộ Trình IELTS Chuẩn Quốc Tế</h2>
          <p className="text-xl text-gray-600">Từ mất gốc đến 6.5+ với phương pháp 4T</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 via-blue-500 to-green-500" />

            {/* Timeline Items */}
            <div className="space-y-12 lg:space-y-24">
              {stages.map((stage, idx) => (
                <div key={idx} className="relative">
                  <div className="lg:grid lg:grid-cols-2 gap-x-20 items-stretch">
                    
                    {/* CỘT NỘI DUNG CHÍNH (Level, Target, Suitable) */}
                    <div className={`flex ${idx % 2 === 0 ? 'lg:justify-end lg:text-right' : 'lg:col-start-2 lg:order-2 lg:text-left'}`}>
                      <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-8 w-full flex flex-col ${idx % 2 === 0 ? 'lg:items-end' : 'lg:items-start'}`}>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                            stage.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                            stage.color === 'indigo' ? 'bg-indigo-100 text-indigo-800' :
                            stage.color === 'purple' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {stage.duration}
                          </span>
                          {stage.badge && (
                            <span className="inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800">
                              ⭐ {stage.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-3xl font-heading font-bold text-gray-900 leading-tight">
                          {stage.level}
                        </h3>
                        <p className="mt-2 text-3xl font-extrabold text-ht-red tracking-tight">
                          {stage.target}
                        </p>
                        <p className="mt-4 text-base text-gray-600 leading-relaxed">
                          {stage.description}
                        </p>

                        <div className="mt-auto pt-6 w-full">
                          <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 text-left">
                            <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Phù hợp</div>
                            <div className="text-sm text-gray-700 leading-relaxed">{stage.suitable}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Circle Marker */}
                    <div className="hidden lg:grid absolute left-1/2 -translate-x-1/2 top-10 w-16 h-16 rounded-full bg-white border-4 border-ht-red place-items-center z-10 shadow-lg">
                      <span className="text-2xl font-bold text-ht-red leading-none select-none">{idx + 1}</span>
                    </div>

                    {/* CỘT MỤC TIÊU (Objectives) */}
                    <div className={`flex ${idx % 2 === 0 ? 'lg:col-start-2' : 'lg:col-start-1 lg:order-1'}`}>
                      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm w-full flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-6">
                          <FiCheckCircle className="text-green-600 w-6 h-6"/>
                          <h4 className="font-bold text-xl text-gray-900">Mục tiêu đạt được</h4>
                        </div>
                        <ul className="space-y-4">
                          {stage.objectives.map((obj, i) => (
                            <li key={i} className="flex items-start gap-3 text-base text-gray-700">
                              <span className="mt-[10px] w-2 h-2 rounded-full bg-ht-red flex-shrink-0" />
                              <span className="leading-relaxed">{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <section className="section-container bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">Chọn Khóa Học Phù Hợp</h2>
          <p className="text-xl text-gray-600">{ieltsCourses.length} khóa học IELTS đang mở</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ieltsCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section-container">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">Tại Sao Chọn IELTS Tại HT EDU?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <FiCheckCircle size={32} />, title: 'Cam Kết Band Điểm', description: 'Không đạt band cam kết - Học lại miễn phí 100% đến khi đạt' },
            { icon: <FiUsers size={32} />, title: 'Lớp Nhỏ 8-12 Người', description: 'Giảng viên chú ý đến từng học viên, chữa bài 1-1' },
            { icon: <FiTrendingUp size={32} />, title: 'Lộ Trình Cá Nhân', description: 'Test đầu vào 4 kỹ năng, lộ trình riêng trong 24h' },
            { icon: <FiClock size={32} />, title: 'Mock Test Thật', description: 'Thi thử hàng tuần với đề Cambridge chính thống' }
          ].map((item, idx) => (
            <div key={idx} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-ht-red/10 text-ht-red rounded-full mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">Bắt Đầu Hành Trình Chinh Phục IELTS</h2>
          <p className="text-xl mb-8 opacity-90">Test miễn phí 30 phút để biết trình độ hiện tại và lộ trình phù hợp</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 border-0">Đăng ký test miễn phí</Button>
            </Link>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">Tư vấn lộ trình 1-1</Button>
          </div>
        </div>
      </section>
    </div>
  );
}