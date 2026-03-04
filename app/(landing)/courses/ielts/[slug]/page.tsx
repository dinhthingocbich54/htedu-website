import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { COURSES } from '@/lib/data';
import { formatDate, calculateDaysUntil } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

type PageProps = {
  params: { slug: string };
};

function getCourse(slug: string) {
  return COURSES.find((c) => c.category === 'ielts' && c.slug === slug);
}

export async function generateStaticParams() {
  // Pre-render toàn bộ khóa IELTS theo slug ở build time [web:122]
  return COURSES.filter((c) => c.category === 'ielts').map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const course = getCourse(params.slug);

  if (!course) {
    return { title: 'Khóa học không tồn tại - HT Education' };
  }

  return {
    title: `${course.title} | HT Education`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: ['/images/og-image.jpg'],
    },
  };
}

export default function IeltsCourseDetailPage({ params }: PageProps) {
  const course = getCourse(params.slug);

  if (!course) notFound();

  const daysUntil = calculateDaysUntil(course.nextClass);

  return (
    <div className="pt-24">
      {/* Breadcrumb */}
      <section className="section-container pt-10 pb-6">
        <div className="text-sm text-gray-500">
          <Link href="/" className="hover:text-ht-red">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link href="/courses" className="hover:text-ht-red">Khóa học</Link>
          <span className="mx-2">/</span>
          <Link href="/courses/ielts" className="hover:text-ht-red">IELTS</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">{course.title}</span>
        </div>
      </section>

      {/* Hero */}
      <section className="section-container pt-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="default">IELTS</Badge>
              <Badge variant="success">Mục tiêu: {course.targetScore}</Badge>
              {course.badge ? <Badge variant="warning">{course.badge}</Badge> : null}
            </div>

            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
              {course.title}
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {course.description}
            </p>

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

              <Link href="/courses/ielts" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  Xem các khóa IELTS khác
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Poster / Image */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-ht-red to-orange-500">
              {/* Nếu bạn có ảnh riêng cho từng khóa, thay src thành course.image */}
              <Image
                src="/images/og-image.jpg"
                alt={course.title}
                fill
                className="object-cover opacity-90"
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

      {/* Objectives */}
      <section className="section-container">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
            <h2 className="text-2xl font-bold mb-4">Bạn sẽ đạt được</h2>
            <ul className="space-y-3">
              {course.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-1 text-ht-red font-bold">✓</span>
                  <span className="text-gray-700">{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100">
            <h3 className="text-xl font-bold mb-3">Gợi ý lộ trình</h3>
            <p className="text-gray-700 mb-6">
              Nếu bạn chưa chắc level hiện tại, hãy làm bài test đầu vào để nhận lộ trình cá nhân hóa.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg" className="w-full">
                Test & tư vấn miễn phí
              </Button>
            </Link>

            <div className="mt-6 text-sm text-gray-600">
              * Cam kết đầu ra: không đạt mục tiêu, học lại miễn phí theo chính sách trung tâm.
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container">
        <div className="rounded-2xl bg-ht-red text-white p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-heading font-bold mb-2">Sẵn sàng bắt đầu?</h2>
            <p className="opacity-90">
              Đăng ký tư vấn để được xếp lớp phù hợp và giữ chỗ cho lịch khai giảng gần nhất.
            </p>
          </div>
          <Link href="/contact" className="w-full lg:w-auto">
            <Button
              variant="secondary"
              size="lg"
              className="w-full bg-white text-ht-red hover:bg-gray-100 border-0"
            >
              Đăng ký ngay
            </Button>
          </Link>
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
