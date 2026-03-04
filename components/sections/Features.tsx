'use client';

import { motion } from 'framer-motion';
import { GUARANTEES } from '@/lib/constants';

export default function Features() {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
          Tại Sao Chọn <span className="text-ht-red">HT Education</span>?
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          6 cam kết vàng tạo nên sự khác biệt
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {GUARANTEES.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-2xl border-2 border-gray-100 
                     hover:border-ht-red hover:shadow-xl transition-all duration-300
                     group cursor-pointer"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-ht-red transition-colors">
              {item.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
