const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const userSchema = new mongoose.Schema({
  name: { type: String, default: "User" },

  email: { type: String, unique: true, sparse: true },
  mobile: { type: String, unique: true, sparse: true },

  gender: { type: String, enum: ["male", "female"], default: "male" },

  avatar: {
    type: String,
    default: "https://i.imgur.com/6VBx3io.png"
  },

  password: { type: String, select: false },

  otp: String,
  otpExpires: Date,

  role: { type: String, default: "user" },

  createdAt: { type: Date, default: Date.now }
});

// ========================
// Password hash before save
// ========================
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ========================
// Compare password
// ========================
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ========================
// Generate JWT Token
// ========================
userSchema.methods.getJWTToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// ========================
// Generate OTP hash (optional helper)
// ========================
userSchema.methods.generateOtpHash = function (otp) {
  this.otp = crypto.createHash("sha256").update(otp).digest("hex");
  this.otpExpires = Date.now() + 5 * 60 * 1000; // 5 mins
};

module.exports = mongoose.model("User", userSchema);