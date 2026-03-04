import { Metadata } from 'next';
import Image from 'next/image';
import Method4T from '@/components/sections/Method4T';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Phương Pháp 4T - HT Education',
  description: 'HTEDU METHOD - Phương pháp giảng dạy độc quyền với 4T: Test, Target, Tailor, Tracking',
};

export default function MethodPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-6 py-3 bg-ht-red/10 rounded-full 
                        text-ht-red font-semibold mb-6">
            💡 Phương Pháp Độc Quyền
          </div>
          <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
            HTEDU METHOD <span className="text-ht-red">4T</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
            &quot;Vấn đề không nằm ở khả năng, mà nằm ở phương pháp học&quot;
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Phương pháp giảng dạy độc quyền do Ms. Từ Thị Thu Hương và các 
            chuyên gia HT EDU nghiên cứu xây dựng
          </p>

          {/* Founder Card */}
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl mx-auto">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="/images/instructors/ms-huong.jpg"
                  alt="Ms. Thu Hương"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold mb-2">Ms. Từ Thị Thu Hương</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>🎓 MBA Texas A&M University (USA)</p>
                  <p>📜 TOEIC 990/990 - IELTS 7.5</p>
                  <p>👥 8+ năm kinh nghiệm, 4,000+ học viên</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4T Method */}
      <Method4T />

      {/* Techniques */}
      <section className="section-container bg-gray-50">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          Kỹ Thuật Giảng Dạy Chuyên Sâu
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: 'Diagnostic Teaching',
              subtitle: 'Phân tích lỗi sai 360°',
              icon: '🔍',
              description: 'Chỉ ra đúng điểm yếu cần cải thiện thông qua phân tích chi tiết từng bài làm',
              features: [
                'AI phân tích lỗi sai tự động',
                '15+ loại lỗi phổ biến',
                'Feedback chi tiết 1:1',
                'Roadmap cải thiện cụ thể',
              ],
            },
            {
              title: 'High-Intensity Review',
              subtitle: 'Ôn tập cường độ cao',
              icon: '⚡',
              description: 'Lặp lại và củng cố kiến thức bằng mini test, flashcard, phản xạ từ khóa',
              features: [
                'Mini test sau mỗi bài học',
                'Flashcard spaced repetition',
                'Phản xạ từ vựng tự động',
                'Ghi nhớ tăng 95%',
              ],
            },
            {
              title: 'Phản Hồi 1:1',
              subtitle: 'Hỗ trợ cá nhân hóa',
              icon: '🎯',
              description: 'Đơn giản hóa kiến thức khó, giúp học viên hiểu – nhớ – áp dụng ngay',
              features: [
                'Giải đáp trong 24h',
                'Voice feedback cho Speaking',
                'Chữa bài Writing chi tiết',
                'Mentor 1:1 mỗi tháng',
              ],
            },
          ].map((technique, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border-2 border-gray-100 
                       hover:border-ht-red hover:shadow-xl transition-all"
            >
              <div className="text-5xl mb-4">{technique.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{technique.title}</h3>
              <p className="text-ht-red font-semibold mb-4">{technique.subtitle}</p>
              <p className="text-gray-600 mb-6">{technique.description}</p>
              <ul className="space-y-2">
                {technique.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-ht-red">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="section-container">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          Phương Pháp 4T vs Phương Pháp Truyền Thống
        </h2>

        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-4 text-left border-b-2">Tiêu chí</th>
                <th className="p-4 text-center border-b-2 text-gray-500">
                  Phương pháp truyền thống
                </th>
                <th className="p-4 text-center border-b-2 text-ht-red font-bold">
                  HTEDU METHOD 4T ✓
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  criteria: 'Đánh giá đầu vào',
                  traditional: 'Test đơn giản 20 câu',
                  method4t: 'Diagnostic 360° cả 4 kỹ năng',
                },
                {
                  criteria: 'Mục tiêu',
                  traditional: 'Mơ hồ: "học giỏi"',
                  method4t: 'Cụ thể: IELTS 7.0, TOEIC 650+',
                },
                {
                  criteria: 'Lộ trình',
                  traditional: 'Đại trà theo sách',
                  method4t: 'Cá nhân hóa 100%',
                },
                {
                  criteria: 'Theo dõi',
                  traditional: 'Chỉ test cuối khóa',
                  method4t: 'Tracking realtime hàng tuần',
                },
                {
                  criteria: 'Kết quả',
                  traditional: '~60% đạt mục tiêu',
                  method4t: '98% đạt cam kết',
                },
              ].map((row, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-semibold">{row.criteria}</td>
                  <td className="p-4 text-center text-gray-500">
                    {row.traditional}
                  </td>
                  <td className="p-4 text-center text-ht-red font-semibold">
                    ✓ {row.method4t}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Trải Nghiệm Phương Pháp 4T Ngay Hôm Nay
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Test miễn phí 30 phút để nhận lộ trình cá nhân hóa từ chuyên gia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Đăng ký test miễn phí
            </Button>
            <Button variant="secondary" size="lg">
              Tải brochure phương pháp 4T
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
