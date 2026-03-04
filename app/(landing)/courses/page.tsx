'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { COURSES, COURSE_CATEGORIES } from '@/lib/data';
import CourseCard from '@/components/sections/CourseCard';
import Button from '@/components/ui/Button';

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCourses = activeCategory === 'all'
    ? COURSES
    : COURSES.filter(course => course.category === activeCategory);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-container text-center">
        <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
          Khám Phá <span className="text-ht-red">Khóa Học</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
          Chọn lộ trình phù hợp với mục tiêu của bạn. 100% cam kết đầu ra, 
          cá nhân hóa lộ trình học.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={activeCategory === 'all' ? 'primary' : 'outline'}
            onClick={() => setActiveCategory('all')}
          >
            Tất cả
          </Button>
          {COURSE_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'primary' : 'outline'}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.icon} {category.label}
            </Button>
          ))}
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Không tìm thấy khóa học phù hợp
            </p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="section-container bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Chưa chắc khóa học nào phù hợp?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Làm bài test 15 phút để nhận tư vấn lộ trình cá nhân hóa từ chuyên gia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Test trình độ miễn phí
            </Button>
            <Button variant="secondary" size="lg">
              Tư vấn 1-1 với chuyên gia
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
