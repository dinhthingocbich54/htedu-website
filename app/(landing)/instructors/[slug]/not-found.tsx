import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">👨‍🏫</div>
        <h1 className="text-4xl font-heading font-bold mb-4">
          Giảng Viên Không Tồn Tại
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Không tìm thấy thông tin giảng viên bạn đang tìm kiếm
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/instructors">
            <Button variant="primary" size="lg">
              Xem danh sách giảng viên
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg">
              Về trang chủ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
