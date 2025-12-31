const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/send-email", async (req, res) => {
  const { email, useCustom, subject, message } = req.body;  

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "aparnathidhavalgiri7@gmail.com",
      pass: "lbci omdy webm niyf",
    },
  });

  const mailSubject = useCustom ? subject : "Welcome to Our Platform";

  const mailBody = useCustom
    ? message
    : "Hello,\n\nThis is a predefined email template.\n\nThank you!";

  const info = await transporter.sendMail({
    from: '"Demo App" <aparnathidhavalgiri7@gmail.com>',
    to: email,
    subject: mailSubject,
    text: mailBody,
  });

  res.json({
    success: true,
    previewUrl: nodemailer.getTestMessageUrl(info),
  });
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
