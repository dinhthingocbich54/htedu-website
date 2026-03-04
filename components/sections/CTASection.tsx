import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function CTASection() {
  return (
    <section className="section-container bg-gradient-to-br from-ht-red to-orange-500 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
          Sẵn Sàng Bắt Đầu Hành Trình Chinh Phục Tiếng Anh?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Test miễn phí 30 phút để nhận lộ trình cá nhân hóa từ chuyên gia
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-ht-red hover:bg-gray-100 border-0"
            >
              Đăng ký test miễn phí
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-ht-red"
          >
            Tư vấn 1-1 với chuyên gia
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
          {[
            { icon: '🎯', text: 'Cam kết đầu ra' },
            { icon: '📋', text: 'Lộ trình cá nhân' },
            { icon: '🏆', text: 'Học lại miễn phí' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-3">
              <span className="text-3xl">{item.icon}</span>
              <span className="font-semibold">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
