import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🎓</div>
        <h1 className="text-3xl font-heading font-bold mb-3">Không tìm thấy khóa học</h1>
        <p className="text-gray-600 mb-8">
          Khóa học IELTS bạn truy cập không tồn tại hoặc đã được đổi đường dẫn.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/courses/ielts">
            <Button variant="primary">Xem khóa IELTS</Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline">Tất cả khóa học</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
