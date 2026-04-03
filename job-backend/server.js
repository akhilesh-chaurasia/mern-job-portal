const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

// Import Config
const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/auth");             
const companyRoutes = require("./routes/companyRoutes");
const jobRoutes = require("./routes/jobRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const userRoutes = require("./routes/user");

// Student Routes
const studentRoutes = require("./routes/studentRoutes");
const studentJobRoutes = require("./routes/studentJobRoutes");
const studentAppRoutes = require("./routes/studentAppRoutes");
const companyApplicationRoutes = require("./routes/companyApplicationRoutes");

const adminApplicationRoutes = require("./routes/adminApplicationRoutes");
const adminReportsRoutes = require("./routes/adminReports");
const placementResultsRoutes = require("./routes/placementResultsRoutes");


const adminRoutes = require("./routes/adminRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const recruiterRoutes = require("./routes/recruiterRoutes");
const publicJobRoutes = require("./routes/publicJobRoutes");
const adminStudentRoutes = require("./routes/adminStudentRoutes");
const notificationRoutes = require("./routes/notification");

dotenv.config();
const app = express();

// Connect to Database
connectDB();

// ======================================================
// 🧩 MIDDLEWARE
// ======================================================
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));
app.use(bodyParser.json());
app.use(express.json());

// ✅ Serve ALL uploads
app.use("/uploads", express.static("uploads"));
app.use("/uploads/resumes", express.static("uploads/resumes"));

// ======================================================
// 🏢 COMPANY + GENERAL ROUTES
// ======================================================
app.use("/api/auth", authRoutes); 
app.use("/api/company", companyRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", companyApplicationRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/user", userRoutes);

// ======================================================
// 🎓 STUDENT ROUTES
// ======================================================
app.use("/api/student", studentRoutes);
app.use("/api/student/jobs", studentJobRoutes);
app.use("/api/student/applications", studentAppRoutes);

// ======================================================
// 👨‍💼 ADMIN ROUTES
// ======================================================
app.use("/api/admin/students", adminStudentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/recruiters", recruiterRoutes);
app.use("/api/jobs", publicJobRoutes);
app.use(notificationRoutes);
app.use("/api/admin/applications", adminApplicationRoutes);
app.use("/api/admin", adminReportsRoutes);
//  Only ONE placement-results route registration
app.use("/api/admin/placement-results", placementResultsRoutes);

// ======================================================
//  404 - Route not found (MUST BE LAST)
// ======================================================
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ======================================================
// SERVER START
// ======================================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));