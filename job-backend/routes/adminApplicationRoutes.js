// routes/adminApplicationRoutes.js
const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Student = require("../models/User");
const Company = require("../models/Company");
const Job = require("../models/Job");

// ==================== ADMIN AUTH MIDDLEWARE ====================
const adminMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ success: false, error: "No token provided" });
  }
  try {
    const jwt = require("jsonwebtoken");
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "placementportal");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: "Invalid token" });
  }
};

// ==================== GET ALL APPLICATIONS (WITH FILTERS) ====================
router.get("/", adminMiddleware, async (req, res) => {
  try {
    const {
      company,
      job,
      student,
      status,
      search = "",
      page = 1,
      limit = 10,
      export: exportFlag,
    } = req.query;

    // Build filter
    const filter = {};

    // Filter by company
    if (company && company !== "all") {
      filter.company = company;
    }

    // Filter by job
    if (job && job !== "all") {
      filter.jobId = job;
    }

    // Filter by student
    if (student && student !== "all") {
      filter.student = student;
    }

    // Filter by status
    if (status && status !== "all") {
      filter.status = status;
    }

    // Search across name, email, job title, company name
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { job: { $regex: search, $options: "i" } },
        { university: { $regex: search, $options: "i" } },
      ];
    }

    // If export flag, return all without pagination
    if (exportFlag === "true") {
      const allApps = await Application.find(filter)
        .populate("student", "name email university")
        .populate("company", "companyName location")
        .populate("jobId", "title department location type")
        .sort({ appliedDate: -1 })
        .lean();

      return res.json({ success: true, data: allApps, export: true });
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Fetch applications
    const applications = await Application.find(filter)
      .populate("student", "name email university phone skills")
      .populate("company", "companyName location email")
      .populate("jobId", "title department location type")
      .sort({ appliedDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Format each application
    const formattedApps = applications.map((app) => ({
      _id: app._id,
      studentName: app.student?.name || app.name || "Unknown",
      studentEmail: app.student?.email || app.email || "N/A",
      studentUniversity: app.student?.university || app.university || "N/A",
      studentPhone: app.student?.phone || "N/A",
      studentSkills: app.student?.skills || "N/A",
      studentId: app.student?._id || null,
      companyName: app.company?.companyName || "N/A",
      companyLocation: app.company?.location || "N/A",
      companyId: app.company?._id || null,
      jobTitle: app.jobId?.title || app.job || "N/A",
      jobDepartment: app.jobId?.department || "N/A",
      jobLocation: app.jobId?.location || "N/A",
      jobType: app.jobId?.type || "N/A",
      jobId: app.jobId?._id || null,
      gpa: app.gpa || "N/A",
      resume: app.resume || null,
      appliedDate: app.appliedDate,
      status: app.status,
    }));

    // Total count for pagination
    const totalFiltered = await Application.countDocuments(filter);

    // ==================== STATS ====================
    const totalApplications = await Application.countDocuments();

    const statusBreakdown = await Application.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const statusMap = {};
    statusBreakdown.forEach((s) => {
      statusMap[s._id] = s.count;
    });

    // Unique companies with applications
    const uniqueCompanies = await Application.distinct("company");

    // Unique jobs with applications
    const uniqueJobs = await Application.distinct("jobId");

    // Unique students who applied
    const uniqueStudents = await Application.distinct("student");

    // Applications this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const thisWeekCount = await Application.countDocuments({
      appliedDate: { $gte: oneWeekAgo },
    });

    // Applications today
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayCount = await Application.countDocuments({
      appliedDate: { $gte: todayStart },
    });

    // ==================== FILTER OPTIONS ====================
    // Get all companies that have applications (for dropdown)
    const companyOptions = await Company.find({
      _id: { $in: uniqueCompanies },
    })
      .select("companyName _id")
      .lean();

    // Get all jobs that have applications (for dropdown)
    const jobOptions = await Job.find({
      _id: { $in: uniqueJobs.filter(Boolean) },
    })
      .select("title _id")
      .lean();

    // Get all students who have applications (for dropdown)
    const studentOptions = await Student.find({
      _id: { $in: uniqueStudents.filter(Boolean) },
    })
      .select("name email _id")
      .lean();

    res.json({
      success: true,
      data: formattedApps,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalFiltered / parseInt(limit)),
        totalApplications: totalFiltered,
        limit: parseInt(limit),
      },
      stats: {
        totalApplications,
        underReview: statusMap["Under Review"] || 0,
        shortlisted: statusMap["Shortlisted"] || 0,
        interviewScheduled: statusMap["Interview Scheduled"] || 0,
        selected: statusMap["Selected"] || 0,
        rejected: statusMap["Rejected"] || 0,
        thisWeek: thisWeekCount,
        today: todayCount,
        uniqueCompanies: uniqueCompanies.length,
        uniqueJobs: uniqueJobs.filter(Boolean).length,
        uniqueStudents: uniqueStudents.filter(Boolean).length,
      },
      filters: {
        companies: companyOptions,
        jobs: jobOptions,
        students: studentOptions,
      },
    });
  } catch (err) {
    console.error("GET APPLICATIONS ERROR:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== UPDATE APPLICATION STATUS ====================
router.put("/:id/status", adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = [
      "Under Review",
      "Shortlisted",
      "Interview Scheduled",
      "Selected",
      "Rejected",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" }
    ).lean();

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, error: "Application not found" });
    }

    res.json({ success: true, data: updated, message: "Status updated" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== DELETE APPLICATION ====================
router.delete("/:id", adminMiddleware, async (req, res) => {
  try {
    const deleted = await Application.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, error: "Application not found" });
    }
    res.json({ success: true, message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================== GET SINGLE APPLICATION DETAIL ====================
router.get("/:id", adminMiddleware, async (req, res) => {
  try {
    const app = await Application.findById(req.params.id)
      .populate("student", "name email university gpa phone skills bio profilePic")
      .populate("company", "companyName location email")
      .populate("jobId", "title department location type description")
      .lean();

    if (!app) {
      return res
        .status(404)
        .json({ success: false, error: "Application not found" });
    }

    res.json({ success: true, data: app });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;