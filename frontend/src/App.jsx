import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Student/Login";
import Register from "./pages/Student/Register";
import StudentDashboard from "./pages/Student/StudentDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import "./pages/Student/Student.css";
import CompanyLogin from "./pages/Company/CompanyLogin";
import CompanyRegister from "./pages/Company/CompanyRegister";
import CompanyDashboard from "./pages/Company/CompanyDashboard";
// Admin
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageStudents from "./pages/Admin/ManageStudents";
import ManageRecruiters from "./pages/Admin/ManageRecruiters";
import VerifyRecruiter from "./pages/Admin/VerifyRecruiter";
import ApproveJobs from "./pages/Admin/ApproveJobs.jsx"; 
import AdminApplications from "./pages/Admin/AdminApplications";
import PlacementResults from "./pages/Admin/PlacementResults";
import Reports from "./pages/Admin/Reports";     


import ForgotPassword from "./pages/Student/ForgotPassword.jsx";
import ResetPassword from "./pages/Student/ResetPassword.jsx";


const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  return token ? children : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <>
      {/* Navbar */}
     <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white">
        <h1 className="text-2xl font-bold text-blue-600">Placement Portal</h1>

        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-blue-600">Back To Home</Link>
          </li>
        </ul>
      </nav>    

      {/* Routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/company/login" element={<CompanyLogin />} />
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/dashboard" element={<CompanyDashboard />} />

        {/* ✅ FIXED LINE */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password/:token" element={<ResetPassword />} />


<Route
  path="/student/dashboard"
  element={
    <ProtectedRoute>
      <StudentDashboard />
    </ProtectedRoute>
  }
/>
    {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route path="/students" element={<ManageStudents />} />
        <Route path="/recruiters" element={<ManageRecruiters />} />
        <Route path="/manage-recruiters" element={<ManageRecruiters />} />
        <Route path="/verify-recruiter/:id" element={<VerifyRecruiter />} />
        <Route path="/admin/approve-jobs" element={<ApproveJobs />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/results" element={<PlacementResults />} />
        <Route path="/admin/reports" element={<Reports />} />        

           {/* <Route
          path="admin/applications"
          element={
            <AdminRoute>
              <MonitorApplications />
            </AdminRoute>
          }
        /> */}
        
        {/* Optional 404 */}
        <Route
          path="*"
          element={
            <h2 style={{ textAlign: "center", marginTop: "50px" }}>
              404 Page Not Found
            </h2>
          }
        />
      </Routes>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center p-4 mt-10">
        <section className="py-16 px-8 max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-white">
            Our Contact Information
          </h2>
          <div className="space-y-4 text-gray-400">
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:support@placementsys.com"
                className="hover:underline text-white"
              >
                support@placementsys.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong> +91 9876543210
            </p>
          </div>
        </section>
        <p>© 2026 Placement Management System</p>
      </footer>
    </>
  );
}

export default App;