import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, NAV_LINKS } from '@/lib/data';
import { SOCIAL_LINKS } from '@/lib/constants';
import { FiFacebook, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { SiZalo } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="section-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logo.jpg"
                alt="HT Education"
                width={50}
                height={50}
                className="w-12 h-12"
                priority
              />
              <div>
                <div className="font-heading text-xl font-bold text-white">
                  HT Education
                </div>
                <div className="text-sm text-gray-400">Tiếng Anh Thực Chiến</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Trung tâm đào tạo Tiếng Anh với phương pháp 4T độc quyền. 
              Cam kết đầu ra, cá nhân hóa 100% lộ trình học.
            </p>
            <div className="flex gap-4">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center 
                         justify-center hover:bg-ht-red transition-colors"
              >
                <FiFacebook size={20} />
              </a>
              <a
                href={SOCIAL_LINKS.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center 
                         justify-center hover:bg-ht-red transition-colors"
              >
                <SiZalo size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Liên Kết Nhanh</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-ht-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Khóa Học</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/courses/ielts" className="text-sm hover:text-ht-red transition-colors">
                  Luyện thi IELTS
                </Link>
              </li>
              <li>
                <Link href="/courses/toeic" className="text-sm hover:text-ht-red transition-colors">
                  Luyện thi TOEIC
                </Link>
              </li>
              <li>
                <Link href="/courses/kids-box" className="text-sm hover:text-ht-red transition-colors">
                  Tiếng Anh Thiếu Nhi
                </Link>
              </li>
              <li>
                <Link href="/method" className="text-sm hover:text-ht-red transition-colors">
                  Phương Pháp 4T
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Liên Hệ</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="flex-shrink-0 mt-1 text-ht-red" />
                <span className="text-sm">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-ht-red" />
                <div className="text-sm">
                  {SITE_CONFIG.phone.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="block hover:text-ht-red"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-ht-red" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm hover:text-ht-red"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 HT Education. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="hover:text-ht-red">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="hover:text-ht-red">
                Điều khoản sử dụng
              </Link>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">
            Công ty Cổ phần Tập đoàn Quốc tế HT Holdings
          </p>
        </div>
      </div>
    </footer>
  );
}
