import { Metadata } from 'next';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CORE_VALUES, INSTRUCTORS } from '@/lib/data';
import InstructorCard from '@/components/sections/InstructorCard';

export const metadata: Metadata = {
  title: 'Về Chúng Tôi - HT Education',
  description: 'Tìm hiểu về HT Education, triết lý giáo dục, sứ mệnh và đội ngũ chuyên gia',
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
            Về <span className="text-ht-red">HT Education</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            HT EDU được xây dựng với niềm tin rằng giáo dục không chỉ truyền đạt 
            kiến thức, mà phải đánh thức khát vọng và phát triển năng lực thật 
            cho mỗi người.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-container bg-gradient-to-br from-red-50 to-orange-50">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { number: '2,000+', label: 'Học viên đã đào tạo', icon: '👥' },
            { number: '98%', label: 'Đạt mục tiêu cam kết', icon: '🎯' },
            { number: '8+', label: 'Năm kinh nghiệm', icon: '⏳' },
            { number: '4.9★', label: 'Đánh giá trung bình', icon: '⭐' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-4xl font-bold text-ht-red mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-heading font-bold text-center mb-12">
            Triết Lý Giáo Dục HT
          </h2>
          
          <div className="bg-gradient-to-br from-ht-red to-orange-500 text-white 
                        rounded-2xl p-8 lg:p-12 mb-12">
            <blockquote className="text-2xl lg:text-3xl font-medium leading-relaxed text-center">
              &quot;Giáo dục không chỉ truyền đạt kiến thức, mà đánh thức khát vọng, 
              phát triển năng lực và hình thành nhân cách để mỗi người trở thành 
              phiên bản tốt nhất của chính mình.&quot;
            </blockquote>
          </div>

          <div className="space-y-6">
            {[
              'Mỗi con người đều có tiềm năng và khát vọng riêng',
              'Giáo dục phải giúp học sinh tự tin học tốt – bản lĩnh làm giỏi – sống có giá trị',
              'Học tập là một hành trình đổi mới bản thân, chứ không chỉ là tiếp nhận kiến thức',
              'Người thầy không chỉ dạy chữ, mà là người truyền cảm hứng, người dẫn đường và người thắp lửa',
              'Một nền giáo dục tử tế phải tạo ra giá trị thật cho người học và cho xã hội',
            ].map((point, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-ht-red text-white 
                              rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <p className="text-lg text-gray-700 pt-1">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-container bg-gray-50">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-3xl font-bold mb-4">Sứ Mệnh HT</h3>
            <p className="text-xl text-ht-red font-semibold mb-4">
              &quot;Đánh thức khát vọng và phát triển năng lực cho người Việt&quot;
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Truyền cảm hứng học tập</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Tạo năng lực thực chất</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Đồng hành với thế hệ trẻ Việt Nam</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Đóng góp cho xã hội những con người tiến bộ và tử tế</span>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-3xl font-bold mb-4">Tầm Nhìn HT</h3>
            <p className="text-xl text-ht-red font-semibold mb-4">
              &quot;Hệ sinh thái giáo dục có Tâm và Tầm hàng đầu khu vực&quot;
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Chuẩn mực cao về đạo đức và chất lượng (Tâm)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Chiến lược lớn, quy mô lớn, giá trị lớn (Tầm)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Dẫn đầu trong mô hình hệ sinh thái giáo dục</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ht-red">✓</span>
                <span>Tạo ảnh hưởng bền vững cho cộng đồng</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-container">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          4 Giá Trị Cốt Lõi
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CORE_VALUES.map((value, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border-2 border-gray-100 
                       hover:border-ht-red hover:shadow-xl transition-all"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
              <p className="text-lg text-ht-red font-semibold mb-3">
                {value.description}
              </p>
              <p className="text-gray-600">{value.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="section-container bg-gray-50">
        <h2 className="text-4xl font-heading font-bold text-center mb-12">
          Đội Ngũ Giảng Viên
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {INSTRUCTORS.map((instructor) => (
            <InstructorCard key={instructor.id} instructor={instructor} />
          ))}
        </div>
      </section>
    </div>
  );
}
