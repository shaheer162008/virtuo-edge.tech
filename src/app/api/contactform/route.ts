import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Configure your SMTP transport (use environment variables in production)
  const transporter = nodemailer.createTransport({
    service: "gmail", // or your email provider
    auth: {
      user: process.env.EMAIL_USER, // set in .env.local
      pass: process.env.EMAIL_PASS, // set in .env.local
    },
  });

  try {
    // Send email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "admin@virtuoedge.tech",
      subject: `Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #135ACD;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Message:</strong></p>
          <p style="background-color: #f5f5f5; padding: 10px; border-left: 4px solid #135ACD;">${message.replace(/\n/g, '<br>')}</p>
        </div>
      `,
    });
    
    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "We received your message - Virtuo Edge",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #135ACD;">Thank you for reaching out!</h2>
          <p>Hi ${name},</p>
          <p>Your message has been sent successfully. We will reply you shortly.</p>
          <p><strong>Message received:</strong></p>
          <p style="background-color: #f5f5f5; padding: 10px; border-left: 4px solid #135ACD;">${message.replace(/\n/g, '<br>')}</p>
          <p style="margin-top: 20px;">Best regards,<br/><strong>Virtuo Edge Team</strong></p>
        </div>
      `,
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}