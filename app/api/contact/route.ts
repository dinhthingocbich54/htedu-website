import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, course, message } = body;

    // Log thông tin vào console (xem trong terminal)
    console.log('📧 FORM SUBMISSION:', {
      name,
      email,
      phone,
      course: course || 'Chưa chọn',
      message: message || 'Không có lời nhắn'
    });

    // TODO: Thay bằng service email thật (EmailJS, Resend, etc.)
    return NextResponse.json({ 
      success: true, 
      message: 'Form đã được gửi thành công! Kiểm tra console/terminal.' 
    });
  } catch (error) {
    console.error('❌ Form error:', error);
    return NextResponse.json({ error: 'Lỗi server' }, { status: 500 });
  }
}
