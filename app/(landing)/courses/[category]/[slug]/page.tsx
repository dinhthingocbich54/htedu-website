import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { COURSES } from '@/lib/data';
import { calculateDaysUntil, formatDate } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

type PageProps = {
  params: { category: 'ielts' | 'toeic' | 'kids-box'; slug: string };
};

function getCourse(category: string, slug: string) {
  return COURSES.find((c) => c.category === category && c.slug === slug);
}

export async function generateStaticParams() {
  // build sẵn các trang slug theo dữ liệu COURSES [web:122]
  return COURSES.map((c) => ({ category: c.category, slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const course = getCourse(params.category, params.slug);
  if (!course) return { title: 'Khóa học không tồn tại - HT Education' };

  return {
    title: `${course.title} | HT Education`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.coverImage || course.image || '/images/og-image.jpg'],

    },
  };
}

export default function CourseDetailPage({ params }: PageProps) {
  const course = getCourse(params.category, params.slug);
  if (!course) notFound();

  const daysUntil = calculateDaysUntil(course.nextClass);

  return (
    <div className="pt-24">
      <section className="section-container pt-10 pb-6">
        <div className="text-sm text-gray-500">
          <Link href="/" className="hover:text-ht-red">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link href="/courses" className="hover:text-ht-red">Khóa học</Link>
          <span className="mx-2">/</span>
          <Link href={`/courses/${course.category}`} className="hover:text-ht-red">
            {course.category === 'ielts' ? 'IELTS' : course.category === 'toeic' ? 'TOEIC' : "Kid's Box"}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">{course.title}</span>
        </div>
      </section>

      <section className="section-container pt-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="default">{course.category.toUpperCase()}</Badge>
              <Badge variant="success">{course.targetScore}</Badge>
              {course.badge ? <Badge variant="warning">{course.badge}</Badge> : null}
            </div>

            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
              {course.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6">{course.description}</p>

            {course.audience ? (
              <div className="mb-8 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1">Đối tượng</div>
                <div className="font-medium text-gray-800">{course.audience}</div>
              </div>
            ) : null}

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <InfoBox label="Trình độ" value={course.level} />
              <InfoBox label="Thời lượng" value={course.duration} />
              <InfoBox label="Lịch học" value={course.schedule} />
              <InfoBox
                label="Khai giảng"
                value={`${formatDate(course.nextClass)}${Number.isFinite(daysUntil) ? ` (còn ${daysUntil} ngày)` : ''}`}
              />
              <InfoBox label="Số chỗ còn" value={`${course.spotsLeft}`} />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full">
                  Đăng ký tư vấn
                </Button>
              </Link>

              <Link href={`/courses/${course.category}`} className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  Xem khóa cùng danh mục
                </Button>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-ht-red to-orange-500">
              <Image
  src={course.coverImage || '/images/og-image.jpg'}
  alt={course.title}
  fill
  className="object-cover"
  priority
/>


            </div>

            <div className="p-6">
              <div className="font-semibold mb-3">Giảng viên</div>
              <div className="space-y-3">
                {course.instructor.map((ins) => (
                  <Link
                    key={ins.id}
                    href={`/instructors/${ins.slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                      <Image src={ins.avatar} alt={ins.name} fill className="object-cover" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{ins.name}</div>
                      <div className="text-sm text-gray-600">{ins.title}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <h2 className="text-2xl font-bold mb-4">Nội dung / Mục tiêu đạt được</h2>
          <ul className="space-y-3">
            {course.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-1 text-ht-red font-bold">✓</span>
                <span className="text-gray-700">{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="font-semibold text-gray-900">{value}</div>
    </div>
  );
}
