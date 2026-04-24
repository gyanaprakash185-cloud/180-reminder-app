require("dotenv").config();
const express = require("express");
const cron = require("node-cron");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;

// Start date of challenge
const startDate = new Date("2026-04-24");

// Serve static files from public folder
app.use(express.static("public"));

/* -----------------------------------
   API: Get current challenge day
----------------------------------- */
app.get("/api/day", (req, res) => {
  const today = new Date();

  const diffDays =
    Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;

  let day = diffDays;
  if (day < 1) day = 1;
  if (day > 180) day = 180;

  const left = 180 - day;
  const progress = Math.floor((day / 180) * 100);

  res.json({
    names: {
      husband: "Gyanaprakash Joshi",
      wife: "Bhavna Tripathy"
    },
    day,
    left,
    progress
  });
});

/* -----------------------------------
   Gmail Setup
----------------------------------- */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS
  }
});

/* -----------------------------------
   Daily Reminder (8:00 AM)
----------------------------------- */
cron.schedule("0 8 * * *", async () => {
  try {
    const today = new Date();

    const diffDays =
      Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;

    let day = diffDays;
    if (day < 1) day = 1;
    if (day > 180) day = 180;

    const left = 180 - day;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.TOEMAIL,
      subject: `❤️ Day ${day}/180 Couple Challenge Reminder`,
      text: `
Good Morning Gyanaprakash Joshi & Bhavna Tripathy ❤️

Today is Day ${day} of your 180 Day Challenge.

${left} days remaining.

Take one small action today toward:
• Passive income
• Better future
• Growth together

Stay consistent.
Stay united.
Win together.
      `
    });

    console.log("Reminder email sent successfully.");
  } catch (error) {
    console.log("Email error:", error);
  }
});

/* -----------------------------------
   Home Test Route
----------------------------------- */
app.get("/health", (req, res) => {
  res.send("Server is running successfully.");
});

/* -----------------------------------
   Start Server
----------------------------------- */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});