const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const crypto = require("crypto");
const sendOtpMail = require("../utils/sendOtpMail");
const sendOtpSMS = require("../utils/sendOtpSMS");

// Send OTP
router.post("/send-otp", async (req, res) => {
  const { emailOrMobile } = req.body;
  if (!emailOrMobile) return res.status(400).json({ message: "Enter email or mobile" });

  let user = await User.findOne({ $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }] });

  if (!user) {
    user = await User.create(emailOrMobile.includes("@") ? { email: emailOrMobile } : { mobile: emailOrMobile });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = crypto.createHash("sha256").update(otp).digest("hex");
  user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 min
  await user.save();

  try {
    if (emailOrMobile.includes("@")) await sendOtpMail(emailOrMobile, otp);
    else await sendOtpSMS(emailOrMobile, otp);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
});

// Verify OTP
router.post("/verify-otp", async (req, res) => {
  const { emailOrMobile, otp } = req.body;
  if (!otp || !emailOrMobile) return res.status(400).json({ message: "OTP and email/mobile required" });

  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

  const user = await User.findOne({
    $or: [{ email: emailOrMobile }, { mobile: emailOrMobile }],
    otp: hashedOtp,
    otpExpires: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ message: "Invalid or expired OTP" });

  // Clear OTP
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save();

  // Send JWT token
  const token = user.getJWTToken();
  res.status(200).json({ message: "Login successful", token, user });
});

module.exports = router;