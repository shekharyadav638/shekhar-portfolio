// @ts-nocheck
import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT ?? 465);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!user || !pass) {
      return res.status(500).json({
        error:
          "SMTP not configured. Set SMTP_USER and SMTP_PASS (Gmail App Password) in environment.",
      });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const info = await transporter.sendMail({
      from: `Portfolio Contact <${process.env.SMTP_FROM || user}>`,
      to: "shekharyadav638@gmail.com",
      replyTo: email,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<div style="font-family:Inter,Segoe UI,Arial,sans-serif;line-height:1.6;color:#111">
        <h2>New portfolio contact</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p style="white-space:pre-wrap">${message}</p>
      </div>`,
    });

    return res.json({ ok: true, id: info.messageId });
  } catch (error) {
    req.log?.error({ err: error }, "/api/contact error");
    return res.status(500).json({ error: "Failed to send message" });
  }
});

export default router;
