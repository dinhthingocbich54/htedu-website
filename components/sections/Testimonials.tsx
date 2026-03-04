'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/data';
import { FiStar, FiChevronLeft, FiChevronRight, FiPlay } from 'react-icons/fi';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section className="section-container bg-gradient-to-br from-red-50 to-orange-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
          Học Viên Nói Gì Về <span className="text-ht-red">HT EDU</span>?
        </h2>
        <p className="text-xl text-gray-600">
          Hơn 2,000+ câu chuyện thành công
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 lg:p-12 shadow-2xl"
          >
            {/* Rating */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(activeTestimonial.rating)].map((_, i) => (
                <FiStar key={i} className="text-yellow-400 fill-current" size={24} />
              ))}
            </div>

            {/* Review Text */}
            <blockquote className="text-xl text-gray-700 text-center mb-8 leading-relaxed italic">
              &quot;{activeTestimonial.review}&quot;
            </blockquote>

            {/* Result Badge */}
            <div className="flex justify-center mb-8">
              <div className="inline-block px-6 py-3 bg-green-100 text-green-800 
                            rounded-full font-semibold">
                ✨ {activeTestimonial.result}
              </div>
            </div>

            {/* Author Info */}
            <div className="flex flex-col items-center">
              {activeTestimonial.avatar && (
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 
                              ring-4 ring-ht-red/20">
                  <Image
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="text-center">
                <div className="font-bold text-lg">{activeTestimonial.name}</div>
                <div className="text-gray-600 text-sm">{activeTestimonial.course}</div>
              </div>

              {activeTestimonial.videoUrl && (
                <button className="mt-6 flex items-center gap-2 text-ht-red 
                                 font-semibold hover:gap-3 transition-all">
                  <FiPlay /> Xem video đầy đủ
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full bg-white shadow-lg 
                     flex items-center justify-center hover:bg-ht-red 
                     hover:text-white transition-colors"
          >
            <FiChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-8 bg-ht-red' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full bg-white shadow-lg 
                     flex items-center justify-center hover:bg-ht-red 
                     hover:text-white transition-colors"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
