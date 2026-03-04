'use client';

import { FiSearch, FiTarget, FiSettings, FiTrendingUp } from 'react-icons/fi';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Method4T() {
  const methods = [
    {
      icon: <FiSearch size={40} />,
      title: 'Test',
      subtitle: 'Chẩn đoán 360°',
      color: 'blue',
      description: 'Test đầu vào 4 kỹ năng để xác định chính xác trình độ hiện tại, điểm mạnh và điểm cần cải thiện',
      details: [
        'Listening: Nghe hiểu các dạng bài',
        'Reading: Tốc độ & hiểu sâu',
        'Speaking: Phát âm & lưu loát',
        'Writing: Cấu trúc & từ vựng'
      ],
      result: 'Báo cáo chi tiết trong 24h'
    },
    {
      icon: <FiTarget size={40} />,
      title: 'Target',
      subtitle: 'Mục tiêu cụ thể',
      color: 'red',
      description: 'Thiết lập mục tiêu rõ ràng, có thể đo lường được dựa trên nhu cầu và timeline của bạn',
      details: [
        'Mục tiêu: IELTS 6.5, TOEIC 650+',
        'Timeline: 3-6 tháng',
        'Milestones: Đánh giá hàng tháng',
        'Cam kết: Học lại miễn phí nếu không đạt'
      ],
      result: 'Lộ trình cá nhân hóa 100%'
    },
    {
      icon: <FiSettings size={40} />,
      title: 'Tailor',
      subtitle: 'Cá nhân hóa lộ trình',
      color: 'orange',
      description: 'Xây dựng chương trình học riêng cho từng học viên, phù hợp với điểm yếu và phong cách học',
      details: [
        'Điều chỉnh nội dung theo điểm yếu',
        'Tốc độ học phù hợp năng lực',
        'Bài tập & đề thi theo level',
        'Feedback 1-1 từ giảng viên'
      ],
      result: 'Hiệu quả gấp 3 lần phương pháp truyền thống'
    },
    {
      icon: <FiTrendingUp size={40} />,
      title: 'Tracking',
      subtitle: 'Theo dõi realtime',
      color: 'green',
      description: 'Giám sát tiến độ học tập liên tục, điều chỉnh kịp thời để đảm bảo đạt mục tiêu đúng hạn',
      details: [
        'Dashboard học tập 24/7',
        'Mini test sau mỗi buổi học',
        'Mock test hàng tuần',
        'Báo cáo chi tiết cho phụ huynh'
      ],
      result: '98% học viên đạt mục tiêu cam kết'
    }
  ];

  return (
    <section className="section-container">
      <div className="text-center mb-16">
        <div className="inline-block px-6 py-3 bg-ht-red/10 rounded-full text-ht-red 
                      font-semibold mb-6">
          💡 Phương Pháp Độc Quyền
        </div>
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
          HTEDU METHOD <span className="text-ht-red">4T</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Phương pháp giảng dạy khoa học, được chứng minh hiệu quả qua 2,000+ học viên
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {methods.map((method, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl 
                     transition-all duration-300 border-t-4 ${
                       method.color === 'blue' ? 'border-blue-500' :
                       method.color === 'red' ? 'border-red-500' :
                       method.color === 'orange' ? 'border-orange-500' :
                       'border-green-500'
                     } group cursor-pointer hover:-translate-y-2`}
          >
            {/* Icon */}
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6
                          transition-all duration-300 ${
                            method.color === 'blue' ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' :
                            method.color === 'red' ? 'bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white' :
                            method.color === 'orange' ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white' :
                            'bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white'
                          }`}>
              {method.icon}
            </div>

            {/* Title */}
            <h3 className="text-3xl font-bold mb-2">{method.title}</h3>
            <p className={`font-semibold mb-4 ${
              method.color === 'blue' ? 'text-blue-600' :
              method.color === 'red' ? 'text-red-600' :
              method.color === 'orange' ? 'text-orange-600' :
              'text-green-600'
            }`}>
              {method.subtitle}
            </p>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {method.description}
            </p>

            {/* Details */}
            <ul className="space-y-2 mb-6">
              {method.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className={`mt-1 ${
                    method.color === 'blue' ? 'text-blue-600' :
                    method.color === 'red' ? 'text-red-600' :
                    method.color === 'orange' ? 'text-orange-600' :
                    'text-green-600'
                  }`}>✓</span>
                  <span className="text-gray-700">{detail}</span>
                </li>
              ))}
            </ul>

            {/* Result */}
            <div className={`p-3 rounded-lg text-sm font-semibold ${
              method.color === 'blue' ? 'bg-blue-50 text-blue-800' :
              method.color === 'red' ? 'bg-red-50 text-red-800' :
              method.color === 'orange' ? 'bg-orange-50 text-orange-800' :
              'bg-green-50 text-green-800'
            }`}>
              → {method.result}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <p className="text-lg text-gray-600 mb-6">
          Muốn biết phương pháp 4T phù hợp với bạn như thế nào?
        </p>
        <Link href="/method">
          <Button variant="primary" size="lg">
            Tìm hiểu chi tiết về phương pháp 4T
          </Button>
        </Link>
      </div>
    </section>
  );
}
