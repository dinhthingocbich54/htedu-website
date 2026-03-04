import { Metadata } from 'next';
import { INSTRUCTORS } from '@/lib/data';
import InstructorCard from '@/components/sections/InstructorCard';

export const metadata: Metadata = {
  title: 'Đội Ngũ Giảng Viên - HT Education',
  description: 'Đội ngũ giảng viên giàu kinh nghiệm với chứng chỉ quốc tế',
};

export default function InstructorsPage() {
  return (
    <div className="pt-24">
      <section className="section-container text-center">
        <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
          Đội Ngũ <span className="text-ht-red">Giảng Viên</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
          Giảng viên giàu kinh nghiệm với chứng chỉ quốc tế, 
          tận tâm đồng hành cùng học viên
        </p>
      </section>

      <section className="section-container">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {INSTRUCTORS.map((instructor) => (
            <InstructorCard
              key={instructor.id}
              instructor={instructor}
              detailed
            />
          ))}
        </div>
      </section>
    </div>
  );
}
