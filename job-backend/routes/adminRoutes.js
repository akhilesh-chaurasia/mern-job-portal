const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const User = require("../models/User");
const admin = require("../controllers/adminController");
const Job = require("../models/Job");
const adminMiddleware = require("../middleware/adminMiddleware");


// ✅ Admin Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(400).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id },
    //   process.env.JWT_SECRET || "secretkey",
    process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      message: "Login successful",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 1️⃣ Get all pending jobs
router.get("/pending-jobs", adminMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({ approvalStatus: "Pending" })
      .populate("company", "companyName email location") // ✅ Populate company
      .sort({ posted: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2️⃣ Approve a job
router.post("/approve/:id", adminMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    job.approvalStatus = "Approved";
    await job.save();
    res.json({ message: "Job approved", job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3️⃣ Reject a job
router.post("/reject/:id", adminMiddleware, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    job.approvalStatus = "Rejected";
    await job.save();
    res.json({ message: "Job rejected", job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/test", (req, res) => {
  res.send("Admin route working");
});

router.get("/students", admin.getStudents);
router.get("/students/:id", admin.getStudentById);
router.post("/students/approve/:id", admin.approveStudent);
router.post("/students/reject/:id", admin.rejectStudent);
router.delete("/students/:id", admin.deleteStudent);

module.exports = router;