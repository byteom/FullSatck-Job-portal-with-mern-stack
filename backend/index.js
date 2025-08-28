import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./utils/db.js";
import userRouter from "./router/user.route.js";
import companyRouter from "./router/company.route.js";

dotenv.config();

const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
};

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware setup - order is important!
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(express.text({ type: "text/*", limit: "10mb" }));

// Fallback: if a client incorrectly sends text/plain with JSON content,
// try to parse string bodies into objects so controllers receive fields.
app.use((req, res, next) => {
  if (typeof req.body === "string") {
    try {
      req.body = JSON.parse(req.body);
    } catch (_) {
      // leave as-is if not valid JSON
    }
  }
  next();
});

app.use(cookieParser());
app.use(cors(corsOptions));

// Connect to database
connectDB();

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

// Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/company", companyRouter);



// Global error handler
app.use((err, req, res, next) => {
  console.error("Global error handler:", err);
  res.status(500).json({
    message: "Internal server error",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Something went wrong",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(
    `🔗 Frontend URL: ${process.env.FRONTEND_URL || "http://localhost:3000"}`
  );
  
});
