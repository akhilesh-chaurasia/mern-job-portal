// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import { motion } from "framer-motion";


// export default function StudentDashboard() {
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("profile");
//   const [jobs, setJobs] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [interviews, setInterviews] = useState([]);
//   const [resumeFile, setResumeFile] = useState(null);
//   const [darkMode, setDarkMode] = useState(false);
// const [profilePic, setProfilePic] = useState(null);
//   const [dismissed, setDismissed] = useState(false);
//   const navigate = useNavigate();

//   // ================= FORMAT DATE =================
//   const formatDateUTC = (dateString) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     const month = date.getUTCMonth() + 1; // months 1-12
//     const day = date.getUTCDate();
//     const year = date.getUTCFullYear();

//     let hours = date.getUTCHours();
//     const minutes = date.getUTCMinutes().toString().padStart(2, "0");
//     const ampm = hours >= 12 ? "PM" : "AM";
//     hours = hours % 12;
//     hours = hours ? hours : 12; // '0' should be '12'

//     return `${month}/${day}/${year}, ${hours}:${minutes} ${ampm}`;
//   };

//   const getAuthHeaders = () => ({
//     Authorization: `Bearer ${localStorage.getItem("token")}`,
//   });

//   // ================= FETCH USER =================
//   const fetchUser = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/student/me", {
//         headers: getAuthHeaders(),
//       });
//       setUser(res.data);
//     } catch (err) {
//       console.error(err);
//       localStorage.removeItem("token");
//       navigate("/login");
//     }
//   };
// useEffect(() => {
//     fetchUser();
//     fetchJobs();
//     fetchApplications();
//     fetchInterviews();
//   }, []);

//   // ================= JOBS =================
//   const fetchJobs = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/student/jobs", {
//         headers: getAuthHeaders(),
//       });
//       setJobs(res.data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Error fetching jobs");
//     }
//   };

//   // ================= APPLICATIONS =================
//   const fetchApplications = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/student/applications/my",
//         { headers: getAuthHeaders() }
//       );
//       setApplications(res.data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Error fetching applications");
//     }
//   };

//   // ================= INTERVIEWS =================
//   const fetchInterviews = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/student/interviews/my",
//         { headers: getAuthHeaders() }
//       );
//       setInterviews(res.data);
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Error fetching interviews");
//     }
//   };

//   // ================= APPLY JOB =================
//   const applyJob = async (jobId) => {
//     try {
//       await axios.post(
//         "http://localhost:5000/api/student/applications",
//         { jobId },
//         { headers: getAuthHeaders() }
//       );
//       alert("✅ Applied Successfully");
//       fetchApplications();
//     } catch (err) {
//       console.error(err);
//       if (err.response?.status === 401) {
//         alert("Token expired. Please log in again.");
//         localStorage.removeItem("token");
//         navigate("/login");
//       } else {
//         alert(err.response?.data?.message || "Error applying");
//       }
//     }
//   };

//   // ================= UPDATE PROFILE =================
//   const handleProfileUpdate = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await axios.put(
//   "http://localhost:5000/api/student/me",
//   {
//     name: user.name,
//     university: user.university,
//     gpa: user.gpa,
//     phone: user.phone,
//     skills: user.skills,
//     bio: user.bio,
//   },
//   { headers: getAuthHeaders() }
// );

//     setUser(res.data);
//     alert("✅ Profile updated");
//   } catch (err) {
//     console.error(err);
//     alert(err.response?.data?.message || "Error updating profile");
//   }
// };




// const handleProfilePicUpload = async () => {
//   console.log(profilePic); // 👈 ADD HERE

//   if (!profilePic) return alert("Select image first");
//   const formData = new FormData();
//   formData.append("profilePic", profilePic);

//   try {
//     const res = await axios.post(
//       "http://localhost:5000/api/student/upload-profile-pic",
//       formData,
//       {
//         headers: {
//           ...getAuthHeaders(),
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );

//     setUser(res.data.user || res.data);
//     alert("✅ Profile pic uploaded");
//   } catch (err) {
//     console.error(err);
//     alert(err.response?.data?.message || "Upload failed");
//   }
// };




//   // ================= UPLOAD RESUME =================
// const handleResumeUpload = async (e) => {
//     e.preventDefault();
//     if (!resumeFile) return alert("Please select a file");

//     const formData = new FormData();
//     formData.append("resume", resumeFile);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/student/upload-resume",
//         formData,
//         {
//           headers: {
//             ...getAuthHeaders(),
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       setUser(res.data.user || res.data);
//       alert("✅ Resume uploaded successfully");
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Error uploading resume");
//     }
//   };


//   // ================= LOGOUT =================
//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   if (!user) return <h2 className="p-6">Loading...</h2>;



//   const statusData = [
//   { name: "Applied", value: applications.filter(a => a.status === "Applied").length },
//   { name: "Selected", value: applications.filter(a => a.status === "Selected").length },
//   { name: "Rejected", value: applications.filter(a => a.status === "Rejected").length },
// ];

// const overviewData = [
//   { name: "Jobs", count: jobs.length },
//   { name: "Applications", count: applications.length },
//   { name: "Interviews", count: interviews.length },
// ];





//  return (
// <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}>    {/* Sidebar */}
// {/* Sidebar */}
// {/* Sidebar */}
// <div
//   className={`w-64 p-5 shadow-lg transition-all duration-300 ${
//     darkMode
//       ? "bg-gray-800 text-white border-r border-gray-700"
//       : "bg-white text-black"
//   }`}
// >
//   <h2 className="text-2xl font-bold text-blue-500 mb-6">
//     🎓 Student Panel
//   </h2>

//   <ul className="space-y-3">

//     {/* OVERVIEW */}
//     <li
//       onClick={() => setActiveTab("overview")}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         activeTab === "overview"
//           ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       📊 Overview
//     </li>

//     {/* PROFILE */}
//     {/* <li
//       onClick={() => setActiveTab("profile")}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         activeTab === "profile"
//           ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       👤 Profile
//     </li> */}
//     {/* PROFILE — with status indicator */}
//     <li
//       onClick={() => {
//         setActiveTab("profile");
//         setDismissed(false); // re-show notification when tab switches
//       }}
//       className={`p-3 rounded-lg cursor-pointer transition relative ${
//         activeTab === "profile"
//           ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       <span className="flex items-center gap-2">
//         👤 Profile
//         {user.approvalStatus && user.approvalStatus !== "Approved" && (
//           <span className={`profile-status-dot ${
//             user.approvalStatus === "Rejected" ? "dot-red" : "dot-amber"
//           }`} />
//         )}
//         {user.approvalStatus === "Approved" && (
//           <span className="profile-status-dot dot-green" />
//         )}
//       </span>
//     </li>
//     {/* JOBS */}
//     <li
//       onClick={() => {
//         setActiveTab("jobs");
//         fetchJobs();
//       }}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         activeTab === "jobs"
//           ? "bg-blue-500 text-white shadow"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       💼 Jobs
//     </li>

//     {/* APPLICATIONS */}
//     <li
//       onClick={() => {
//         setActiveTab("applications");
//         fetchApplications();
//       }}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         activeTab === "applications"
//           ? "bg-blue-500 text-white shadow"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       📄 Applications
//     </li>

//     {/* INTERVIEWS */}
//     <li
//       onClick={() => {
//         setActiveTab("interviews");
//         fetchInterviews();
//       }}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         activeTab === "interviews"
//           ? "bg-blue-500 text-white shadow"
//           : darkMode
//           ? "hover:bg-gray-700"
//           : "hover:bg-gray-100"
//       }`}
//     >
//       📅 Interviews
//     </li>

//     {/* LOGOUT */}
//     <li
//       onClick={logout}
//       className={`p-3 rounded-lg cursor-pointer transition ${
//         darkMode
//           ? "text-red-400 hover:bg-red-900/30"
//           : "text-red-500 hover:bg-red-100"
//       }`}
//     >
//       🚪 Logout
//     </li>
//   </ul>
// </div>


    

//     {/* Content */}
//     {/* <div className="flex-1 p-6">
//       <h1 className="text-3xl font-bold mb-6">
//         Welcome, <span className="text-blue-600">{user.name}</span> 👋
//       </h1> */}

//     {/* Content */}
//     <div className="flex-1 p-6">

//       {/* ═══════ ADMIN NOTIFICATION BANNER ═══════ */}
//             {/* ═══════ ADMIN NOTIFICATION SYSTEM ═══════ */}
//       {!dismissed && user.approvalStatus && user.approvalStatus !== "Approved" && (
//         <div className="notif-card" style={{
//           borderLeftColor: user.approvalStatus === "Rejected" ? "#ef4444" : "#f59e0b"
//         }}>
//           {/* Accent Bar */}
//           <div className="notif-accent" style={{
//             background: user.approvalStatus === "Rejected"
//               ? "linear-gradient(180deg, #ef4444, #dc2626)"
//               : "linear-gradient(180deg, #f59e0b, #d97706)"
//           }} />

//           {/* Content */}
//           <div className="notif-content">
//             <div className="notif-top">
//               <div className="notif-badge-wrap">
//                 <span className="notif-source-icon">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
//                 </span>
//                 <span className="notif-source">Placement Office</span>
//               </div>
//               <span className="notif-time">Just now</span>
//             </div>

//             <h3 className="notif-title">
//               {user.approvalStatus === "Rejected"
//                 ? "Your profile has been reviewed"
//                 : "Your profile needs attention"}
//             </h3>

//             {user.adminNotes && (
//               <p className="notif-reason">
//                 <span className="notif-reason-label">Admin note:</span> "{user.adminNotes}"
//               </p>
//             )}

//             {user.approvalStatus === "Notified" && (
//               <p className="notif-desc">
//                 Please complete the highlighted fields below and update your profile to continue using the placement services.
//               </p>
//             )}

//             {/* Missing fields chips */}
//             <div className="notif-fields">
//               {[
//                 { field: "University", val: user.university },
//                 { field: "GPA", val: user.gpa },
//                 { field: "Resume", val: user.resume },
//                 { field: "Phone", val: user.phone },
//                 { field: "Skills", val: user.skills },
//                 { field: "Profile Photo", val: user.profilePic },
//                 { field: "Bio", val: user.bio },
//               ]
//                 .filter(f => !f.val)
//                 .map((f) => (
//                   <span key={f.field} className="notif-chip">
//                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
//                     {f.field}
//                   </span>
//                 ))
//               }
//             </div>

//             {/* Action button */}
//             <button
//               onClick={() => {
//                 setActiveTab("profile");
//                 setDismissed(true);
//               }}
//               className="notif-action"
//               style={{
//                 background: user.approvalStatus === "Rejected"
//                   ? "linear-gradient(135deg, #ef4444, #dc2626)"
//                   : "linear-gradient(135deg, #f59e0b, #d97706)"
//               }}
//             >
//               {user.approvalStatus === "Rejected"
//                 ? "Update & Resubmit Profile"
//                 : "Go to Profile"}
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/><polyline points="15 12 9 6 9 18"/></svg>
//             </button>
//           </div>

//           {/* Dismiss */}
//           <button
//             onClick={() => setDismissed(true)}
//             className="notif-dismiss"
//             title="Dismiss notification"
//           >
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
//           </button>
//         </div>
//       )}

//       {/* ✅ Approved indicator (subtle bar in profile tab) */}

//       {/* ✅ Approved banner (shows once) */}
//       {user.approvalStatus === "Approved" && (
//         <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-300 dark:bg-green-900/20 dark:border-green-800 flex items-center gap-3">
//           <span className="text-2xl">✅</span>
//           <div className="flex-1">
//             <p className="font-semibold text-green-700 dark:text-green-400 text-sm">
//               Your profile has been approved by the admin
//             </p>
//           </div>
//           <button
//             onClick={() => {
//               setUser({ ...user, approvalStatus: "" });
//             }}
//             className="p-1 rounded-lg hover:bg-black/10 transition text-green-400 hover:text-green-600 text-lg"
//             title="Dismiss"
//           >
//             ✕
//           </button>
//         </div>
//       )}

//       <h1 className="text-3xl font-bold mb-6">
//         Welcome, <span className="text-blue-600">{user.name}</span> 👋
//       </h1>
//       <button
//   onClick={() => setDarkMode(!darkMode)}
//   className="mb-4 px-4 py-2 rounded bg-gray-800 text-white"
// >
//   {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
// </button>

//       {/* DASHBOARD CARDS */}
//       <div className="grid grid-cols-4 gap-4 mb-6">

//   <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//     <h3 className="text-gray-500">Jobs</h3>
//     <p className="text-2xl font-bold">{jobs.length}</p>
//   </div>

//         <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//           <h3 className="text-gray-500">Applications</h3>
//           <p className="text-2xl font-bold">{applications.length}</p>
//         </div>

//         <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//           <h3 className="text-gray-500">Interviews</h3>
//           <p className="text-2xl font-bold">{interviews.length}</p>
//         </div>

//         <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//           <h3 className="text-gray-500">Selected</h3>
//           <p className="text-2xl font-bold text-green-600">
//             {applications.filter((a) => a.status === "Selected").length}
//           </p>
//         </div>
//       </div>

// {activeTab === "overview" && (
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

//     {/* BAR CHART */}
//     <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 ${
//       darkMode ? "bg-gray-800 text-white" : "bg-white"
//     }`}>
//       <h2 className="text-lg font-semibold mb-4 text-indigo-600">
//         📊 Overview Analytics
//       </h2>

//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart data={overviewData}>
//           <XAxis dataKey="name" stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
//           <YAxis stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
//           <Tooltip
//             contentStyle={{
//               backgroundColor: darkMode ? "#1f2937" : "#fff",
//               borderRadius: "8px",
//               border: "none"
//             }}
//             labelStyle={{ color: darkMode ? "#fff" : "#000" }}
//             itemStyle={{ color: darkMode ? "#fff" : "#000" }}
//           />
//           <Bar dataKey="count" radius={[10, 10, 0, 0]}>
//             {overviewData.map((entry, index) => (
//               <Cell
//                 key={index}
//                 fill={
//                   index === 0 ? "#6366f1" :
//                   index === 1 ? "#22c55e" :
//                   "#f59e0b"
//                 }
//               />
//             ))}
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>

//     {/* PIE CHART */}
//     <div className={`p-6 rounded-2xl shadow-md transition ${
//       darkMode ? "bg-gray-800 text-white" : "bg-white/80 backdrop-blur-lg border-r border-gray-200"
//     }`}>
//       <h2 className="text-lg font-semibold mb-4">🥧 Application Status</h2>
//       <ResponsiveContainer width="100%" height={300}>
//         <PieChart>
//           <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>
//             {statusData.map((entry, index) => (
//               <Cell
//                 key={index}
//                 fill={
//                   entry.name === "Applied" ? "#3b82f6" :
//                   entry.name === "Selected" ? "#22c55e" :
//                   "#ef4444"
//                 }
//               />
//             ))}
//           </Pie>
//           <Tooltip />
//         </PieChart>
//       </ResponsiveContainer>
//     </div>

//   </div>
// )}


      

// {/* PROFILE */}
// {activeTab === "profile" && (
//   <div
//     className={`p-6 rounded-xl shadow ${
//       darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
//     }`}
//   >
//     {/* PROFILE HEADER */}
//     <div className="flex items-center gap-4 mb-4">
//       <img
//       src={
//   user.profilePicUrl
//     ? user.profilePicUrl
//     : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
// }
//         alt="profile"
//         className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover"
//       />
//       <div>
//         <h2 className="text-xl font-bold">{user.name}</h2>
//         <p className={darkMode ? "text-gray-300" : "text-gray-500"}>
//           {user.email}
//         </p>
//       </div>
//     </div>

//     {/* Profile Form */}
//     <form onSubmit={handleProfileUpdate} className="space-y-3">
//       <input
//         value={user.name}
//         onChange={(e) => setUser({ ...user, name: e.target.value })}
//         placeholder="Name"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       {/* NEW FIELD */}
//       <input
//         value={user.phone || ""}
//         onChange={(e) => setUser({ ...user, phone: e.target.value })}
//         placeholder="Phone"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       <input
//         value={user.university || ""}
//         onChange={(e) => setUser({ ...user, university: e.target.value })}
//         placeholder="University"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       <input
//         value={user.gpa || ""}
//         onChange={(e) => setUser({ ...user, gpa: e.target.value })}
//         placeholder="GPA"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       {/* NEW FIELD */}
//       <input
//         value={user.skills || ""}
//         onChange={(e) => setUser({ ...user, skills: e.target.value })}
//         placeholder="Skills (React, Node, etc)"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       {/* NEW FIELD */}
//       <textarea
//         value={user.bio || ""}
//         onChange={(e) => setUser({ ...user, bio: e.target.value })}
//         placeholder="Short Bio"
//         className={`w-full border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />

//       <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
//         Update Profile
//       </button>
//     </form>

//     {/* PROFILE PIC UPLOAD (UI ONLY) */}
//     <div className="mt-4">
//       <input
//   type="file"
//   accept="image/*"
//   onChange={(e) => setProfilePic(e.target.files[0])}
//   className={`border p-2 rounded ${
//     darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//   }`}
// />
//       <button
//   type="button"
//   onClick={handleProfilePicUpload}
//   className="bg-purple-600 text-white px-4 py-2 rounded ml-2 hover:bg-purple-700"
// >
//   Upload Photo
// </button>
//     </div>

//     {/* Resume Upload */}
//     <form onSubmit={handleResumeUpload} className="mt-4 space-y-2">
//       <input
//         type="file"
//         onChange={(e) => setResumeFile(e.target.files[0])}
//         className={`border p-2 rounded ${
//           darkMode ? "bg-gray-700 text-white border-gray-600" : ""
//         }`}
//       />
//       <button className="bg-green-600 text-white px-4 py-2 rounded ml-2 hover:bg-green-700">
//         Upload Resume
//       </button>

//       {/* Current Resume Section */}
//       {user.resumeUrl && (
//         <div
//           className={`mt-4 p-3 rounded border ${
//             darkMode
//               ? "border-gray-600 bg-gray-700"
//               : "border-gray-200 bg-gray-50"
//           }`}
//         >
//           <p className="font-semibold mb-2">📄 Current Resume:</p>

//           <a
//             href={user.resumeUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="text-blue-500 underline hover:text-blue-700 break-all"
//           >
//             {user.resume
//               ? user.resume
//               : user.resumeUrl.split("/").pop()}
//           </a>
//         </div>
//       )}
//     </form>
//   </div>
// )}


      

//       {/* JOBS */}
// {activeTab === "jobs" && (
//   <div className="grid gap-4">
//     {jobs.map((job) => {
// const hasApplied = applications.some(app => app.jobId === job._id);
//       return (
//         <div
//           key={job._id}
//           className={`p-5 rounded-xl shadow hover:shadow-lg transition ${
//             darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
//           }`}
//         >
//           <h3 className="text-xl font-bold">
//             Job Title: {job.title}
//           </h3>

//           <p className={darkMode ? "text-gray-300" : "text-gray-500"}>
//             Location: {job.location}
//           </p>

//           <p
//             className={`${
//               darkMode ? "text-gray-400" : "text-gray-600"
//             } text-sm`}
//           >
//             Company: {job.companyName || "N/A"}
//           </p>

//           <button
//             disabled={hasApplied}
//             onClick={() => applyJob(job._id)}
//             className={`mt-3 px-4 py-2 rounded text-white ${
//               hasApplied
//                 ? "bg-gray-400"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {hasApplied ? "Applied" : "Apply"}
//           </button>
//         </div>
//       );
//     })}
//   </div>
// )}

//       {/* APPLICATIONS */}
// {activeTab === "applications" && (
//   <div className="grid gap-3">
//     {applications.map((app) => (
//       <div
//         key={app._id}
//         className={`p-4 rounded-xl shadow ${
//           darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <p className="font-semibold">
//           Job Title: {app.job}
//         </p>

//         <p className={darkMode ? "text-gray-300" : "text-gray-500"}>
//           Company: {app.companyName}
//         </p>

//         <p>
//           Status:{" "}
//           <span className="text-blue-500 font-bold">
//             {app.status}
//           </span>
//         </p>
//       </div>
//     ))}
//   </div>
// )}

//   {/* INTERVIEWS */}
// {activeTab === "interviews" && (
//   <div className="grid gap-3">
    
//     {interviews.length === 0 && (
//       <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
//         No interviews scheduled
//       </p>
//     )}

//     {interviews.map((intv) => (
//       <div
//         key={intv._id}
//         className={`p-4 rounded shadow ${
//           darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <p className="font-semibold">{intv.jobTitle}</p>

//         <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
//           Company: {intv.companyName || "N/A"}
//         </p>

//         <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
//           Interview Date: {formatDateUTC(intv.date)}
//         </p>

//         <p>
//           Status:{" "}
//           <span className="font-bold text-blue-500">
//             {intv.status}
//           </span>
//         </p>

//         {intv.interviewer && (
//           <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
//             Interviewer: {intv.interviewer}
//           </p>
//         )}

//         {intv.mode && (
//           <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
//             Mode: {intv.mode}
//           </p>
//         )}

//         {intv.link && (
//           <p>
//             Link:{" "}
//             <a
//               href={intv.link}
//               target="_blank"
//               rel="noreferrer"
//               className="text-blue-400 underline"
//             >
//               Join Interview
//             </a>
//           </p>
//         )}
//       </div>
//     ))}
//   </div>
// )}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";


export default function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [resumeFile, setResumeFile] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();

  // ================= PROFESSIONAL TIME FORMATTING =================
  const formatTimeAgo = (dateStr) => {
    if (!dateStr) return "Just now";
    const now = new Date();
    const date = new Date(dateStr);
    const seconds = Math.floor((now - date) / 1000);
    if (seconds < 60) return "Just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
    }
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
    }
    const days = Math.floor(hours / 24);
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 4) {
      return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
    }
    const months = Math.floor(days / 30);
    if (months < 12) {
      return months === 1 ? "1 month ago" : `${months} months ago`;
    }
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // ================= FORMAT DATE =================
  const formatDateUTC = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const year = date.getUTCFullYear();
    let hours = date.getUTCHours();
    const minutes = date.getUTCMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${month}/${day}/${year}, ${hours}:${minutes} ${ampm}`;
  };

  const getAuthHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  });

  // ================= FETCH USER =================
  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/student/me", {
        headers: getAuthHeaders(),
      });
      setUser(res.data);
    } catch (err) {
      console.error(err);
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  useEffect(() => {
    fetchUser();
    fetchJobs();
    fetchApplications();
    fetchInterviews();
  }, []);

  // ================= JOBS =================
  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/student/jobs", {
        headers: getAuthHeaders(),
      });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error fetching jobs");
    }
  };

  // ================= APPLICATIONS =================
  const fetchApplications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/student/applications/my",
        { headers: getAuthHeaders() }
      );
      setApplications(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error fetching applications");
    }
  };

  // ================= INTERVIEWS =================
  const fetchInterviews = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/student/interviews/my",
        { headers: getAuthHeaders() }
      );
      setInterviews(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error fetching interviews");
    }
  };

  // ================= APPLY JOB =================
  const applyJob = async (jobId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/student/applications",
        { jobId },
        { headers: getAuthHeaders() }
      );
      alert("✅ Applied Successfully");
      fetchApplications();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        alert("Token expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        alert(err.response?.data?.message || "Error applying");
      }
    }
  };

  // ================= UPDATE PROFILE =================
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        "http://localhost:5000/api/student/me",
        {
          name: user.name,
          university: user.university,
          gpa: user.gpa,
          phone: user.phone,
          skills: user.skills,
          bio: user.bio,
        },
        { headers: getAuthHeaders() }
      );
      setUser(res.data);
      alert("✅ Profile updated");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error updating profile");
    }
  };

  const handleProfilePicUpload = async () => {
    if (!profilePic) return alert("Select image first");
    const formData = new FormData();
    formData.append("profilePic", profilePic);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/upload-profile-pic",
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUser(res.data.user || res.data);
      alert("✅ Profile pic uploaded");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  // ================= UPLOAD RESUME =================
  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) return alert("Please select a file");
    const formData = new FormData();
    formData.append("resume", resumeFile);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/upload-resume",
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUser(res.data.user || res.data);
      alert("✅ Resume uploaded successfully");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error uploading resume");
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <h2 className="p-6">Loading...</h2>;

  const statusData = [
    { name: "Applied", value: applications.filter(a => a.status === "Applied").length },
    { name: "Selected", value: applications.filter(a => a.status === "Selected").length },
    { name: "Rejected", value: applications.filter(a => a.status === "Rejected").length },
  ];

  const overviewData = [
    { name: "Jobs", count: jobs.length },
    { name: "Applications", count: applications.length },
    { name: "Interviews", count: interviews.length },
  ];

  return (
    <>
      {/* ================= INLINE STYLES FOR NOTIFICATION ================= */}
      <style>{`
        .notif-card {
          position: relative;
          display: flex;
          align-items: stretch;
          margin-bottom: 24px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04), 0 2px 4px -2px rgba(0,0,0,0.04);
          overflow: visible;
          transition: box-shadow 0.2s ease;
        }
        .notif-card:hover {
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.07);
        }
        .notif-accent {
          width: 4px;
          min-height: 100%;
          flex-shrink: 0;
          border-radius: 12px 0 0 12px;
        }
        .notif-content {
          flex: 1;
          padding: 16px 52px 16px 20px;
          min-width: 0;
        }
        .notif-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .notif-badge-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .notif-source-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: 6px;
          background: #f1f5f9;
          color: #475569;
        }
        .notif-source {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .notif-time {
          font-size: 12px;
          color: #94a3b8;
          font-weight: 400;
          white-space: nowrap;
        }
        .notif-title {
          font-size: 15px;
          font-weight: 600;
          color: #1e293b;
          margin: 0 0 6px 0;
          line-height: 1.4;
        }
        .notif-reason {
          font-size: 13px;
          color: #475569;
          margin: 0 0 10px 0;
          padding: 8px 12px;
          background: #fefce8;
          border-radius: 8px;
          border-left: 3px solid #eab308;
          line-height: 1.5;
        }
        .notif-reason-label {
          font-weight: 600;
          color: #854d0e;
        }
        .notif-desc {
          font-size: 13px;
          color: #64748b;
          margin: 0 0 12px 0;
          line-height: 1.5;
        }
        .notif-fields {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 14px;
        }
        .notif-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 500;
          color: #dc2626;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 6px;
        }
        .notif-chip svg {
          flex-shrink: 0;
        }
        .notif-action {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .notif-action:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .notif-dismiss {
          position: absolute;
          top: 10px;
          right: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          transition: all 0.15s ease;
          flex-shrink: 0;
        }
        .notif-dismiss:hover {
          background: #f1f5f9;
          color: #475569;
        }
        .profile-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          flex-shrink: 0;
        }
        .dot-red {
          background: #ef4444;
          box-shadow: 0 0 0 2px rgba(239,68,68,0.2);
        }
        .dot-amber {
          background: #f59e0b;
          box-shadow: 0 0 0 2px rgba(245,158,11,0.2);
        }
        .dot-green {
          background: #22c55e;
          box-shadow: 0 0 0 2px rgba(34,197,94,0.2);
        }
      `}</style>

      <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}>
        
        {/* Sidebar */}
        <div
          className={`w-64 p-5 shadow-lg transition-all duration-300 ${
            darkMode
              ? "bg-gray-800 text-white border-r border-gray-700"
              : "bg-white text-black"
          }`}
        >
          <h2 className="text-2xl font-bold text-blue-500 mb-6">
            🎓 Student Panel
          </h2>

          <ul className="space-y-3">
            {/* OVERVIEW */}
            <li
              onClick={() => setActiveTab("overview")}
              className={`p-3 rounded-lg cursor-pointer transition ${
                activeTab === "overview"
                  ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              📊 Overview
            </li>

            {/* PROFILE */}
            <li
              onClick={() => {
                setActiveTab("profile");
                setDismissed(false);
              }}
              className={`p-3 rounded-lg cursor-pointer transition relative ${
                activeTab === "profile"
                  ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-2">
                👤 Profile
                {user.approvalStatus && user.approvalStatus !== "Approved" && (
                  <span className={`profile-status-dot ${
                    user.approvalStatus === "Rejected" ? "dot-red" : "dot-amber"
                  }`} />
                )}
                {user.approvalStatus === "Approved" && (
                  <span className="profile-status-dot dot-green" />
                )}
              </span>
            </li>

            {/* JOBS */}
            <li
              onClick={() => {
                setActiveTab("jobs");
                fetchJobs();
              }}
              className={`p-3 rounded-lg cursor-pointer transition ${
                activeTab === "jobs"
                  ? "bg-blue-500 text-white shadow"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              💼 Jobs
            </li>

            {/* APPLICATIONS */}
            <li
              onClick={() => {
                setActiveTab("applications");
                fetchApplications();
              }}
              className={`p-3 rounded-lg cursor-pointer transition ${
                activeTab === "applications"
                  ? "bg-blue-500 text-white shadow"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              📄 Applications
            </li>

            {/* INTERVIEWS */}
            <li
              onClick={() => {
                setActiveTab("interviews");
                fetchInterviews();
              }}
              className={`p-3 rounded-lg cursor-pointer transition ${
                activeTab === "interviews"
                  ? "bg-blue-500 text-white shadow"
                  : darkMode
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
              }`}
            >
              📅 Interviews
            </li>

            {/* LOGOUT */}
            <li
              onClick={logout}
              className={`p-3 rounded-lg cursor-pointer transition ${
                darkMode
                  ? "text-red-400 hover:bg-red-900/30"
                  : "text-red-500 hover:bg-red-100"
              }`}
            >
              🚪 Logout
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">

          {/* ═══════ ADMIN NOTIFICATION SYSTEM ═══════ */}
          {!dismissed && user.approvalStatus && user.approvalStatus !== "Approved" && (
            <div className="notif-card" style={{
              borderLeftColor: user.approvalStatus === "Rejected" ? "#ef4444" : "#f59e0b"
            }}>
              {/* Accent Bar */}
              <div className="notif-accent" style={{
                background: user.approvalStatus === "Rejected"
                  ? "linear-gradient(180deg, #ef4444, #dc2626)"
                  : "linear-gradient(180deg, #f59e0b, #d97706)"
              }} />

              {/* Content */}
              <div className="notif-content">
                <div className="notif-top">
                  <div className="notif-badge-wrap">
                    <span className="notif-source-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </span>
                    <span className="notif-source">Placement Office</span>
                  </div>
                  {/* ✅ FIXED: Professional time instead of hardcoded "Just now" */}
                  <span className="notif-time">{formatTimeAgo(user.adminActionDate)}</span>
                </div>

                <h3 className="notif-title">
                  {user.approvalStatus === "Rejected"
                    ? "Your profile has been reviewed"
                    : "Your profile needs attention"}
                </h3>

                {user.adminNotes && (
                  <p className="notif-reason">
                    <span className="notif-reason-label">Admin note:</span> "{user.adminNotes}"
                  </p>
                )}

                {user.approvalStatus === "Notified" && (
                  <p className="notif-desc">
                    Please complete the highlighted fields below and update your profile to continue using the placement services.
                  </p>
                )}

                {/* Missing fields chips */}
                <div className="notif-fields">
                  {[
                    { field: "University", val: user.university },
                    { field: "GPA", val: user.gpa },
                    { field: "Resume", val: user.resume },
                    { field: "Phone", val: user.phone },
                    { field: "Skills", val: user.skills },
                    { field: "Profile Photo", val: user.profilePic },
                    { field: "Bio", val: user.bio },
                  ]
                    .filter(f => !f.val)
                    .map((f) => (
                      <span key={f.field} className="notif-chip">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                        {f.field}
                      </span>
                    ))
                  }
                </div>

                {/* Action button */}
                <button
                  onClick={() => {
                    setActiveTab("profile");
                    setDismissed(true);
                  }}
                  className="notif-action"
                  style={{
                    background: user.approvalStatus === "Rejected"
                      ? "linear-gradient(135deg, #ef4444, #dc2626)"
                      : "linear-gradient(135deg, #f59e0b, #d97706)"
                  }}
                >
                  {user.approvalStatus === "Rejected"
                    ? "Update & Resubmit Profile"
                    : "Go to Profile"}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </div>

              {/* ✅ FIXED: Dismiss button properly positioned top-right corner */}
              <button
                onClick={() => setDismissed(true)}
                className="notif-dismiss"
                title="Dismiss notification"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          )}

          {/* ✅ Approved banner - same professional style */}
          {user.approvalStatus === "Approved" && (
            <div className="notif-card" style={{ borderLeftColor: "#22c55e" }}>
              <div className="notif-accent" style={{ background: "linear-gradient(180deg, #22c55e, #16a34a)" }} />
              <div className="notif-content">
                <div className="notif-top">
                  <div className="notif-badge-wrap">
                    <span className="notif-source-icon" style={{ background: "#f0fdf4", color: "#16a34a" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </span>
                    <span className="notif-source" style={{ color: "#16a34a" }}>Placement Office</span>
                  </div>
                  <span className="notif-time">{formatTimeAgo(user.adminActionDate)}</span>
                </div>
                <h3 className="notif-title" style={{ color: "#15803d" }}>Your profile has been approved</h3>
                <p className="notif-desc">You can now apply for jobs and participate in campus placements.</p>
              </div>
              <button
                onClick={() => setUser({ ...user, approvalStatus: "" })}
                className="notif-dismiss"
                title="Dismiss"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          )}

          <h1 className="text-3xl font-bold mb-6">
            Welcome, <span className="text-blue-600">{user.name}</span> 👋
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mb-4 px-4 py-2 rounded bg-gray-800 text-white"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <h3 className="text-gray-500">Jobs</h3>
              <p className="text-2xl font-bold">{jobs.length}</p>
            </div>
            <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <h3 className="text-gray-500">Applications</h3>
              <p className="text-2xl font-bold">{applications.length}</p>
            </div>
            <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <h3 className="text-gray-500">Interviews</h3>
              <p className="text-2xl font-bold">{interviews.length}</p>
            </div>
            <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
              <h3 className="text-gray-500">Selected</h3>
              <p className="text-2xl font-bold text-green-600">
                {applications.filter((a) => a.status === "Selected").length}
              </p>
            </div>
          </div>

          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 ${darkMode ? "bg-gray-800 text-white" : "bg-white"}`}>
                <h2 className="text-lg font-semibold mb-4 text-indigo-600">📊 Overview Analytics</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={overviewData}>
                    <XAxis dataKey="name" stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
                    <YAxis stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: darkMode ? "#1f2937" : "#fff", borderRadius: "8px", border: "none" }}
                      labelStyle={{ color: darkMode ? "#fff" : "#000" }}
                      itemStyle={{ color: darkMode ? "#fff" : "#000" }}
                    />
                    <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                      {overviewData.map((entry, index) => (
                        <Cell key={index} fill={index === 0 ? "#6366f1" : index === 1 ? "#22c55e" : "#f59e0b"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className={`p-6 rounded-2xl shadow-md transition ${darkMode ? "bg-gray-800 text-white" : "bg-white/80 backdrop-blur-lg border-r border-gray-200"}`}>
                <h2 className="text-lg font-semibold mb-4">🥧 Application Status</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>
                      {statusData.map((entry, index) => (
                        <Cell key={index} fill={entry.name === "Applied" ? "#3b82f6" : entry.name === "Selected" ? "#22c55e" : "#ef4444"} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className={`p-6 rounded-xl shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={user.profilePicUrl ? user.profilePicUrl : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                  alt="profile"
                  className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover"
                />
                <div>
                  <h2 className="text-xl font-bold">{user.name}</h2>
                  <p className={darkMode ? "text-gray-300" : "text-gray-500"}>{user.email}</p>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate} className="space-y-3">
                <input
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  placeholder="Name"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <input
                  value={user.phone || ""}
                  onChange={(e) => setUser({ ...user, phone: e.target.value })}
                  placeholder="Phone"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <input
                  value={user.university || ""}
                  onChange={(e) => setUser({ ...user, university: e.target.value })}
                  placeholder="University"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <input
                  value={user.gpa || ""}
                  onChange={(e) => setUser({ ...user, gpa: e.target.value })}
                  placeholder="GPA"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <input
                  value={user.skills || ""}
                  onChange={(e) => setUser({ ...user, skills: e.target.value })}
                  placeholder="Skills (React, Node, etc)"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <textarea
                  value={user.bio || ""}
                  onChange={(e) => setUser({ ...user, bio: e.target.value })}
                  placeholder="Short Bio"
                  className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
                  Update Profile
                </button>
              </form>

              <div className="mt-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProfilePic(e.target.files[0])}
                  className={`border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <button
                  type="button"
                  onClick={handleProfilePicUpload}
                  className="bg-purple-600 text-white px-4 py-2 rounded ml-2 hover:bg-purple-700"
                >
                  Upload Photo
                </button>
              </div>

              <form onSubmit={handleResumeUpload} className="mt-4 space-y-2">
                <input
                  type="file"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  className={`border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}
                />
                <button className="bg-green-600 text-white px-4 py-2 rounded ml-2 hover:bg-green-700">
                  Upload Resume
                </button>
                {user.resumeUrl && (
                  <div className={`mt-4 p-3 rounded border ${darkMode ? "border-gray-600 bg-gray-700" : "border-gray-200 bg-gray-50"}`}>
                    <p className="font-semibold mb-2">📄 Current Resume:</p>
                    <a
                      href={user.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 underline hover:text-blue-700 break-all"
                    >
                      {user.resume ? user.resume : user.resumeUrl.split("/").pop()}
                    </a>
                  </div>
                )}
              </form>
            </div>
          )}

          {/* JOBS */}
          {activeTab === "jobs" && (
            <div className="grid gap-4">
              {jobs.map((job) => {
                const hasApplied = applications.some(app => app.jobId === job._id);
                return (
                  <div
                    key={job._id}
                    className={`p-5 rounded-xl shadow hover:shadow-lg transition ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}
                  >
                    <h3 className="text-xl font-bold">Job Title: {job.title}</h3>
                    <p className={darkMode ? "text-gray-300" : "text-gray-500"}>Location: {job.location}</p>
                    <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-sm`}>Company: {job.companyName || "N/A"}</p>
                    <button
                      disabled={hasApplied}
                      onClick={() => applyJob(job._id)}
                      className={`mt-3 px-4 py-2 rounded text-white ${hasApplied ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
                    >
                      {hasApplied ? "Applied" : "Apply"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* APPLICATIONS */}
          {activeTab === "applications" && (
            <div className="grid gap-3">
              {applications.map((app) => (
                <div
                  key={app._id}
                  className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}
                >
                  <p className="font-semibold">Job Title: {app.job}</p>
                  <p className={darkMode ? "text-gray-300" : "text-gray-500"}>Company: {app.companyName}</p>
                  <p>
                    Status: <span className="text-blue-500 font-bold">{app.status}</span>
                  </p>
                  {/* ✅ ADDED: Professional applied time */}
                  {app.appliedAt && (
                    <p className="text-xs text-gray-400 mt-1">
                      Applied {formatTimeAgo(app.appliedAt)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* INTERVIEWS */}
          {activeTab === "interviews" && (
            <div className="grid gap-3">
              {interviews.length === 0 && (
                <p className={darkMode ? "text-gray-300" : "text-gray-600"}>No interviews scheduled</p>
              )}
              {interviews.map((intv) => (
                <div
                  key={intv._id}
                  className={`p-4 rounded shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}
                >
                  <p className="font-semibold">{intv.jobTitle}</p>
                  <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Company: {intv.companyName || "N/A"}</p>
                  <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Interview Date: {formatDateUTC(intv.date)}</p>
                  <p>
                    Status: <span className="font-bold text-blue-500">{intv.status}</span>
                  </p>
                  {intv.interviewer && (
                    <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Interviewer: {intv.interviewer}</p>
                  )}
                  {intv.mode && (
                    <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Mode: {intv.mode}</p>
                  )}
                  {intv.link && (
                    <p>
                      Link:{" "}
                      <a href={intv.link} target="_blank" rel="noreferrer" className="text-blue-400 underline">
                        Join Interview
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// export default function StudentDashboard() {
//   const [user, setUser] = useState(null);
//   const [activeTab, setActiveTab] = useState("profile");
//   const [jobs, setJobs] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [interviews, setInterviews] = useState([]);
//   const [resumeFile, setResumeFile] = useState(null);
//   const [darkMode, setDarkMode] = useState(false);
//   const [profilePic, setProfilePic] = useState(null);
//   const [dismissed, setDismissed] = useState(false);
//   const navigate = useNavigate();

//   // ================= TIME FORMATTING =================
//   const formatTimeAgo = (dateStr) => {
//     if (!dateStr) return "Just now";
//     const now = new Date();
//     const date = new Date(dateStr);
//     const seconds = Math.floor((now - date) / 1000);
//     if (seconds < 60) return "Just now";
//     const minutes = Math.floor(seconds / 60);
//     if (minutes < 60) {
//       return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
//     }
//     const hours = Math.floor(minutes / 60);
//     if (hours < 24) {
//       return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
//     }
//     const days = Math.floor(hours / 24);
//     if (days === 1) return "Yesterday";
//     if (days < 7) return `${days} days ago`;
//     const weeks = Math.floor(days / 7);
//     if (weeks < 4) {
//       return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
//     }
//     const months = Math.floor(days / 30);
//     if (months < 12) {
//       return months === 1 ? "1 month ago" : `${months} months ago`;
//     }
//     return date.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });
//   };

//   const formatDateUTC = (dateString) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "numeric",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   // ================= AUTH =================
//   const getAuthHeaders = () => ({
//     Authorization: `Bearer ${localStorage.getItem("token")}`,
//   });

//   // ================= FETCH =================
//   const fetchUser = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/student/me", {
//         headers: getAuthHeaders(),
//       });
//       setUser(res.data);
//     } catch (err) {
//       localStorage.removeItem("token");
//       navigate("/login");
//     }
//   };

//   const fetchJobs = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/student/jobs", {
//         headers: getAuthHeaders(),
//       });
//       setJobs(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchApplications = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/student/applications/my",
//         { headers: getAuthHeaders() }
//       );
//       setApplications(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchInterviews = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/student/interviews/my",
//         { headers: getAuthHeaders() }
//       );
//       setInterviews(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//     fetchJobs();
//     fetchApplications();
//     fetchInterviews();
//   }, []);

//   // ================= ACTIONS =================
//   const applyJob = async (jobId) => {
//     try {
//       await axios.post(
//         "http://localhost:5000/api/student/applications",
//         { jobId },
//         { headers: getAuthHeaders() }
//       );
//       alert("✅ Applied Successfully");
//       fetchApplications();
//     } catch (err) {
//       if (err.response?.status === 401) {
//         alert("Token expired. Please log in again.");
//         localStorage.removeItem("token");
//         navigate("/login");
//       } else {
//         alert(err.response?.data?.message || "Error applying");
//       }
//     }
//   };

//   const handleProfileUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.put(
//         "http://localhost:5000/api/student/me",
//         {
//           name: user.name,
//           university: user.university,
//           gpa: user.gpa,
//           phone: user.phone,
//           skills: user.skills,
//           bio: user.bio,
//         },
//         { headers: getAuthHeaders() }
//       );
//       setUser(res.data);
//       alert("✅ Profile updated");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error updating profile");
//     }
//   };

//   const handleProfilePicUpload = async () => {
//     if (!profilePic) return alert("Select image first");
//     const formData = new FormData();
//     formData.append("profilePic", profilePic);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/student/upload-profile-pic",
//         formData,
//         {
//           headers: {
//             ...getAuthHeaders(),
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       setUser(res.data.user || res.data);
//       alert("✅ Profile pic uploaded");
//     } catch (err) {
//       alert(err.response?.data?.message || "Upload failed");
//     }
//   };

//   const handleResumeUpload = async (e) => {
//     e.preventDefault();
//     if (!resumeFile) return alert("Please select a file");
//     const formData = new FormData();
//     formData.append("resume", resumeFile);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/student/upload-resume",
//         formData,
//         {
//           headers: {
//             ...getAuthHeaders(),
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       setUser(res.data.user || res.data);
//       alert("✅ Resume uploaded successfully");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error uploading resume");
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   if (!user) return <h2 className="p-6">Loading...</h2>;

//   // ================= DATA =================
//   const statusData = [
//     { name: "Applied", value: applications.filter(a => a.status === "Applied").length },
//     { name: "Selected", value: applications.filter(a => a.status === "Selected").length },
//     { name: "Rejected", value: applications.filter(a => a.status === "Rejected").length },
//   ];

//   const overviewData = [
//     { name: "Jobs", count: jobs.length },
//     { name: "Applications", count: applications.length },
//     { name: "Interviews", count: interviews.length },
//   ];

//   const isProfileIncomplete = !(
//     user.university &&
//     user.gpa &&
//     user.resume &&
//     user.phone &&
//     user.skills &&
//     user.bio &&
//     user.profilePic
//   );

//   // ================= RENDER =================
//   return (
//     <>
//       <style>{`
//         /* ===== NOTIFICATION CARD ===== */
//         .notif-card {
//           position: relative;
//           display: flex;
//           align-items: stretch;
//           margin-bottom: 24px;
//           border-radius: 12px;
//           border: 1px solid #e5e7eb;
//           background: #ffffff;
//           box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04), 0 2px 4px -2px rgba(0,0,0,0.04);
//           overflow: visible;
//           transition: box-shadow 0.2s ease;
//         }
//         .notif-card:hover {
//           box-shadow: 0 10px 15px -3px rgba(0,0,0,0.07), 0 4px 6px -4px rgba(0,0,0,0.04);
//         }
//         .notif-accent {
//           width: 4px;
//           min-height: 100%;
//           flex-shrink: 0;
//           border-radius: 12px 0 0 12px;
//         }
//         .notif-content {
//           flex: 1;
//           padding: 16px 52px 16px 20px;
//           min-width: 0;
//         }
//         .notif-top {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           margin-bottom: 8px;
//         }
//         .notif-badge-wrap {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }
//         .notif-source-icon {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 26px;
//           height: 26px;
//           border-radius: 6px;
//           background: #f1f5f9;
//           color: #475569;
//         }
//         .notif-source {
//           font-size: 11px;
//           font-weight: 700;
//           color: #64748b;
//           text-transform: uppercase;
//           letter-spacing: 0.06em;
//         }
//         .notif-time {
//           font-size: 12px;
//           color: #94a3b8;
//           font-weight: 400;
//           white-space: nowrap;
//         }
//         .notif-title {
//           font-size: 15px;
//           font-weight: 600;
//           color: #1e293b;
//           margin: 0 0 6px 0;
//           line-height: 1.4;
//         }
//         .notif-reason {
//           font-size: 13px;
//           color: #475569;
//           margin: 0 0 10px 0;
//           padding: 8px 12px;
//           background: #fefce8;
//           border-radius: 8px;
//           border-left: 3px solid #eab308;
//           line-height: 1.5;
//         }
//         .notif-reason-label {
//           font-weight: 600;
//           color: #854d0e;
//         }
//         .notif-desc {
//           font-size: 13px;
//           color: #64748b;
//           margin: 0 0 12px 0;
//           line-height: 1.5;
//         }
//         .notif-fields {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 6px;
//           margin-bottom: 14px;
//         }
//         .notif-chip {
//           display: inline-flex;
//           align-items: center;
//           gap: 5px;
//           padding: 4px 10px;
//           font-size: 12px;
//           font-weight: 500;
//           color: #dc2626;
//           background: #fef2f2;
//           border: 1px solid #fecaca;
//           border-radius: 6px;
//         }
//         .notif-chip svg {
//           flex-shrink: 0;
//         }
//         .notif-action {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           padding: 9px 18px;
//           font-size: 13px;
//           font-weight: 600;
//           color: #ffffff;
//           border: none;
//           border-radius: 8px;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }
//         .notif-action:hover {
//           opacity: 0.9;
//           transform: translateY(-1px);
//           box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//         }
//         .notif-dismiss {
//           position: absolute;
//           top: 10px;
//           right: 10px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 30px;
//           height: 30px;
//           border-radius: 8px;
//           border: none;
//           background: transparent;
//           color: #94a3b8;
//           cursor: pointer;
//           transition: all 0.15s ease;
//           flex-shrink: 0;
//         }
//         .notif-dismiss:hover {
//           background: #f1f5f9;
//           color: #475569;
//         }

//         /* ===== STATUS DOTS ===== */
//         .profile-status-dot {
//           width: 8px;
//           height: 8px;
//           border-radius: 50%;
//           display: inline-block;
//           flex-shrink: 0;
//         }
//         .dot-red {
//           background: #ef4444;
//           box-shadow: 0 0 0 2px rgba(239,68,68,0.2);
//           animation: pulse-red 2s infinite;
//         }
//         .dot-amber {
//           background: #f59e0b;
//           box-shadow: 0 0 0 2px rgba(245,158,11,0.2);
//           animation: pulse-amber 2s infinite;
//         }
//         .dot-green {
//           background: #22c55e;
//           box-shadow: 0 0 0 2px rgba(34,197,94,0.2);
//         }
//         @keyframes pulse-red {
//           0%, 100% { box-shadow: 0 0 0 2px rgba(239,68,68,0.2); }
//           50% { box-shadow: 0 0 0 5px rgba(239,68,68,0.05); }
//         }
//         @keyframes pulse-amber {
//           0%, 100% { box-shadow: 0 0 0 2px rgba(245,158,11,0.2); }
//           50% { box-shadow: 0 0 0 5px rgba(245,158,11,0.05); }
//         }

//         /* ===== DARK MODE OVERRIDES ===== */
//         .dark-notif .notif-card {
//           background: #1e293b;
//           border-color: #334155;
//         }
//         .dark-notif .notif-source { color: #94a3b8; }
//         .dark-notif .notif-time { color: #64748b; }
//         .dark-notif .notif-title { color: #f1f5f9; }
//         .dark-notif .notif-desc { color: #94a3b8; }
//         .dark-notif .notif-dismiss:hover { background: #334155; color: #e2e8f0; }
//         .dark-notif .notif-chip {
//           background: rgba(239,68,68,0.1);
//           border-color: rgba(239,68,68,0.2);
//         }
//         .dark-notif .notif-reason {
//           background: rgba(234,179,8,0.1);
//           border-left-color: #eab308;
//         }
//       `}</style>

//       <div className={`flex min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}>
        
//         {/* ==================== SIDEBAR ==================== */}
//         <div className={`w-64 p-5 shadow-lg transition-all duration-300 ${darkMode ? "bg-gray-800 text-white border-r border-gray-700" : "bg-white text-black"}`}>
//           <h2 className="text-2xl font-bold text-blue-500 mb-6">🎓 Student Panel</h2>
//           <ul className="space-y-3">
//             <li onClick={() => setActiveTab("overview")} className={`p-3 rounded-lg cursor-pointer transition ${activeTab === "overview" ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
//               📊 Overview
//             </li>
//             <li onClick={() => { setActiveTab("profile"); setDismissed(false); }} className={`p-3 rounded-lg cursor-pointer transition relative ${activeTab === "profile" ? "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
//               <span className="flex items-center gap-2">
//                 👤 Profile
//                 {isProfileIncomplete && user.approvalStatus && user.approvalStatus !== "Approved" && (
//                   <span className={`profile-status-dot ${user.approvalStatus === "Rejected" ? "dot-red" : "dot-amber"}`} />
//                 )}
//                 {!isProfileIncomplete && user.approvalStatus === "Approved" && (
//                   <span className="profile-status-dot dot-green" />
//                 )}
//               </span>
//             </li>
//             <li onClick={() => { setActiveTab("jobs"); fetchJobs(); }} className={`p-3 rounded-lg cursor-pointer transition ${activeTab === "jobs" ? "bg-blue-500 text-white shadow" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
//               💼 Jobs
//             </li>
//             <li onClick={() => { setActiveTab("applications"); fetchApplications(); }} className={`p-3 rounded-lg cursor-pointer transition ${activeTab === "applications" ? "bg-blue-500 text-white shadow" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
//               📄 Applications
//             </li>
//             <li onClick={() => { setActiveTab("interviews"); fetchInterviews(); }} className={`p-3 rounded-lg cursor-pointer transition ${activeTab === "interviews" ? "bg-blue-500 text-white shadow" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
//               📅 Interviews
//             </li>
//             <li onClick={logout} className={`p-3 rounded-lg cursor-pointer transition ${darkMode ? "text-red-400 hover:bg-red-900/30" : "text-red-500 hover:bg-red-100"}`}>
//               🚪 Logout
//             </li>
//           </ul>
//         </div>

//         {/* ==================== MAIN CONTENT ==================== */}
//         <div className={`flex-1 p-6 ${darkMode ? "dark-notif" : ""}`}>

//           {/* ===== NOTIFICATION: Incomplete Profile ===== */}
//           {!dismissed && isProfileIncomplete && user.approvalStatus && user.approvalStatus !== "Approved" && (
//             <div className="notif-card" style={{ borderLeftColor: user.approvalStatus === "Rejected" ? "#ef4444" : "#f59e0b" }}>
//               <div className="notif-accent" style={{
//                 background: user.approvalStatus === "Rejected"
//                   ? "linear-gradient(180deg, #ef4444, #dc2626)"
//                   : "linear-gradient(180deg, #f59e0b, #d97706)"
//               }} />
//               <div className="notif-content">
//                 <div className="notif-top">
//                   <div className="notif-badge-wrap">
//                     <span className="notif-source-icon">
//                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
//                     </span>
//                     <span className="notif-source">Placement Office</span>
//                   </div>
//                   <span className="notif-time">{formatTimeAgo(user.adminActionDate)}</span>
//                 </div>

//                 <h3 className="notif-title" style={user.approvalStatus === "Rejected" ? { color: "#991b1b" } : {}}>
//                   {user.approvalStatus === "Rejected"
//                     ? "Your profile was reviewed and needs updates"
//                     : "Complete your profile to unlock all features"}
//                 </h3>

//                 {user.adminNotes && (
//                   <p className="notif-reason">
//                     <span className="notif-reason-label">Admin note:</span> "{user.adminNotes}"
//                   </p>
//                 )}

//                 {user.approvalStatus === "Notified" && (
//                   <p className="notif-desc">
//                     Please complete the highlighted fields below and update your profile to continue using the placement services.
//                   </p>
//                 )}

//                 <div className="notif-fields">
//                   {[
//                     { field: "University", val: user.university },
//                     { field: "GPA", val: user.gpa },
//                     { field: "Resume", val: user.resume },
//                     { field: "Phone", val: user.phone },
//                     { field: "Skills", val: user.skills },
//                     { field: "Profile Photo", val: user.profilePic },
//                     { field: "Bio", val: user.bio },
//                   ]
//                     .filter(f => !f.val)
//                     .map(f => (
//                       <span key={f.field} className="notif-chip">
//                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
//                         {f.field}
//                       </span>
//                     ))
//                   }
//                 </div>

//                 <button
//                   onClick={() => { setActiveTab("profile"); setDismissed(true); }}
//                   className="notif-action"
//                   style={{
//                     background: user.approvalStatus === "Rejected"
//                       ? "linear-gradient(135deg, #ef4444, #dc2626)"
//                       : "linear-gradient(135deg, #f59e0b, #d97706)"
//                   }}
//                 >
//                   {user.approvalStatus === "Rejected" ? "Update & Resubmit Profile" : "Go to Profile"}
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
//                 </button>
//               </div>
//               <button onClick={() => setDismissed(true)} className="notif-dismiss" title="Dismiss">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
//               </button>
//             </div>
//           )}

//           {/* ===== NOTIFICATION: Profile Complete ===== */}
//           {!isProfileIncomplete && !dismissed && user.approvalStatus !== "Approved" && (
//             <div className="notif-card" style={{ borderLeftColor: "#10b981" }}>
//               <div className="notif-accent" style={{ background: "linear-gradient(180deg, #10b981, #059669)" }} />
//               <div className="notif-content">
//                 <div className="notif-top">
//                   <div className="notif-badge-wrap">
//                     <span className="notif-source-icon" style={{ background: "#ecfdf5", color: "#059669" }}>
//                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
//                     </span>
//                     <span className="notif-source" style={{ color: "#059669" }}>Placement Office</span>
//                   </div>
//                   <span className="notif-time">{formatTimeAgo(user.adminActionDate)}</span>
//                 </div>
//                 <h3 className="notif-title" style={{ color: "#065f46" }}>Profile looks good!</h3>
//                 <p className="notif-desc">All required fields are complete. Submit your profile for admin review.</p>
//               </div>
//               <button onClick={() => setDismissed(true)} className="notif-dismiss" title="Dismiss">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
//               </button>
//             </div>
//           )}

//           {/* ===== NOTIFICATION: Approved ===== */}
//           {user.approvalStatus === "Approved" && (
//             <div className="notif-card" style={{ borderLeftColor: "#22c55e" }}>
//               <div className="notif-accent" style={{ background: "linear-gradient(180deg, #22c55e, #16a34a)" }} />
//               <div className="notif-content">
//                 <div className="notif-top">
//                   <div className="notif-badge-wrap">
//                     <span className="notif-source-icon" style={{ background: "#f0fdf4", color: "#16a34a" }}>
//                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
//                     </span>
//                     <span className="notif-source" style={{ color: "#16a34a" }}>Placement Office</span>
//                   </div>
//                   <span className="notif-time">{formatTimeAgo(user.adminActionDate)}</span>
//                 </div>
//                 <h3 className="notif-title" style={{ color: "#15803d" }}>Your profile has been approved</h3>
//                 <p className="notif-desc">You can now apply for jobs and participate in campus placements.</p>
//               </div>
//               <button onClick={() => setUser({ ...user, approvalStatus: "" })} className="notif-dismiss" title="Dismiss">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
//               </button>
//             </div>
//           )}

//           {/* ===== WELCOME ===== */}
//           <h1 className="text-3xl font-bold mb-6">
//             Welcome, <span className="text-blue-600">{user.name}</span> 👋
//           </h1>
//           <button onClick={() => setDarkMode(!darkMode)} className="mb-4 px-4 py-2 rounded bg-gray-800 text-white">
//             {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>

//           {/* ===== STATS CARDS ===== */}
//           <div className="grid grid-cols-4 gap-4 mb-6">
//             <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//               <h3 className="text-gray-500">Jobs</h3>
//               <p className="text-2xl font-bold">{jobs.length}</p>
//             </div>
//             <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//               <h3 className="text-gray-500">Applications</h3>
//               <p className="text-2xl font-bold">{applications.length}</p>
//             </div>
//             <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//               <h3 className="text-gray-500">Interviews</h3>
//               <p className="text-2xl font-bold">{interviews.length}</p>
//             </div>
//             <div className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//               <h3 className="text-gray-500">Selected</h3>
//               <p className="text-2xl font-bold text-green-600">{applications.filter(a => a.status === "Selected").length}</p>
//             </div>
//           </div>

//           {/* ===== OVERVIEW TAB ===== */}
//           {activeTab === "overview" && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               <div className={`p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 ${darkMode ? "bg-gray-800 text-white" : "bg-white"}`}>
//                 <h2 className="text-lg font-semibold mb-4 text-indigo-600">📊 Overview Analytics</h2>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <BarChart data={overviewData}>
//                     <XAxis dataKey="name" stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
//                     <YAxis stroke={darkMode ? "#d1d5db" : "#6b7280"} tick={{ fill: darkMode ? "#d1d5db" : "#6b7280" }} />
//                     <Tooltip contentStyle={{ backgroundColor: darkMode ? "#1f2937" : "#fff", borderRadius: "8px", border: "none" }} labelStyle={{ color: darkMode ? "#fff" : "#000" }} itemStyle={{ color: darkMode ? "#fff" : "#000" }} />
//                     <Bar dataKey="count" radius={[10, 10, 0, 0]}>
//                       {overviewData.map((entry, index) => (
//                         <Cell key={index} fill={index === 0 ? "#6366f1" : index === 1 ? "#22c55e" : "#f59e0b"} />
//                       ))}
//                     </Bar>
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//               <div className={`p-6 rounded-2xl shadow-md transition ${darkMode ? "bg-gray-800 text-white" : "bg-white/80 backdrop-blur-lg border-r border-gray-200"}`}>
//                 <h2 className="text-lg font-semibold mb-4">🥧 Application Status</h2>
//                 <ResponsiveContainer width="100%" height={300}>
//                   <PieChart>
//                     <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>
//                       {statusData.map((entry, index) => (
//                         <Cell key={index} fill={entry.name === "Applied" ? "#3b82f6" : entry.name === "Selected" ? "#22c55e" : "#ef4444"} />
//                       ))}
//                     </Pie>
//                     <Tooltip />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>
//           )}

//           {/* ===== PROFILE TAB ===== */}
//           {activeTab === "profile" && (
//             <div className={`p-6 rounded-xl shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
//               <div className="flex items-center gap-4 mb-6">
//                 <img src={user.profilePicUrl || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="profile" className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover" />
//                 <div>
//                   <h2 className="text-xl font-bold">{user.name}</h2>
//                   <p className={darkMode ? "text-gray-300" : "text-gray-500"}>{user.email}</p>
//                   {user.approvalStatus && (
//                     <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold mt-1 ${user.approvalStatus === "Approved" ? "bg-green-100 text-green-700" : user.approvalStatus === "Rejected" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
//                       {user.approvalStatus === "Approved" && "✓ Approved"}
//                       {user.approvalStatus === "Rejected" && "✕ Rejected"}
//                       {user.approvalStatus === "Notified" && "🔔 Notified"}
//                       {user.approvalStatus === "Pending" && "⏳ Pending"}
//                     </span>
//                   )}
//                 </div>
//               </div>
//               <form onSubmit={handleProfileUpdate} className="space-y-3">
//                 <input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} placeholder="Name" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <input value={user.phone || ""} onChange={(e) => setUser({ ...user, phone: e.target.value })} placeholder="Phone" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <input value={user.university || ""} onChange={(e) => setUser({ ...user, university: e.target.value })} placeholder="University" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <input value={user.gpa || ""} onChange={(e) => setUser({ ...user, gpa: e.target.value })} placeholder="GPA" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <input value={user.skills || ""} onChange={(e) => setUser({ ...user, skills: e.target.value })} placeholder="Skills (React, Node, etc)" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <textarea value={user.bio || ""} onChange={(e) => setUser({ ...user, bio: e.target.value })} placeholder="Short Bio" className={`w-full border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">Update Profile</button>
//               </form>
//               <div className="mt-4">
//                 <input type="file" accept="image/*" onChange={(e) => setProfilePic(e.target.files[0])} className={`border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <button type="button" onClick={handleProfilePicUpload} className="bg-purple-600 text-white px-4 py-2 rounded ml-2 hover:bg-purple-700">Upload Photo</button>
//               </div>
//               <form onSubmit={handleResumeUpload} className="mt-4 space-y-2">
//                 <input type="file" onChange={(e) => setResumeFile(e.target.files[0])} className={`border p-2 rounded ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`} />
//                 <button className="bg-green-600 text-white px-4 py-2 rounded ml-2 hover:bg-green-700">Upload Resume</button>
//                 {user.resumeUrl && (
//                   <div className={`mt-4 p-3 rounded border ${darkMode ? "border-gray-600 bg-gray-700" : "border-gray-200 bg-gray-50"}`}>
//                     <p className="font-semibold mb-2">📄 Current Resume:</p>
//                     <a href={user.resumeUrl} target="_blank" rel="noreferrer" className="text-blue-500 underline hover:text-blue-700 break-all">
//                       {user.resume ? user.resume : user.resumeUrl.split("/").pop()}
//                     </a>
//                   </div>
//                 )}
//               </form>
//             </div>
//           )}

//           {/* ===== JOBS TAB ===== */}
//           {activeTab === "jobs" && (
//             <div className="grid gap-4">
//               {jobs.map(job => {
//                 const hasApplied = applications.some(app => app.jobId === job._id);
//                 return (
//                   <div key={job._id} className={`p-5 rounded-xl shadow hover:shadow-lg transition ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
//                     <h3 className="text-xl font-bold">Job Title: {job.title}</h3>
//                     <p className={darkMode ? "text-gray-300" : "text-gray-500"}>Location: {job.location}</p>
//                     <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-sm`}>Company: {job.companyName || "N/A"}</p>
//                     <button disabled={hasApplied} onClick={() => applyJob(job._id)} className={`mt-3 px-4 py-2 rounded text-white ${hasApplied ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}>
//                       {hasApplied ? "Applied" : "Apply"}
//                     </button>
//                   </div>
//                 );
//               })}
//             </div>
//           )}

//           {/* ===== APPLICATIONS TAB ===== */}
//           {activeTab === "applications" && (
//             <div className="grid gap-3">
//               {applications.map(app => (
//                 <div key={app._id} className={`p-4 rounded-xl shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
//                   <p className="font-semibold">Job Title: {app.job}</p>
//                   <p className={darkMode ? "text-gray-300" : "text-gray-500"}>Company: {app.companyName}</p>
//                   <p>Status: <span className="text-blue-500 font-bold">{app.status}</span></p>
//                   {app.appliedAt && <p className="text-xs text-gray-400 mt-1">Applied {formatTimeAgo(app.appliedAt)}</p>}
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* ===== INTERVIEWS TAB ===== */}
//           {activeTab === "interviews" && (
//             <div className="grid gap-3">
//               {interviews.length === 0 && <p className={darkMode ? "text-gray-300" : "text-gray-600"}>No interviews scheduled</p>}
//               {interviews.map(intv => (
//                 <div key={intv._id} className={`p-4 rounded shadow ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
//                   <p className="font-semibold">{intv.jobTitle}</p>
//                   <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Company: {intv.companyName || "N/A"}</p>
//                   <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Interview Date: {formatDateUTC(intv.date)}</p>
//                   <p>Status: <span className="font-bold text-blue-500">{intv.status}</span></p>
//                   {intv.interviewer && <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Interviewer: {intv.interviewer}</p>}
//                   {intv.mode && <p className={darkMode ? "text-gray-300" : "text-gray-600"}>Mode: {intv.mode}</p>}
//                   {intv.link && <p>Link: <a href={intv.link} target="_blank" rel="noreferrer" className="text-blue-400 underline">Join Interview</a></p>}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }




