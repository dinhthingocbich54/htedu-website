'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { FiPlay } from 'react-icons/fi';
import Image from 'next/image';
import image from '../assets/Screenshot 2026-01-18 191447.png'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br 
                      from-red-50 via-orange-50 to-yellow-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fe090e\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-6 py-3 bg-white rounded-full shadow-lg mb-6"
            >
              <span className="text-ht-red font-semibold">
                🏆 #1 Trung tâm Tiếng Anh Thực Chiến
              </span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
              Tiếng Anh
              <span className="block text-ht-red">Thực Chiến</span>
              <span className="block text-gray-700">Cho Người Việt</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl lg:text-2xl text-gray-600 mb-8 leading-relaxed">
              Phương pháp <strong className="text-ht-red">4T</strong> độc quyền • 
              Cam kết đầu ra • Lộ trình cá nhân hóa 100%
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/contact">
                <Button variant="primary" size="lg">
                  Đăng ký test miễn phí
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg"
                className="flex items-center gap-2"
              >
                <FiPlay />
                Xem video giới thiệu
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              {[
                { number: '2,000+', label: 'Học viên' },
                { number: '98%', label: 'Đạt mục tiêu' },
                { number: '4.9★', label: 'Đánh giá' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                >
                  <div className="text-3xl font-bold text-ht-red">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Khối hình vuông chia đôi */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          > */}
            {/* Khung hình vuông chia đôi */}
            {/* <div className="relative aspect-square w-full max-w-[600px] mx-auto rounded-3xl overflow-hidden shadow-2xl flex">
              <div className="w-1/2 h-full bg-gradient-to-br from-ht-red to-red-600 flex items-center justify-center">
                 <div className="text-white text-6xl font-bold opacity-20 select-none">HT</div>
              </div>
              <div className="w-1/2 h-full bg-white flex items-center justify-center">
                 <div className="text-ht-red text-6xl font-bold opacity-10 select-none">EDU</div>
              </div>
              
              <div className="absolute inset-y-0 left-1/2 w-1 bg-gray-200/20 backdrop-blur-sm" /> 

              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 right-6 bg-white p-4 rounded-xl shadow-xl z-20 border border-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">IELTS 7.5</div>
                    <div className="text-xs text-gray-500">Minh Anh</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.7, ease: "easeInOut" }}
                className="absolute bottom-12 left-6 bg-white p-4 rounded-xl shadow-xl z-20 border border-gray-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">🎯</div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">TOEIC 850</div>
                    <div className="text-xs text-gray-500">Bảo Nam</div>
                  </div>
                </div>
              </motion.div>
            </div> */}

            <div>
              <Image
                src={image} alt="image"
              />
            </div>

            {/* Trang trí thêm các đốm sáng phía sau khối vuông */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-ht-red/10 blur-[100px] rounded-full" />
          {/* </motion.div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-2">Cuộn xuống</div>
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-300 rounded-full mt-2" />
          </div>
        </div>
      </motion.div> */}
    </section>
  );
}