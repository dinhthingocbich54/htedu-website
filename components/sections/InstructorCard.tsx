import Link from 'next/link';
import Image from 'next/image';
import { Instructor } from '@/types';
import { FiArrowRight } from 'react-icons/fi';

interface InstructorCardProps {
  instructor: Instructor;
  detailed?: boolean;
}

export default function InstructorCard({ instructor, detailed = false }: InstructorCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg 
                  hover:shadow-2xl transition-all duration-300 group">
      <div className="p-8">
        {/* Avatar & Basic Info */}
        <div className="flex items-start gap-6 mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 
                        ring-4 ring-ht-red/20">
            {instructor.avatar && (
              <Image
                src={instructor.avatar}
                alt={instructor.name}
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-1 group-hover:text-ht-red transition-colors">
              {instructor.name}
            </h3>
            <p className="text-ht-red font-semibold mb-3">{instructor.title}</p>
            <p className="text-sm text-gray-600">{instructor.experience}</p>
          </div>
        </div>

        {/* Credentials */}
        <div className="space-y-2 mb-6">
          {instructor.credentials.map((cred, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-ht-red">✓</span>
              <span className="text-sm font-medium">{cred}</span>
            </div>
          ))}
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-6">
          {instructor.specialties.map((specialty, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {specialty}
            </span>
          ))}
        </div>

        {/* Achievements (if detailed) */}
        {detailed && (
          <div className="border-t border-gray-100 pt-6 mb-6">
            <h4 className="font-semibold mb-3">Thành tựu nổi bật:</h4>
            <ul className="space-y-2">
              {instructor.achievements.map((achievement, idx) => (
                <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-ht-red">•</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quote */}
        {instructor.quote && (
          <blockquote className="border-l-4 border-ht-red pl-4 italic text-gray-600 mb-6">
            &quot;{instructor.quote}&quot;
          </blockquote>
        )}

        {/* CTA */}
        <Link
          href={`/instructors/${instructor.slug}`}
          className="flex items-center justify-center gap-2 w-full py-3 
                   bg-ht-red/10 text-ht-red rounded-lg font-semibold 
                   hover:bg-ht-red hover:text-white transition-colors group"
        >
          Xem profile đầy đủ
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
