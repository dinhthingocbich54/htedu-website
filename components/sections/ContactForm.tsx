'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { FiMail, FiUser, FiPhone, FiMessageSquare } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  // Validate form
  const validate = () => {
    const newErrors: Record<string, string> = {};

    // Tên: không được bỏ trống, ít nhất 2 ký tự
    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập họ tên';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Họ tên phải có ít nhất 2 ký tự';
    }

    // Email: không được bỏ trống, đúng định dạng
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    // Số điện thoại: không được bỏ trống, 10–11 số
    const phoneRegex = /^0[0-9]{9,10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Vui lòng nhập số điện thoại';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ (10–11 số, bắt đầu từ 0)';
    }

    // Khóa học quan tâm: không bắt buộc nhưng nếu có validate
    // Message: không bắt buộc

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus('loading');
  setStatusMessage('');

  if (!validate()) {
    setStatus('idle');
    return;
  }

  // EmailJS - gửi trực tiếp từ browser
  try {
    const response = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        course: formData.course || 'Chưa chọn',
        message: formData.message || 'Không có lời nhắn',
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );

    setStatus('success');
    setStatusMessage('Đăng ký thành công! Chúng tôi sẽ liên hệ bạn trong 24h.');
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
    setErrors({});
  } catch (error: any) {
    console.error('EmailJS error:', error);
    setStatus('error');
    setStatusMessage('Lỗi gửi email. Vui lòng thử lại hoặc liên hệ hotline.');
  }
};



  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Xóa lỗi khi user bắt đầu sửa
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Họ tên */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Họ và tên <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiUser className="text-gray-400" />
          </div>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.name
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-ht-red focus:border-ht-red'
            }`}
            placeholder="Nguyễn Văn A"
          />
        </div>
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiMail className="text-gray-400" />
          </div>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-ht-red focus:border-ht-red'
            }`}
            placeholder="example@gmail.com"
          />
        </div>
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>

      {/* Số điện thoại */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          Số điện thoại <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiPhone className="text-gray-400" />
          </div>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
              errors.phone
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-ht-red focus:border-ht-red'
            }`}
            placeholder="0912345678"
          />
        </div>
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
      </div>

      {/* Khóa học quan tâm */}
      <div>
        <label htmlFor="course" className="block text-sm font-medium text-gray-700 mb-2">
          Khóa học quan tâm
        </label>
        <select
          id="course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ht-red focus:border-ht-red"
        >
          <option value="">-- Chọn khóa học --</option>
          <option value="Kid's Box">Kid's Box</option>
          <option value="IELTS">IELTS</option>
          <option value="TOEIC">TOEIC</option>
          <option value="Giao tiếp">Giao tiếp</option>
          <option value="Khác">Khác</option>
        </select>
      </div>

      {/* Lời nhắn */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Lời nhắn
        </label>
        <div className="relative">
          <div className="absolute top-3 left-3 pointer-events-none">
            <FiMessageSquare className="text-gray-400" />
          </div>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ht-red focus:border-ht-red"
            placeholder="Tôi muốn biết thêm về..."
          />
        </div>
      </div>

      {/* Thông báo */}
      {statusMessage && (
        <div
          className={`p-4 rounded-lg ${
            status === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {statusMessage}
        </div>
      )}

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Đang gửi...' : 'Đăng ký tư vấn ngay'}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        Bằng cách đăng ký, bạn đồng ý với{' '}
        <a href="/privacy" className="text-ht-red hover:underline">
          Chính sách bảo mật
        </a>{' '}
        của chúng tôi.
      </p>
    </form>
  );
}
