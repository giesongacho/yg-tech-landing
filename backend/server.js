import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Create email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'YG-Tech API Server is running',
    timestamp: new Date().toISOString()
  });
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;

    // Validate required fields
    if (!name || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, phone, and message',
      });
    }

    // Email to business owner
    const ownerMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.BUSINESS_EMAIL || process.env.EMAIL_USER,
      subject: `🔔 New Contact Form - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">🖥️ YG-Tech - New Contact Form</h2>
          </div>

          <div style="background: #f3f4f6; padding: 20px; border-radius: 0 0 8px 8px;">
            <h3 style="color: #2563eb; margin-top: 0;">Customer Details:</h3>

            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: white;">
                <td style="padding: 10px; border: 1px solid #e5e7eb;"><strong>Name:</strong></td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${name}</td>
              </tr>
              <tr style="background: #f9fafb;">
                <td style="padding: 10px; border: 1px solid #e5e7eb;"><strong>Phone:</strong></td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${phone}</td>
              </tr>
              <tr style="background: white;">
                <td style="padding: 10px; border: 1px solid #e5e7eb;"><strong>Email:</strong></td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${email || 'Not provided'}</td>
              </tr>
              <tr style="background: #f9fafb;">
                <td style="padding: 10px; border: 1px solid #e5e7eb;"><strong>Service:</strong></td>
                <td style="padding: 10px; border: 1px solid #e5e7eb;">${service || 'Not specified'}</td>
              </tr>
            </table>

            <h3 style="color: #1f2937; margin-top: 20px;">Message:</h3>
            <div style="background: white; padding: 15px; border-left: 4px solid #f97316; border-radius: 4px;">
              ${message}
            </div>

            <div style="margin-top: 20px; padding: 15px; background: #eff6ff; border-radius: 4px; border-left: 4px solid #2563eb;">
              <p style="margin: 0; color: #1e40af;">
                <strong>📞 Quick Actions:</strong><br>
                Call: <a href="tel:${phone}">${phone}</a><br>
                ${email ? `Email: <a href="mailto:${email}">${email}</a>` : ''}
              </p>
            </div>
          </div>

          <div style="margin-top: 20px; padding: 15px; background: #f9fafb; border-radius: 4px; text-align: center; color: #6b7280; font-size: 12px;">
            <p style="margin: 0;">Submitted: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' })}</p>
            <p style="margin: 5px 0 0 0;">From: YG-Tech Website Contact Form</p>
          </div>
        </div>
      `,
    };

    // Auto-reply email to customer
    const customerMailOptions = email ? {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting YG-Tech! 🖥️',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">🖥️ YG-Tech</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Computers, Piso WiFi & IT Products</p>
          </div>

          <div style="padding: 30px; background: white;">
            <h2 style="color: #2563eb; margin-top: 0;">Hi ${name}! 👋</h2>

            <p style="color: #4b5563; line-height: 1.6;">
              Thank you for reaching out to us! We've received your message and our team will review your inquiry shortly.
            </p>

            <p style="color: #4b5563; line-height: 1.6;">
              We typically respond within <strong>24 hours</strong> during business hours (Mon-Sat, 9AM-7PM).
            </p>

            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #1f2937; margin-top: 0;">Your Message:</h3>
              <p style="color: #6b7280; margin: 0; font-style: italic;">
                "${message}"
              </p>
            </div>

            <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <p style="margin: 0; color: #1e40af;">
                <strong>Need immediate assistance?</strong><br>
                📞 Call us: <a href="tel:09075388018" style="color: #2563eb;">09075388018</a><br>
                💬 Facebook: <a href="https://www.facebook.com/profile.php?id=61578299602971" style="color: #2563eb;">Message Us</a><br>
                📍 Visit us: Lapu-lapu City, Cebu
              </p>
            </div>

            <p style="color: #6b7280;">
              Best regards,<br>
              <strong style="color: #2563eb;">YG-Tech Team</strong><br>
              <span style="font-size: 14px;">Your trusted partner for tech solutions</span>
            </p>
          </div>

          <div style="background: #1f2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px;">
            <p style="margin: 0; font-size: 14px;">
              © ${new Date().getFullYear()} YG-Tech. All rights reserved.
            </p>
            <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.8;">
              📍 Lapu-lapu City, Cebu | 📞 09075388018
            </p>
          </div>
        </div>
      `,
    } : null;

    // Send email to business owner
    await transporter.sendMail(ownerMailOptions);
    console.log('✅ Email sent to business owner');

    // Send auto-reply to customer (only if email is provided)
    if (customerMailOptions) {
      await transporter.sendMail(customerMailOptions);
      console.log('✅ Auto-reply sent to customer');
    }

    res.json({
      success: true,
      message: 'Message sent successfully! We will contact you soon.',
    });
  } catch (error) {
    console.error('❌ Email error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again or contact us directly at 09075388018.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 YG-Tech API Server`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`📧 Email: ${process.env.EMAIL_SERVICE || 'gmail'}`);
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  console.log(`⏰ Started: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila' })}\n`);
});
