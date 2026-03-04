import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { COURSES, INSTRUCTORS } from '@/lib/data';
import CourseCard from '@/components/sections/CourseCard';
import Button from '@/components/ui/Button';
import { FiHeart, FiSmile, FiStar, FiAward } from 'react-icons/fi';

export const metadata: Metadata = {
  title: "Kid's Box - Tiếng Anh Thiếu Nhi Chuẩn Cambridge | HT Education",
  description: "Chương trình tiếng Anh thiếu nhi chuẩn Cambridge cho trẻ 5-10 tuổi. Giáo viên quốc tế, phương pháp Interactive Learning",
  keywords: 'tiếng anh thiếu nhi, kids box, cambridge young learners, tiếng anh trẻ em',
};

export default function KidsBoxPage() {
  const kidsBoxCourses = COURSES.filter(course => course.category === 'kids-box');
  const teacherJenilyn = INSTRUCTORS[1];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 
                        text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full animate-bounce" 
               style={{ animationDelay: '0s', animationDuration: '3s' }} />
          <div className="absolute top-40 right-20 w-16 h-16 bg-pink-300 rounded-full animate-bounce" 
               style={{ animationDelay: '0.5s', animationDuration: '2.5s' }} />
          <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-blue-300 rounded-full animate-bounce" 
               style={{ animationDelay: '1s', animationDuration: '3.5s' }} />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                👶 Dành cho bé 5-10 tuổi
              </div>
              <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
                Kid&apos;s Box
                <span className="block text-yellow-300 mt-2">
                  Tiếng Anh Thiếu Nhi
                </span>
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Chương trình chuẩn Cambridge • Giáo viên quốc tế • 
                Phương pháp Interactive vui nhộn
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/contact">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-purple-600 hover:bg-gray-100 border-0"
                  >
                    Đăng ký học thử miễn phí
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-purple-600"
                >
                  Xem video lớp học
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: '300+', label: 'Bé đã học' },
                  { number: '100%', label: 'Phụ huynh hài lòng' },
                  { number: '1:12', label: 'GV:Học sinh' },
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
                  src="/images/courses/kids-hero.jpg"
                  alt="Kids Box Course"
                  width={600}
                  height={700}
                  className="w-full h-auto"
                />
                {/* Teacher Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <Image
                      src={teacherJenilyn.avatar}
                      alt={teacherJenilyn.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-bold text-gray-900">Teacher Jenilyn</div>
                      <div className="text-sm text-gray-600">Philippines 🇵🇭</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cambridge Levels */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            4 Cấp Độ Chuẩn <span className="text-purple-600">Cambridge</span>
          </h2>
          <p className="text-xl text-gray-600">
            Lộ trình học bài bản từ 5-10 tuổi
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              level: 'Beginners',
              age: '5-6 tuổi',
              mascot: '🐣',
              color: 'yellow',
              description: 'Làm quen từ vựng, môi trường học đa tương tác',
              objectives: [
                '200 từ vựng cơ bản',
                'Alphabet & Phonics',
                'Nghe hiểu câu đơn giản',
                'Nói câu ngắn về bản thân',
                'Tô màu, ghép hình với chữ'
              ]
            },
            {
              level: 'Starters',
              age: '6-7 tuổi',
              mascot: '🐥',
              color: 'blue',
              description: 'Xây nền đọc – viết, tăng phản xạ giao tiếp',
              objectives: [
                '500+ từ vựng theo chủ đề',
                'Đọc câu đơn giản',
                'Viết câu cơ bản',
                'Trả lời câu hỏi về gia đình',
                'Chơi game tương tác'
              ]
            },
            {
              level: 'Movers',
              age: '7-9 tuổi',
              mascot: '🦅',
              color: 'green',
              description: 'Mở rộng cấu trúc câu, luyện kể chuyện',
              objectives: [
                '800+ từ vựng đa dạng',
                'Đọc đoạn văn ngắn',
                'Viết đoạn văn 4-5 câu',
                'Kể chuyện đơn giản',
                'Thi Cambridge YLE'
              ]
            },
            {
              level: 'Flyers',
              age: '9-10 tuổi',
              mascot: '🦉',
              color: 'purple',
              description: 'Hoàn thiện kỹ năng, chuẩn bị thi Cambridge',
              objectives: [
                '1000+ từ vựng học thuật',
                'Đọc hiểu đoạn văn dài',
                'Viết đoạn văn có cấu trúc',
                'Thuyết trình tiếng Anh',
                'Sẵn sàng thi Cambridge Flyers'
              ]
            }
          ].map((stage, idx) => (
            <div
              key={idx}
              className={`bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl 
                        transition-all border-4 ${
                          stage.color === 'yellow' ? 'border-yellow-300' :
                          stage.color === 'blue' ? 'border-blue-300' :
                          stage.color === 'green' ? 'border-green-300' :
                          'border-purple-300'
                        }`}
            >
              <div className="text-6xl mb-3 text-center">{stage.mascot}</div>
              <h3 className="text-2xl font-bold text-center mb-2">{stage.level}</h3>
              <p className={`text-center font-semibold mb-4 ${
                stage.color === 'yellow' ? 'text-yellow-600' :
                stage.color === 'blue' ? 'text-blue-600' :
                stage.color === 'green' ? 'text-green-600' :
                'text-purple-600'
              }`}>
                {stage.age}
              </p>
              <p className="text-gray-600 text-sm mb-4 text-center">
                {stage.description}
              </p>

              <div className="space-y-2">
                <strong className="text-sm block">Bé sẽ học được:</strong>
                {stage.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs">
                    <span className={
                      stage.color === 'yellow' ? 'text-yellow-600' :
                      stage.color === 'blue' ? 'text-blue-600' :
                      stage.color === 'green' ? 'text-green-600' :
                      'text-purple-600'
                    }>✓</span>
                    <span className="text-gray-700">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Teaching Method */}
      <section className="section-container bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Phương Pháp <span className="text-purple-600">Interactive Learning</span>
          </h2>
          <p className="text-xl text-gray-600">
            Học qua chơi - Chơi mà học
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: '🎭',
              title: 'TPR Method',
              subtitle: 'Total Physical Response',
              description: 'Bé học qua hành động và chuyển động cơ thể. Nhảy, hát, vỗ tay cùng tiếng Anh!',
              color: 'pink'
            },
            {
              icon: '📖',
              title: 'Story-Telling',
              subtitle: 'Kể chuyện sinh động',
              description: 'Giáo viên kể chuyện bằng puppets, tranh ảnh minh họa. Bé tham gia vào câu chuyện.',
              color: 'blue'
            },
            {
              icon: '🎵',
              title: 'Songs & Chants',
              subtitle: 'Hát & Điệu Nhảy',
              description: 'Học từ vựng qua bài hát catchy. Bé nhớ lâu và thích học hơn!',
              color: 'yellow'
            },
            {
              icon: '🎲',
              title: 'Games',
              subtitle: 'Trò chơi tương tác',
              description: 'Trò chơi nhóm, tranh tài, giải đố. Bé háo hức đến lớp mỗi buổi!',
              color: 'green'
            }
          ].map((method, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg text-center 
                                    hover:shadow-2xl transition-all">
              <div className="text-5xl mb-3">{method.icon}</div>
              <h3 className="text-xl font-bold mb-1">{method.title}</h3>
              <p className={`text-sm font-semibold mb-3 ${
                method.color === 'pink' ? 'text-pink-600' :
                method.color === 'blue' ? 'text-blue-600' :
                method.color === 'yellow' ? 'text-yellow-600' :
                'text-green-600'
              }`}>
                {method.subtitle}
              </p>
              <p className="text-gray-600 text-sm">{method.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-container">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          Tại Sao Phụ Huynh Chọn HT EDU?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <FiHeart size={32} />,
              title: 'Môi Trường An Toàn',
              description: 'Phòng học thoáng mát, sạch sẽ. Camera giám sát 24/7. Phụ huynh yên tâm.',
              color: 'red'
            },
            {
              icon: <FiSmile size={32} />,
              title: 'Lớp Nhỏ 8-12 Bé',
              description: 'Giáo viên chú ý đến từng em. Không bé nào bị bỏ rơi.',
              color: 'blue'
            },
            {
              icon: <FiStar size={32} />,
              title: 'Giáo Viên Quốc Tế',
              description: 'Cô Jenilyn (Philippines) với 5+ năm kinh nghiệm dạy ESL cho trẻ em.',
              color: 'yellow'
            },
            {
              icon: <FiAward size={32} />,
              title: 'Chuẩn Cambridge',
              description: 'Sách giáo trình chính thống. Sẵn sàng thi Cambridge Young Learners.',
              color: 'green'
            }
          ].map((item, idx) => (
            <div key={idx} className="text-center p-6 bg-white rounded-2xl shadow-lg 
                                    hover:shadow-2xl transition-all">
              <div className={`inline-flex items-center justify-center w-16 h-16 mb-4
                            rounded-full ${
                              item.color === 'red' ? 'bg-red-100 text-red-600' :
                              item.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                              item.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                              'bg-green-100 text-green-600'
                            }`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="section-container bg-purple-50">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Phụ Huynh Nói Gì?
          </h2>
          <p className="text-xl text-gray-600">
            300+ gia đình đã tin tưởng
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              parent: 'Chị Nguyễn Thu Hà',
              child: 'Bé Minh Anh, 7 tuổi',
              review: 'Con em từ rụt rè thành tự tin thuyết trình bằng tiếng Anh sau 3 tháng với cô Jenilyn. Phương pháp dạy vui, con háo hức đi học mỗi ngày!',
              rating: 5
            },
            {
              parent: 'Anh Trần Văn B',
              child: 'Bé Bảo Nam, 6 tuổi',
              review: 'Lớp học nhỏ nên cô quan tâm từng bé. Con em phát âm chuẩn hơn hẳn, từ vựng tăng rõ rệt. Rất hài lòng!',
              rating: 5
            },
            {
              parent: 'Chị Phạm Thị C',
              child: 'Bé Khánh Linh, 8 tuổi',
              review: 'Sách giáo trình Cambridge chuẩn quốc tế. Con học được 6 tháng và thi đạu Starters Certificate. Cảm ơn HT EDU!',
              rating: 5
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                &quot;{item.review}&quot;
              </p>
              <div className="border-t pt-4">
                <strong className="block text-gray-900">{item.parent}</strong>
                <span className="text-sm text-gray-600">{item.child}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Course Cards */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-heading font-bold mb-4">
            Các Lớp Đang Mở
          </h2>
          <p className="text-xl text-gray-600">
            Chọn lớp phù hợp với độ tuổi bé
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kidsBoxCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Cho Bé Học Thử 1 Buổi Miễn Phí! 
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Để bé trải nghiệm lớp học vui nhộn với Teacher Jenilyn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 border-0"
              >
                Đăng ký học thử ngay
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-purple-600"
            >
              Tải tài liệu học tại nhà
            </Button>
          </div>

          <div className="mt-12 text-sm opacity-90">
            🎁 Ưu đãi tháng 1: Tặng bộ sách Cambridge khi đăng ký khóa học
          </div>
        </div>
      </section>
    </div>
  );
}
