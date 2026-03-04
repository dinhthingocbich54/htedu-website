import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/data';
import ContactForm from '@/components/sections/ContactForm';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export const metadata: Metadata = {
  title: 'Liên Hệ - HT Education',
  description: 'Liên hệ với HT Education để được tư vấn lộ trình học phù hợp',
};

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="section-container text-center">
        <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
          Liên Hệ <span className="text-ht-red">Với Chúng Tôi</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Để lại thông tin, chúng tôi sẽ liên hệ tư vấn trong vòng 30 phút
        </p>
      </section>

      <section className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6">Thông Tin Liên Hệ</h2>
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ht-red/10 rounded-full 
                                flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-ht-red" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Địa chỉ</h3>
                    <p className="text-gray-600">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ht-red/10 rounded-full 
                                flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-ht-red" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Hotline</h3>
                    {SITE_CONFIG.phone.map((phone, idx) => (
                      <a
                        key={idx}
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="block text-ht-red font-semibold hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ht-red/10 rounded-full 
                                flex items-center justify-center flex-shrink-0">
                    <FiMail className="text-ht-red" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-ht-red hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ht-red/10 rounded-full 
                                flex items-center justify-center flex-shrink-0">
                    <FiClock className="text-ht-red" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Giờ làm việc</h3>
                    <p className="text-gray-600">
                      Thứ 2 - Thứ 7: 8:00 - 20:00<br />
                      Chủ nhật: 8:00 - 17:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden h-64 lg:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.5!2d105.8!3d21.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAwJzAwLjAiTiAxMDXCsDQ4JzAwLjAiRQ!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold mb-6">Đăng Ký Tư Vấn</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
