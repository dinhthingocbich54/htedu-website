'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

export default function Stats() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  const stats = [
    { end: 2000, suffix: '+', label: 'Học viên đã đào tạo', icon: '👥' },
    { end: 98, suffix: '%', label: 'Đạt mục tiêu cam kết', icon: '🎯' },
    { end: 8, suffix: '+', label: 'Năm kinh nghiệm', icon: '⏳' },
    { end: 4.9, suffix: '★', label: 'Đánh giá trung bình', icon: '⭐', decimals: 1 },
  ];

  return (
    <section ref={ref} className="section-container bg-ht-red text-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-4">
          HT EDU Trong Số Liệu
        </h2>
        <p className="text-xl opacity-90">
          Những con số nói lên cam kết của chúng tôi
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-6xl mb-4">{stat.icon}</div>
            <div className="text-5xl font-bold mb-2">
              <AnimatedNumber
                end={stat.end}
                suffix={stat.suffix}
                decimals={stat.decimals}
                inView={inView}
              />
            </div>
            <div className="text-lg opacity-90">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function AnimatedNumber({ 
  end, 
  suffix = '', 
  decimals = 0,
  inView 
}: { 
  end: number; 
  suffix?: string; 
  decimals?: number;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    const duration = 2000; // 2 seconds

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(progress * end);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, inView]);

  return <>{count.toFixed(decimals)}{suffix}</>;
}
