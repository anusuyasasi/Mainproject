require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Models & Routes
const userRoutes = require("./routes/userRoute");
const product = require('./routes/productRoute');
const order = require('./routes/orderRoute');
const payment = require('./routes/paymentRoute');

// Initialize app
const app = express();

// Middlewares
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose.set("strictQuery", true);
const connectDatabase = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

connectDatabase();

// Mount routes
app.use("/api/v1/user", userRoutes);
app.use('/api/v1/products', product);
app.use('/api/v1/orders', order);
app.use('/api/v1/payments', payment);

// Test route
app.get("/", (req, res) => {
  res.json({ success: true, message: "Backend is running 🚀" });
});

// Global error handler
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";
  res.status(err.statusCode).json({ success: false, message: err.message });
});

// Start server
const PORT = process.env.PORT || 5008;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));