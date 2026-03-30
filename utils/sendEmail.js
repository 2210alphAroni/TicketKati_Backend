const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
};

const bookingConfirmationEmail = (user, booking, bus) => ({
  to: user.email,
  subject: `🎫 TicketKati — Booking Confirmed! (${booking.bookingId})`,
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0d0d0d; color: #f0ede8; padding: 32px; border-radius: 16px;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="color: #E8242A; font-size: 32px; margin: 0;">🎫 TicketKati</h1>
        <p style="color: #888; margin: 4px 0;">Bangladesh Bus Ticket System</p>
      </div>
      <div style="background: #1e1e1e; border-radius: 12px; padding: 24px; margin-bottom: 20px;">
        <h2 style="color: #22B55F; margin-top: 0;">✅ Booking Confirmed!</h2>
        <p>Hello <strong>${user.name}</strong>, your ticket is booked successfully.</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
          <tr><td style="padding: 8px 0; color: #888; width: 40%;">Booking ID</td><td style="font-family: monospace; color: #f0ede8;">${booking.bookingId}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Bus</td><td>${bus.name}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Route</td><td>${booking.fromName} → ${booking.toName}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Date</td><td>${booking.journeyDate}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Time</td><td>${booking.journeyTime}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Seats</td><td>${booking.seats.join(', ')}</td></tr>
          <tr><td style="padding: 8px 0; color: #888;">Total Paid</td><td style="color: #22B55F; font-weight: bold;">৳${booking.totalAmount.toLocaleString()}</td></tr>
        </table>
      </div>
      <div style="background: #1a1a1a; border-radius: 8px; padding: 16px; font-size: 13px; color: #888;">
        <p style="margin: 0 0 8px; color: #E8242A; font-weight: bold;">⚠️ Important</p>
        <p style="margin: 4px 0;">• Arrive at terminal 30 minutes before departure</p>
        <p style="margin: 4px 0;">• Carry valid National ID for verification</p>
        <p style="margin: 4px 0;">• Contact: support@ticketkati.com | Hotline: 16XXX</p>
      </div>
      <p style="text-align: center; color: #555; font-size: 12px; margin-top: 24px;">© 2024 TicketKati — Made with ❤️ in Bangladesh 🇧🇩</p>
    </div>
  `,
});

module.exports = { sendEmail, bookingConfirmationEmail };
