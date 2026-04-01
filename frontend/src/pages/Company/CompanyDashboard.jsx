// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import CompanyName from "../Company/CompanyName.jsx";

// // Helper to format date strings
// const formatDate = (dateString) => {
//   if (!dateString) return "";
//   const date = new Date(dateString);
//   return date.toLocaleDateString("en-US", { year: "numeric", month: "2-digit", day: "2-digit" });
// };

// const STATUS_COLORS = {
//   "Under Review": "bg-yellow-100 text-yellow-800",
//   "Shortlisted": "bg-blue-100 text-blue-800",
//   "Interview Scheduled": "bg-purple-100 text-purple-800",
//   "Selected": "bg-green-100 text-green-800",
//   "Rejected": "bg-red-100 text-red-800",
//   "Open": "bg-green-100 text-green-800",
//   "Closed": "bg-gray-100 text-gray-800",
//   "Scheduled": "bg-blue-100 text-blue-800",
//   "Completed": "bg-green-100 text-green-800",
//   "Cancelled": "bg-red-100 text-red-800",
// };

// const Badge = ({ status }) => (
//   <span className={`px-2 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[status] || "bg-gray-100 text-gray-700"}`}>
//     {status}
//   </span>
// );

// const Modal = ({ title, onClose, children }) => (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
//     <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
//       <div className="flex items-center justify-between px-6 py-4 border-b">
//         <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
//         <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">&#x2715;</button>
//       </div>
//       <div className="px-6 py-5">{children}</div>
//     </div>
//   </div>
// );

// export default function CompanyDashboard() {
//   const navigate = useNavigate();

//   // State
//   const [activeTab, setActiveTab] = useState("overview");
//   const [jobs, setJobs] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [interviews, setInterviews] = useState([]);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
  
//   // Modals
//   const [showJobModal, setShowJobModal] = useState(false);
//   const [showInterviewModal, setShowInterviewModal] = useState(false);
//   const [selectedCandidate, setSelectedCandidate] = useState(null);
//   const [filterStatus, setFilterStatus] = useState("All");

//   // Forms
//   const [jobForm, setJobForm] = useState({ 
//   title: "", 
//   department: "", 
//   location: "", 
//   type: "Full-time", 
//   description: "" 
// });

// const [intForm, setIntForm] = useState({ 
//   candidateName: "", 
//   job: "", 
//   date: "", 
//   time: "", 
//   interviewer: "", 
//   mode: "Video Call", 
//   link: "" 
// });
//   const API_URL = "http://localhost:5000/api";

//   // Define navItems inside component
//   const navItems = [
//     { id: "overview", label: "Overview", icon: "🏠" },
//     { id: "jobs", label: "Job Openings", icon: "💼" },
//     { id: "applications", label: "Applications", icon: "📋" },
//     { id: "shortlist", label: "Shortlisted", icon: "⭐" },
//     { id: "interviews", label: "Interviews", icon: "📅" },
//   ];

//   // --- HELPER: GET TOKEN & HEADERS ---
//   const getAuthHeaders = () => {
//     const token = localStorage.getItem("token");
//     return {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${token}`
//     };
//   };

//   // --- DATA FETCHING ---
//   useEffect(() => {
//     const fetchData = async () => {
//       const token = localStorage.getItem("token");
      
//       // 1. Agar token nahi hai, sidha login pe bhejo
//       if (!token) {
//         navigate("/company/login");
//         return;
//       }

//       try {
//         // 2. Fetch Data with Headers
//         const headers = getAuthHeaders();
        
//         const [jobsRes, appsRes, intsRes] = await Promise.all([
//           fetch(`${API_URL}/jobs`, { headers }).then(res => res.json()),
//           fetch(`${API_URL}/applications`, { headers }).then(res => res.json()),
//           fetch(`${API_URL}/interviews`, { headers }).then(res => res.json())
//         ]);

//         // 3. Check if data is valid array (Prevents Crash)
//         if (Array.isArray(jobsRes)) setJobs(jobsRes);
//         if (Array.isArray(appsRes)) setApplications(appsRes);
//         if (Array.isArray(intsRes)) setInterviews(intsRes);

//       } catch (error) {
//         console.error("Failed to fetch data:", error);
//         // Agar error aaye toh login pe redirect karo
//         navigate("/company/login");
//       }
//     };
//     fetchData();
//   }, [navigate]);

//   // --- STATS CALCULATION (Safe) ---
//   const stats = [
//     { label: "Open Positions", value: jobs.filter(j => j.status === "Open").length, icon: "💼", color: "bg-blue-50 border-blue-200" },
//     { label: "Total Applications", value: applications.length, icon: "📋", color: "bg-purple-50 border-purple-200" },
//     { label: "Shortlisted", value: applications.filter(a => a.status === "Shortlisted" || a.status === "Interview Scheduled").length, icon: "⭐", color: "bg-yellow-50 border-yellow-200" },
//     { label: "Selected", value: applications.filter(a => a.status === "Selected").length, icon: "✅", color: "bg-green-50 border-green-200" },
//   ];

//   // --- ACTIONS ---

//   // 1. Post Job
//   async function postJob() {
//     if (!jobForm.title || !jobForm.department) return;
//     try {
//       const res = await fetch(`${API_URL}/jobs`, {
//         method: "POST",
//         headers: getAuthHeaders(),
//         body: JSON.stringify(jobForm)
//       });
//       const newJob = await res.json();
//       if (newJob._id) setJobs(prev => [...prev, newJob]); // Only add if valid
//       setJobForm({ title: "", department: "", location: "", type: "Full-time", description: "" });
//       setShowJobModal(false);
//     } catch (err) {
//       console.error("Error posting job:", err);
//     }
//   }

//   // 2. Update Application Status
//   async function updateStatus(appId, newStatus) {
//     try {
//       await fetch(`${API_URL}/applications/${appId}`, {
//         // method: "PATCH",
//          method: "POST",  // Changed
//         headers: getAuthHeaders(),
//         body: JSON.stringify({ status: newStatus })
//       });
      
//       setApplications(prev => prev.map(a => a._id === appId ? { ...a, status: newStatus } : a));
//       if (selectedCandidate?._id === appId) setSelectedCandidate(prev => ({ ...prev, status: newStatus }));
//     } catch (err) {
//       console.error("Error updating status:", err);
//     }
//   }

//   // 3. Schedule Interview
//   async function scheduleInterview() {
//     if (!intForm.candidateName || !intForm.date) return;
//     const app = applications.find(a => a.name === intForm.candidateName);
    
//     try {
//       const res = await fetch(`${API_URL}/interviews`, {
//         method: "POST",
//         headers: getAuthHeaders(),
//         body: JSON.stringify({ ...intForm, applicationId: app ? app._id : null })
//       });
//       const newInterview = await res.json();
      
//       if (newInterview._id) {
//         setInterviews(prev => [...prev, newInterview]);
//         if (app) {
//           setApplications(prev => prev.map(a => a._id === app._id ? {...a, status: "Interview Scheduled"} : a));
//         }
//       }
      
//       setIntForm({ candidateName: "", job: "", date: "", time: "", interviewer: "", mode: "Video Call", link: "" });
//       setShowInterviewModal(false);
//     } catch (err) {
//       console.error("Error scheduling interview:", err);
//     }
//   }

//   // 4. Toggle Job Status
//   // async function toggleJobStatus(id) {
//   //   try {
//   //     const res = await fetch(`${API_URL}/jobs/${id}/toggle`, {
//   //       method: "PATCH",
//   //       headers: getAuthHeaders()
//   //     });
//   //     const updatedJob = await res.json();
      
//   //     if (updatedJob._id) setJobs(prev => prev.map(j => j._id === id ? updatedJob : j));
//   //   } catch (err) {
//   //     console.error("Error toggling job status:", err);
//   //   }
//   // }

// // ✅ AFTER (POST works with CORS)
// async function toggleJobStatus(id) {
//   try {
//     const res = await fetch(`${API_URL}/jobs/${id}/toggle`, {
//       method: "POST",  // ✅ Changed PATCH to POST
//       headers: getAuthHeaders()
//     });
    
//     if (!res.ok) {
//       const err = await res.json();
//       alert(`Error: ${err.message || err.error}`);
//       return;
//     }
    
//     const updatedJob = await res.json();
//     if (updatedJob._id) {
//       setJobs(prev => prev.map(j => j._id === id ? updatedJob : j));
//     }
//   } catch (err) {
//     console.error("Error toggling job status:", err);
//     alert("Network error. Check console.");
//   }
// }

//   // 5. Update Interview Status
//   async function updateInterviewStatus(id, status) {
//     try {
//       await fetch(`${API_URL}/interviews/${id}`, {
//         method: "PATCH",
//         headers: getAuthHeaders(),
//         body: JSON.stringify({ status })
//       });
//       setInterviews(prev => prev.map(x => x._id === id ? { ...x, status } : x));
//     } catch (err) {
//       console.error("Error updating interview:", err);
//     }
//   }

//   // --- FILTERS ---
//   const filteredApps = filterStatus === "All" ? applications : applications.filter(a => a.status === filterStatus);
//   const shortlisted = applications.filter(a => ["Shortlisted", "Interview Scheduled", "Selected"].includes(a.status));

//   const inputCls = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
//   const labelCls = "block text-xs font-medium text-gray-600 mb-1";
//   const btnPrimary = "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition";
//   const btnSecondary = "bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition";

//   return (
//     <div className="flex h-screen bg-gray-50 font-sans">
//       {/* Sidebar */}
//       <aside className={`${sidebarOpen ? "w-60" : "w-16"} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 shrink-0`}>
//         <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100">
//           <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0">C</div>
//           {sidebarOpen && <CompanyName />}
//         </div>
//         <nav className="flex-1 py-4 space-y-1 px-2">
//           {navItems.map(item => (
//             <button
//               key={item.id}
//               onClick={() => setActiveTab(item.id)}
//               className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
//                 activeTab === item.id ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-600 hover:bg-gray-50"
//               }`}
//             >
//               <span className="text-base shrink-0">{item.icon}</span>
//               {sidebarOpen && <span>{item.label}</span>}
//             </button>
//           ))}
//         </nav>
//         <button onClick={() => setSidebarOpen(o => !o)} className="m-4 text-xs text-gray-400 hover:text-gray-600 text-left">
//           {sidebarOpen ? "◀ Collapse" : "▶"}
//         </button>
//       </aside>

//       {/* Main */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Topbar */}
//         <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
//           <div>
//             <h1 className="text-lg font-semibold text-gray-800">
//               {navItems.find(n => n.id === activeTab)?.icon} {navItems.find(n => n.id === activeTab)?.label}
//             </h1>
//           </div>
//           <div className="flex items-center gap-3">
//             {activeTab === "jobs" && (<button onClick={() => setShowJobModal(true)} className={btnPrimary}>+ Post Job</button>)}
//             {activeTab === "interviews" && (<button onClick={() => setShowInterviewModal(true)} className={btnPrimary}>+ Schedule Interview</button>)}
//             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">HR</div>
//           </div>
//         </header>

//         {/* Content */}
//         <main className="flex-1 overflow-y-auto p-6">
//             {/* OVERVIEW */}
//             {activeTab === "overview" && (
//               <div className="space-y-6">
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//                   {stats.map(s => (
//                     <div key={s.label} className={`border rounded-2xl p-5 ${s.color} flex items-center gap-4`}>
//                       <div className="text-3xl">{s.icon}</div>
//                       <div>
//                         <div className="text-2xl font-bold text-gray-800">{s.value}</div>
//                         <div className="text-xs text-gray-500">{s.label}</div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 {/* Grid for recent activity */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                   <div className="bg-white border border-gray-200 rounded-2xl p-5">
//                     <h2 className="font-semibold text-gray-800 mb-4">Recent Applications</h2>
//                     <div className="space-y-3">
//                       {applications.slice(0, 4).map(a => (
//                         <div key={a._id} className="flex items-center justify-between">
//                           <div>
//                             <p className="text-sm font-medium text-gray-700">{a.name}</p>
//                             <p className="text-xs text-gray-400">{a.job}</p>
//                           </div>
//                           <Badge status={a.status} />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="bg-white border border-gray-200 rounded-2xl p-5">
//                     <h2 className="font-semibold text-gray-800 mb-4">Upcoming Interviews</h2>
//                     <div className="space-y-3">
//                       {interviews.filter(i => i.status === "Scheduled").map(i => (
//                         <div key={i._id} className="flex items-center justify-between">
//                           <div>
//                             <p className="text-sm font-medium text-gray-700">{i.candidateName}</p>
//                             <p className="text-xs text-gray-400">{i.date} at {i.time}</p>
//                           </div>
//                           <span className="text-xs text-purple-600 font-medium bg-purple-50 px-2 py-1 rounded-full">{i.mode}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* JOBS */}
//             {activeTab === "jobs" && (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {jobs.map(j => (
//                   <div key={j._id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition">
//                     <div className="flex items-start justify-between mb-3">
//                       <div>
//                         <h3 className="font-semibold text-gray-800">{j.title}</h3>
//                         <p className="text-xs text-gray-500 mt-0.5">{j.department}</p>
//                       </div>
//                       <Badge status={j.status} />
//                     </div>
//                     <div className="space-y-1 text-xs text-gray-500 mb-4">
//                       <p>📍 {j.location}</p>
//                       <p>📅 Posted: {formatDate(j.posted)}</p>
//                     </div>
//                     <button onClick={() => toggleJobStatus(j._id)} className={`w-full text-xs py-1.5 rounded-lg font-medium transition ${j.status === "Open" ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-green-50 text-green-600 hover:bg-green-100"}`}>
//                       {j.status === "Open" ? "Close Position" : "Reopen Position"}
//                     </button>
//                   </div>
//                 ))}
                
//               </div>
//             )}

//             {/* APPLICATIONS */}
//             {activeTab === "applications" && (
//               <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
//                 <div className="px-5 py-4 border-b flex items-center justify-between">
//                   <h2 className="font-semibold text-gray-800">All Applications ({filteredApps.length})</h2>
//                   <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none">
//                     {["All", "Under Review", "Shortlisted", "Interview Scheduled", "Selected", "Rejected"].map(s => (<option key={s}>{s}</option>))}
//                   </select>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-sm">
//                     <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
//                       <tr>
//                         <th className="px-5 py-3 text-left">Candidate</th>
//                         <th className="px-5 py-3 text-left">Job</th>
//                         <th className="px-5 py-3 text-left">Status</th>
//                         <th className="px-5 py-3 text-left">Action</th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-100">
//                       {filteredApps.map(a => (
//                         <tr key={a._id} className="hover:bg-gray-50">
//                           <td className="px-5 py-3 font-medium text-gray-800">{a.name}</td>
//                           <td className="px-5 py-3 text-gray-600">{a.job}</td>
//                           <td className="px-5 py-3"><Badge status={a.status} /></td>
//                           <td className="px-5 py-3"><button onClick={() => setSelectedCandidate(a)} className="text-blue-600 hover:underline text-xs">View</button></td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* SHORTLIST */}
//             {activeTab === "shortlist" && (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {shortlisted.map(a => (
//                   <div key={a._id} className="bg-white border border-gray-200 rounded-2xl p-5">
//                     <p className="font-semibold">{a.name}</p>
//                     <Badge status={a.status} />
//                     <div className="flex gap-2 mt-3">
//                       <button onClick={() => updateStatus(a._id, "Selected")} className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">Select</button>
//                       <button onClick={() => updateStatus(a._id, "Rejected")} className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded">Reject</button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* INTERVIEWS */}
//             {activeTab === "interviews" && (
//               <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
//                  <table className="w-full text-sm">
//                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
//                      <tr>
//                        <th className="px-5 py-3 text-left">Candidate</th>
//                        <th className="px-5 py-3 text-left">Date</th>
//                        <th className="px-5 py-3 text-left">Status</th>
//                        <th className="px-5 py-3 text-left">Action</th>
//                      </tr>
//                    </thead>
//                    <tbody className="divide-y divide-gray-100">
//                      {interviews.map(i => (
//                        <tr key={i._id}>
//                          <td className="px-5 py-3">{i.candidateName}</td>
//                          <td className="px-5 py-3">{i.date} at {i.time}</td>
//                          <td className="px-5 py-3"><Badge status={i.status} /></td>
//                          <td className="px-5 py-3">
//                            <button onClick={() => updateInterviewStatus(i._id, "Completed")} className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded mr-2">Done</button>
//                          </td>
//                        </tr>
//                      ))}
//                    </tbody>
//                  </table>
//               </div>
//             )}
//         </main>
//       </div>

//       {/* Modals (Kept standard) */}
//       {/* ------------------- POST JOB MODAL ------------------- */}
// {showJobModal && (
//   <Modal title="Post New Job Opening" onClose={() => setShowJobModal(false)}>
//     <div className="space-y-3">
//       {/* Title */}
//       <div>
//         <label className={labelCls}>Job Title *</label>
//         <input
//           className={inputCls}
//           placeholder="e.g. Software Engineer"
//           value={jobForm.title}
//           onChange={e => setJobForm(p => ({ ...p, title: e.target.value }))}
//         />
//       </div>

//       {/* Department */}
//       <div>
//         <label className={labelCls}>Department *</label>
//         <input
//           className={inputCls}
//           placeholder="e.g. Engineering"
//           value={jobForm.department}
//           onChange={e => setJobForm(p => ({ ...p, department: e.target.value }))}
//         />
//       </div>

//       {/* Location */}
//       <div>
//         <label className={labelCls}>Location</label>
//         <input
//           className={inputCls}
//           placeholder="e.g. Remote, New York, London"
//           value={jobForm.location}
//           onChange={e => setJobForm(p => ({ ...p, location: e.target.value }))}
//         />
//       </div>

//       {/* Type (Dropdown) */}
//       <div>
//         <label className={labelCls}>Employment Type</label>
//         <select
//           className={inputCls}
//           value={jobForm.type}
//           onChange={e => setJobForm(p => ({ ...p, type: e.target.value }))}
//         >
//           <option value="Full-time">Full-time</option>
//           <option value="Part-time">Part-time</option>
//           <option value="Internship">Internship</option>
//           <option value="Contract">Contract</option>
//         </select>
//       </div>

//       {/* Description */}
//       <div>
//         <label className={labelCls}>Job Description</label>
//         <textarea
//           className={`${inputCls} resize-none`}
//           rows={3}
//           placeholder="Describe responsibilities, requirements..."
//           value={jobForm.description}
//           onChange={e => setJobForm(p => ({ ...p, description: e.target.value }))}
//         />
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-2 pt-2">
//         <button onClick={postJob} className={btnPrimary}>Post Job</button>
//         <button onClick={() => setShowJobModal(false)} className={btnSecondary}>Cancel</button>
//       </div>
//     </div>
//   </Modal>
// )}

// {/* ------------------- SCHEDULE INTERVIEW MODAL ------------------- */}
// {showInterviewModal && (
//   <Modal title="Schedule Interview" onClose={() => setShowInterviewModal(false)}>
//     <div className="space-y-3">
//       {/* Candidate Name (Select from applications) */}
//       <div>
//         <label className={labelCls}>Candidate *</label>
//         <select
//           className={inputCls}
//           value={intForm.candidateName}
//           onChange={e => setIntForm(p => ({ ...p, candidateName: e.target.value }))}
//         >
//           <option value="">Select candidate</option>
//           {applications.map(a => (
//             <option key={a._id} value={a.name}>{a.name}</option>
//           ))}
//         </select>
//       </div>

//       {/* Job Role */}
//       <div>
//         <label className={labelCls}>Job Role</label>
//         <input
//           className={inputCls}
//           placeholder="e.g. Frontend Developer"
//           value={intForm.job}
//           onChange={e => setIntForm(p => ({ ...p, job: e.target.value }))}
//         />
//       </div>

//       {/* Date & Time Grid */}
//       <div className="grid grid-cols-2 gap-3">
//         <div>
//           <label className={labelCls}>Date *</label>
//           <input
//             type="date"
//             className={inputCls}
//             value={intForm.date}
//             onChange={e => setIntForm(p => ({ ...p, date: e.target.value }))}
//           />
//         </div>
//         <div>
//           <label className={labelCls}>Time</label>
//           <input
//             type="time"
//             className={inputCls}
//             value={intForm.time}
//             onChange={e => setIntForm(p => ({ ...p, time: e.target.value }))}
//           />
//         </div>
//       </div>

//       {/* Interviewer */}
//       <div>
//         <label className={labelCls}>Interviewer</label>
//         <input
//           className={inputCls}
//           placeholder="e.g. Jane Doe (HR Manager)"
//           value={intForm.interviewer}
//           onChange={e => setIntForm(p => ({ ...p, interviewer: e.target.value }))}
//         />
//       </div>

//       {/* Mode (Dropdown) */}
//       <div>
//         <label className={labelCls}>Mode</label>
//         <select
//           className={inputCls}
//           value={intForm.mode}
//           onChange={e => setIntForm(p => ({ ...p, mode: e.target.value }))}
//         >
//           <option value="Video Call">Video Call</option>
//           <option value="In-Person">In-Person</option>
//           <option value="Phone">Phone</option>
//         </select>
//       </div>

//       {/* Meeting Link */}
//       <div>
//         <label className={labelCls}>Meeting Link (optional)</label>
//         <input
//           className={inputCls}
//           placeholder="https://meet.google.com/..."
//           value={intForm.link}
//           onChange={e => setIntForm(p => ({ ...p, link: e.target.value }))}
//         />
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-2 pt-2">
//         <button onClick={scheduleInterview} className={btnPrimary}>Schedule</button>
//         <button onClick={() => setShowInterviewModal(false)} className={btnSecondary}>Cancel</button>
//       </div>
//     </div>
//   </Modal>
// )}
      

//       {selectedCandidate && (
//         <Modal title="Candidate" onClose={() => setSelectedCandidate(null)}>
//           <div className="space-y-2">
//             <h3 className="font-bold text-lg">{selectedCandidate.name}</h3>
//             <p className="text-sm text-gray-500">{selectedCandidate.email}</p>
//             <div className="flex flex-wrap gap-2 mt-4">
//                {["Under Review", "Shortlisted", "Selected", "Rejected"].map(s => (
//                   <button key={s} onClick={() => updateStatus(selectedCandidate._id, s)} className={`text-xs px-3 py-1.5 rounded-full border ${selectedCandidate.status === s ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>{s}</button>
//                ))}
//             </div>
//           </div>
//         </Modal>
//       )}
//     </div>
//   );
// }


import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import CompanyName from "../Company/CompanyName.jsx";

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric"
  });
};

const formatTimeAgo = (dateString) => {
  if (!dateString) return "";
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(dateString);
};

const STATUS_COLORS = {
  "Under Review": "bg-yellow-100 text-yellow-800",
  "Shortlisted": "bg-blue-100 text-blue-800",
  "Interview Scheduled": "bg-purple-100 text-purple-800",
  "Selected": "bg-green-100 text-green-800",
  "Rejected": "bg-red-100 text-red-800",
  "Open": "bg-green-100 text-green-800",
  "Closed": "bg-gray-100 text-gray-800",
  "Scheduled": "bg-blue-100 text-blue-800",
  "Completed": "bg-green-100 text-green-800",
  "Cancelled": "bg-red-100 text-red-800",
};

const Badge = ({ status }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[status] || "bg-gray-100 text-gray-700"}`}>
    {status}
  </span>
);

const Modal = ({ title, onClose, children, size = "max-w-lg" }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
    <div className={`bg-white rounded-2xl shadow-2xl w-full ${size} mx-4 overflow-hidden`} onClick={e => e.stopPropagation()}>
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">&#x2715;</button>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  </div>
);

// ══════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════
function Toast({ toast, onClose }) {
  useEffect(() => {
    if (toast) { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }
  }, [toast, onClose]);
  if (!toast) return null;
  const colors = { success: "bg-green-600", error: "bg-red-600", info: "bg-blue-600", warning: "bg-yellow-500 text-gray-900" };
  const icons = { success: "✓", error: "✕", info: "ℹ", warning: "⚠" };
  return (
    <div className="fixed top-5 right-5 z-[999]" style={{ animation: "slideIn 0.3s ease-out" }}>
      <div className={`${colors[toast.type] || colors.success} text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]`}>
        <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold shrink-0">{icons[toast.type]}</span>
        <span className="text-sm font-medium flex-1">{toast.message}</span>
        <button onClick={onClose} className="text-white/70 hover:text-white text-lg leading-none">&times;</button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// NOTIFICATION ITEM COMPONENT
// ══════════════════════════════════════════
function NotificationItem({ notif, onMarkRead, onViewDetail }) {
  const isApproved = notif.action === "approved";
  const isRejected = notif.action === "rejected";

  return (
    <div
      onClick={() => { if (!notif.read) onMarkRead(notif._id); }}
      className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
        notif.read
          ? "bg-white border-gray-100 hover:bg-gray-50"
          : "bg-blue-50/50 border-blue-200 hover:bg-blue-50 shadow-sm"
      }`}
    >
      {/* Unread dot */}
      {!notif.read && (
        <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-blue-500" />
      )}

      {/* Icon + Title row */}
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
          isApproved ? "bg-green-100" : isRejected ? "bg-red-100" : "bg-gray-100"
        }`}>
          {isApproved ? "✅" : isRejected ? "❌" : "ℹ️"}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-sm font-semibold ${notif.read ? "text-gray-700" : "text-gray-900"}`}>
            {notif.title}
          </h4>
          <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>

          {/* Job title */}
          {notif.jobTitle && (
            <div className="mt-2 inline-flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-lg">
              <span className="text-xs">💼</span>
              <span className="text-xs font-medium text-gray-700">{notif.jobTitle}</span>
            </div>
          )}

          {/* Rejection reason — highlighted box */}
          {isRejected && notif.reason && (
            <div className="mt-2.5 bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-red-600 mb-1">Rejection Reason:</p>
              <p className="text-xs text-red-800 leading-relaxed">"{notif.reason}"</p>
            </div>
          )}

          {/* Approved info */}
          {isApproved && (
            <div className="mt-2.5 bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-xs text-green-800 leading-relaxed">
                🎉 Your job is now <strong>live</strong> on the placement portal. Students can view and apply to it.
              </p>
            </div>
          )}

          {/* Timestamp */}
          <div className="flex items-center gap-3 mt-2.5">
            <span className="text-[11px] text-gray-400">🕐 {formatTimeAgo(notif.createdAt)}</span>
            <span className="text-[11px] text-gray-400">📅 {formatDate(notif.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════
export default function CompanyDashboard() {
  const navigate = useNavigate();

  // State
  const [activeTab, setActiveTab] = useState("overview");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Notifications
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [selectedNotif, setSelectedNotif] = useState(null);

  // Modals
  const [showJobModal, setShowJobModal] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");

  // Toast
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => setToast({ message, type });

  // Forms
  const [jobForm, setJobForm] = useState({ title: "", department: "", location: "", type: "Full-time", description: "" });
  const [intForm, setIntForm] = useState({ candidateName: "", job: "", date: "", time: "", interviewer: "", mode: "Video Call", link: "" });

  const API_URL = "http://localhost:5000/api";

  const navItems = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "jobs", label: "Job Openings", icon: "💼" },
    { id: "applications", label: "Applications", icon: "📋" },
    { id: "shortlist", label: "Shortlisted", icon: "⭐" },
    { id: "interviews", label: "Interviews", icon: "📅" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
  ];

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return { "Content-Type": "application/json", "Authorization": `Bearer ${token}` };
  };

  // ─── FETCH ALL DATA ───
  useEffect(() => {
    // const fetchData = async () => {
    //   const token = localStorage.getItem("token");
    //   if (!token) { navigate("/company/login"); return; }

    //   try {
    //     const headers = getAuthHeaders();
    //     const [jobsRes, appsRes, intsRes, notifsRes, unreadRes] = await Promise.all([
    //       fetch(`${API_URL}/jobs`, { headers }).then(r => r.json()),
    //       fetch(`${API_URL}/applications`, { headers }).then(r => r.json()),
    //       fetch(`${API_URL}/interviews`, { headers }).then(r => r.json()),
    //       fetch(`${API_URL}/notifications`, { headers }).then(r => r.json()),
    //       fetch(`${API_URL}/notifications/unread-count`, { headers }).then(r => r.json()),
    //     ]);

    //     if (Array.isArray(jobsRes)) setJobs(jobsRes);
    //     if (Array.isArray(appsRes)) setApplications(appsRes);
    //     if (Array.isArray(intsRes)) setInterviews(intsRes);
    //     if (Array.isArray(notifsRes)) setNotifications(notifsRes);
    //     if (unreadRes.count !== undefined) setUnreadCount(unreadRes.count);
    //   } catch (error) {
    //     console.error("Failed to fetch data:", error);
    //     navigate("/company/login");
    //   }
    // };
    
    const fetchData = async () => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/company/login"); return; }

    try {
      const headers = getAuthHeaders();
      
      // ✅ Add these logs
      const decoded = JSON.parse(atob(token.split('.')[1]));
      console.log("🔍 Company JWT payload:", decoded);

      const [jobsRes, appsRes, intsRes, notifsRes, unreadRes] = await Promise.all([
        fetch(`${API_URL}/jobs`, { headers }).then(r => r.json()),
        fetch(`${API_URL}/applications`, { headers }).then(r => r.json()),
        fetch(`${API_URL}/interviews`, { headers }).then(r => r.json()),
        fetch(`${API_URL}/notifications`, { headers }).then(r => r.json()),
        fetch(`${API_URL}/notifications/unread-count`, { headers }).then(r => r.json()),
      ]);

      // ✅ Add these logs
      console.log("🔍 Notifications response:", notifsRes);
      console.log("🔍 Unread count response:", unreadRes);

      if (Array.isArray(jobsRes)) setJobs(jobsRes);
      if (Array.isArray(appsRes)) setApplications(appsRes);
      if (Array.isArray(intsRes)) setInterviews(intsRes);
      if (Array.isArray(notifsRes)) setNotifications(notifsRes);
      if (unreadRes.count !== undefined) setUnreadCount(unreadRes.count);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      navigate("/company/login");
    }
  };
    fetchData();
  }, [navigate]);

  // Auto-refresh notifications every 30 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const headers = getAuthHeaders();
        const [notifsRes, unreadRes] = await Promise.all([
          fetch(`${API_URL}/notifications`, { headers }).then(r => r.json()),
          fetch(`${API_URL}/notifications/unread-count`, { headers }).then(r => r.json()),
        ]);
        if (Array.isArray(notifsRes)) setNotifications(notifsRes);
        if (unreadRes.count !== undefined) setUnreadCount(unreadRes.count);
      } catch (e) { /* silent */ }
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // ─── MARK NOTIFICATION AS READ ───
  const markAsRead = async (id) => {
    try {
      await fetch(`${API_URL}/notifications/${id}/read`, {
        method: "PUT", headers: getAuthHeaders()
      });
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (e) { console.error(e); }
  };

  // ─── MARK ALL AS READ ───
  const markAllAsRead = async () => {
    try {
      await fetch(`${API_URL}/notifications/read-all`, {
        method: "PUT", headers: getAuthHeaders()
      });
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
      showToast("All notifications marked as read", "info");
    } catch (e) { console.error(e); }
  };

  // ─── STATS ───
  const stats = [
    { label: "Open Positions", value: jobs.filter(j => j.status === "Open").length, icon: "💼", color: "bg-blue-50 border-blue-200" },
    { label: "Total Applications", value: applications.length, icon: "📋", color: "bg-purple-50 border-purple-200" },
    { label: "Shortlisted", value: applications.filter(a => a.status === "Shortlisted" || a.status === "Interview Scheduled").length, icon: "⭐", color: "bg-yellow-50 border-yellow-200" },
    { label: "Selected", value: applications.filter(a => a.status === "Selected").length, icon: "✅", color: "bg-green-50 border-green-200" },
  ];

  // ─── ACTIONS ───
  async function postJob() {
    if (!jobForm.title || !jobForm.department) { showToast("Please fill in Job Title and Department", "warning"); return; }
    try {
      const res = await fetch(`${API_URL}/jobs`, { method: "POST", headers: getAuthHeaders(), body: JSON.stringify(jobForm) });
      const newJob = await res.json();
      if (newJob._id) {
        setJobs(prev => [...prev, newJob]);
        showToast(`"${jobForm.title}" posted! Pending admin review.`, "success");
      } else { showToast(newJob.error || "Failed to post job", "error"); }
      setJobForm({ title: "", department: "", location: "", type: "Full-time", description: "" });
      setShowJobModal(false);
    } catch (err) { showToast("Network error while posting job", "error"); }
  }

  async function updateStatus(appId, newStatus) {
    try {
      const res = await fetch(`${API_URL}/applications/${appId}`, { method: "POST", headers: getAuthHeaders(), body: JSON.stringify({ status: newStatus }) });
      if (!res.ok) { const err = await res.json(); showToast(err.message || "Failed to update", "error"); return; }
      setApplications(prev => prev.map(a => a._id === appId ? { ...a, status: newStatus } : a));
      if (selectedCandidate?._id === appId) setSelectedCandidate(prev => ({ ...prev, status: newStatus }));
      const msgs = { "Shortlisted": "⭐ Candidate shortlisted", "Interview Scheduled": "📅 Interview scheduled", "Selected": "✅ Candidate selected!", "Rejected": "❌ Candidate rejected", "Under Review": "🔄 Reset to Under Review" };
      showToast(msgs[newStatus] || `Updated to ${newStatus}`, newStatus === "Rejected" ? "error" : "success");
    } catch (err) { showToast("Network error", "error"); }
  }

  async function scheduleInterview() {
    if (!intForm.candidateName || !intForm.date) { showToast("Select candidate and date", "warning"); return; }
    const app = applications.find(a => a.name === intForm.candidateName);
    try {
      const res = await fetch(`${API_URL}/interviews`, { method: "POST", headers: getAuthHeaders(), body: JSON.stringify({ ...intForm, applicationId: app?._id }) });
      const newInt = await res.json();
      if (newInt._id) {
        setInterviews(prev => [...prev, newInt]);
        if (app) setApplications(prev => prev.map(a => a._id === app._id ? { ...a, status: "Interview Scheduled" } : a));
        showToast(`Interview scheduled for ${intForm.candidateName}`, "success");
      } else { showToast(newInt.error || "Failed to schedule", "error"); }
      setIntForm({ candidateName: "", job: "", date: "", time: "", interviewer: "", mode: "Video Call", link: "" });
      setShowInterviewModal(false);
    } catch (err) { showToast("Network error", "error"); }
  }

  async function toggleJobStatus(id) {
    try {
      const res = await fetch(`${API_URL}/jobs/${id}/toggle`, { method: "POST", headers: getAuthHeaders() });
      if (!res.ok) { const err = await res.json(); showToast(`Error: ${err.message || err.error}`, "error"); return; }
      const updated = await res.json();
      if (updated._id) {
        setJobs(prev => prev.map(j => j._id === id ? updated : j));
        showToast(updated.status === "Open" ? `"${updated.title}" reopened` : `"${updated.title}" closed`, updated.status === "Open" ? "success" : "info");
      }
    } catch (err) { showToast("Network error", "error"); }
  }

  async function updateInterviewStatus(id, status) {
    try {
      await fetch(`${API_URL}/interviews/${id}`, { method: "PATCH", headers: getAuthHeaders(), body: JSON.stringify({ status }) });
      setInterviews(prev => prev.map(x => x._id === id ? { ...x, status } : x));
      showToast(`Interview marked as ${status}`, "success");
    } catch (err) { showToast("Failed to update", "error"); }
  }

  const filteredApps = filterStatus === "All" ? applications : applications.filter(a => a.status === filterStatus);
  const shortlisted = applications.filter(a => ["Shortlisted", "Interview Scheduled", "Selected"].includes(a.status));
  const jobNotifs = notifications.filter(n => n.type === "job_approved" || n.type === "job_rejected");
  const unreadNotifs = notifications.filter(n => !n.read);

  const inputCls = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const labelCls = "block text-xs font-medium text-gray-600 mb-1";
  const btnPrimary = "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition";
  const btnSecondary = "bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition";

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* ═══════ SIDEBAR ═══════ */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 shrink-0`}>
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0">C</div>
          {sidebarOpen && <CompanyName />}
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition relative ${
                activeTab === item.id ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-600 hover:bg-gray-50"
              }`}>
              <span className="text-base shrink-0">{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
              {/* Unread badge on sidebar */}
              {item.id === "notifications" && unreadCount > 0 && (
                <span className={`${sidebarOpen ? "ml-auto" : "absolute -top-1 -right-1"} min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1`}>
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>
        <button onClick={() => setSidebarOpen(o => !o)} className="m-4 text-xs text-gray-400 hover:text-gray-600 text-left">
          {sidebarOpen ? "◀ Collapse" : "▶"}
        </button>
      </aside>

      {/* ═══════ MAIN ═══════ */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-gray-800">
              {navItems.find(n => n.id === activeTab)?.icon} {navItems.find(n => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {activeTab === "jobs" && (<button onClick={() => setShowJobModal(true)} className={btnPrimary}>+ Post Job</button>)}
            {activeTab === "interviews" && (<button onClick={() => setShowInterviewModal(true)} className={btnPrimary}>+ Schedule Interview</button>)}

            {/* 🔔 Bell icon — always visible */}
            <button
              onClick={() => setShowNotifPanel(p => !p)}
              className="relative w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition"
            >
              <span className="text-lg">🔔</span>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">HR</div>
          </div>
        </header>

        {/* ═══════ NOTIFICATION DROPDOWN PANEL ═══════ */}
        {showNotifPanel && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setShowNotifPanel(false)} />
            <div className="absolute top-[73px] right-6 z-40 w-[420px] max-h-[500px] bg-white border border-gray-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ animation: "slideIn 0.2s ease-out" }}>
              {/* Header */}
              <div className="px-4 py-3 border-b flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-800">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="text-[10px] font-bold text-white bg-red-500 rounded-full px-2 py-0.5">{unreadCount} new</span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                    Mark all read
                  </button>
                )}
              </div>
              {/* List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {notifications.length === 0 ? (
                  <div className="text-center py-10">
                    <span className="text-3xl">📭</span>
                    <p className="text-sm text-gray-400 mt-2">No notifications yet</p>
                  </div>
                ) : (
                  notifications.slice(0, 10).map(n => (
                    <NotificationItem key={n._id} notif={n} onMarkRead={markAsRead} onViewDetail={setSelectedNotif} />
                  ))
                )}
              </div>
              {/* Footer */}
              {notifications.length > 10 && (
                <div className="px-4 py-2.5 border-t text-center">
                  <button
                    onClick={() => { setActiveTab("notifications"); setShowNotifPanel(false); }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View all {notifications.length} notifications →
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {/* ═══════ CONTENT AREA ═══════ */}
        <main className="flex-1 overflow-y-auto p-6">

          {/* ─── OVERVIEW ─── */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(s => (
                  <div key={s.label} className={`border rounded-2xl p-5 ${s.color} flex items-center gap-4`}>
                    <div className="text-3xl">{s.icon}</div>
                    <div>
                      <div className="text-2xl font-bold text-gray-800">{s.value}</div>
                      <div className="text-xs text-gray-500">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Notifications on Overview */}
              {unreadNotifs.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                      🔔 Recent Notifications
                      <span className="text-[10px] font-bold text-white bg-red-500 rounded-full px-2 py-0.5">{unreadNotifs.length}</span>
                    </h2>
                    <button onClick={() => setActiveTab("notifications")} className="text-xs text-blue-600 hover:underline">View all →</button>
                  </div>
                  <div className="space-y-2">
                    {unreadNotifs.slice(0, 3).map(n => (
                      <NotificationItem key={n._id} notif={n} onMarkRead={markAsRead} />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-5">
                  <h2 className="font-semibold text-gray-800 mb-4">Recent Applications</h2>
                  <div className="space-y-3">
                    {applications.slice(0, 4).map(a => (
                      <div key={a._id} className="flex items-center justify-between">
                        <div><p className="text-sm font-medium text-gray-700">{a.name}</p><p className="text-xs text-gray-400">{a.job}</p></div>
                        <Badge status={a.status} />
                      </div>
                    ))}
                    {applications.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No applications yet</p>}
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl p-5">
                  <h2 className="font-semibold text-gray-800 mb-4">Upcoming Interviews</h2>
                  <div className="space-y-3">
                    {interviews.filter(i => i.status === "Scheduled").map(i => (
                      <div key={i._id} className="flex items-center justify-between">
                        <div><p className="text-sm font-medium text-gray-700">{i.candidateName}</p><p className="text-xs text-gray-400">{i.date} at {i.time}</p></div>
                        <span className="text-xs text-purple-600 font-medium bg-purple-50 px-2 py-1 rounded-full">{i.mode}</span>
                      </div>
                    ))}
                    {interviews.filter(i => i.status === "Scheduled").length === 0 && <p className="text-sm text-gray-400 text-center py-4">No upcoming interviews</p>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── JOBS ─── */}
          {activeTab === "jobs" && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center gap-2">
                <span className="text-sm">ℹ️</span>
                <span className="text-xs text-blue-700">Jobs posted here are sent for <strong>admin review</strong>. You'll be notified once approved or rejected.</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {jobs.map(j => (
                  <div key={j._id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-3">
                      <div><h3 className="font-semibold text-gray-800">{j.title}</h3><p className="text-xs text-gray-500 mt-0.5">{j.department}</p></div>
                      <Badge status={j.status} />
                    </div>
                    <div className="space-y-1 text-xs text-gray-500 mb-4">
                      <p>📍 {j.location}</p>
                      <p>📅 Posted: {formatDate(j.posted)}</p>
                    </div>
                    <button onClick={() => toggleJobStatus(j._id)} className={`w-full text-xs py-1.5 rounded-lg font-medium transition ${j.status === "Open" ? "bg-red-50 text-red-600 hover:bg-red-100" : "bg-green-50 text-green-600 hover:bg-green-100"}`}>
                      {j.status === "Open" ? "Close Position" : "Reopen Position"}
                    </button>
                  </div>
                ))}
                {jobs.length === 0 && (
                  <div className="col-span-full text-center py-16 bg-white rounded-2xl border">
                    <span className="text-4xl">💼</span>
                    <p className="text-gray-400 mt-3">No jobs posted yet</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── APPLICATIONS ─── */}
          {activeTab === "applications" && (
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b flex items-center justify-between">
                <h2 className="font-semibold text-gray-800">All Applications ({filteredApps.length})</h2>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none">
                  {["All", "Under Review", "Shortlisted", "Interview Scheduled", "Selected", "Rejected"].map(s => (<option key={s}>{s}</option>))}
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                    <tr><th className="px-5 py-3 text-left">Candidate</th><th className="px-5 py-3 text-left">Job</th><th className="px-5 py-3 text-left">Status</th><th className="px-5 py-3 text-left">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredApps.map(a => (
                      <tr key={a._id} className="hover:bg-gray-50">
                        <td className="px-5 py-3 font-medium text-gray-800">{a.name}</td>
                        <td className="px-5 py-3 text-gray-600">{a.job}</td>
                        <td className="px-5 py-3"><Badge status={a.status} /></td>
                        <td className="px-5 py-3"><button onClick={() => setSelectedCandidate(a)} className="text-blue-600 hover:underline text-xs">View</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─── SHORTLIST ─── */}
          {activeTab === "shortlist" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {shortlisted.map(a => (
                <div key={a._id} className="bg-white border border-gray-200 rounded-2xl p-5">
                  <p className="font-semibold">{a.name}</p>
                  <div className="mt-1"><Badge status={a.status} /></div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => updateStatus(a._id, "Selected")} className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">Select</button>
                    <button onClick={() => updateStatus(a._id, "Rejected")} className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded">Reject</button>
                  </div>
                </div>
              ))}
              {shortlisted.length === 0 && (
                <div className="col-span-full text-center py-16 bg-white rounded-2xl border">
                  <span className="text-4xl">⭐</span>
                  <p className="text-gray-400 mt-3">No shortlisted candidates</p>
                </div>
              )}
            </div>
          )}

          {/* ─── INTERVIEWS ─── */}
          {activeTab === "interviews" && (
            <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr><th className="px-5 py-3 text-left">Candidate</th><th className="px-5 py-3 text-left">Date</th><th className="px-5 py-3 text-left">Mode</th><th className="px-5 py-3 text-left">Status</th><th className="px-5 py-3 text-left">Action</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {interviews.map(i => (
                    <tr key={i._id}>
                      <td className="px-5 py-3">{i.candidateName}</td>
                      <td className="px-5 py-3">{i.date} at {i.time}</td>
                      <td className="px-5 py-3"><span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">{i.mode}</span></td>
                      <td className="px-5 py-3"><Badge status={i.status} /></td>
                      <td className="px-5 py-3"><button onClick={() => updateInterviewStatus(i._id, "Completed")} className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">Done</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {interviews.length === 0 && (
                <div className="text-center py-16"><span className="text-4xl">📅</span><p className="text-gray-400 mt-3">No interviews scheduled</p></div>
              )}
            </div>
          )}

          {/* ═══════════════════════════════════════════ */}
          {/* ─── NOTIFICATIONS FULL PAGE ─── */}
          {/* ═══════════════════════════════════════════ */}
          {activeTab === "notifications" && (
            <div className="space-y-4">
              {/* Header bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-base font-semibold text-gray-800">All Notifications</h2>
                  {unreadCount > 0 && (
                    <span className="text-[10px] font-bold text-white bg-red-500 rounded-full px-2.5 py-1">{unreadCount} unread</span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button onClick={markAllAsRead} className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    Mark all as read
                  </button>
                )}
              </div>

              {/* Filter tabs */}
              <div className="flex gap-2">
                {["all", "job_approved", "job_rejected"].map(f => (
                  <button key={f} onClick={() => {}} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition ${
                    f === "all" ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}>
                    {f === "all" ? "All" : f === "job_approved" ? "✅ Approved" : "❌ Rejected"}
                    {f === "all" && ` (${notifications.length})`}
                    {f === "job_approved" && ` (${notifications.filter(n => n.type === "job_approved").length})`}
                    {f === "job_rejected" && ` (${notifications.filter(n => n.type === "job_rejected").length})`}
                  </button>
                ))}
              </div>

              {/* Notification list */}
              <div className="space-y-3">
                {notifications.length === 0 ? (
                  <div className="bg-white rounded-2xl border p-16 text-center">
                    <span className="text-5xl">📭</span>
                    <h3 className="text-gray-700 font-semibold mt-4">No notifications</h3>
                    <p className="text-gray-400 text-sm mt-1">When admin approves or rejects your jobs, you'll see updates here.</p>
                  </div>
                ) : (
                  notifications.map(n => (
                    <NotificationItem key={n._id} notif={n} onMarkRead={markAsRead} onViewDetail={setSelectedNotif} />
                  ))
                )}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ═══════ MODALS ═══════ */}

      {/* POST JOB MODAL */}
      {showJobModal && (
        <Modal title="Post New Job Opening" onClose={() => setShowJobModal(false)}>
          <div className="space-y-3">
            <div><label className={labelCls}>Job Title *</label><input className={inputCls} placeholder="e.g. Software Engineer" value={jobForm.title} onChange={e => setJobForm(p => ({ ...p, title: e.target.value }))} /></div>
            <div><label className={labelCls}>Department *</label><input className={inputCls} placeholder="e.g. Engineering" value={jobForm.department} onChange={e => setJobForm(p => ({ ...p, department: e.target.value }))} /></div>
            <div><label className={labelCls}>Location</label><input className={inputCls} placeholder="e.g. Remote, New York" value={jobForm.location} onChange={e => setJobForm(p => ({ ...p, location: e.target.value }))} /></div>
            <div><label className={labelCls}>Employment Type</label><select className={inputCls} value={jobForm.type} onChange={e => setJobForm(p => ({ ...p, type: e.target.value }))}><option value="Full-time">Full-time</option><option value="Part-time">Part-time</option><option value="Internship">Internship</option><option value="Contract">Contract</option></select></div>
            <div><label className={labelCls}>Job Description</label><textarea className={`${inputCls} resize-none`} rows={3} placeholder="Describe responsibilities..." value={jobForm.description} onChange={e => setJobForm(p => ({ ...p, description: e.target.value }))} /></div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
              ⏳ Your job will be reviewed by admin before going live. You'll receive a notification once it's approved or rejected.
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={postJob} className={btnPrimary}>Post Job</button>
              <button onClick={() => setShowJobModal(false)} className={btnSecondary}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {/* SCHEDULE INTERVIEW MODAL */}
      {showInterviewModal && (
        <Modal title="Schedule Interview" onClose={() => setShowInterviewModal(false)}>
          <div className="space-y-3">
            <div><label className={labelCls}>Candidate *</label><select className={inputCls} value={intForm.candidateName} onChange={e => setIntForm(p => ({ ...p, candidateName: e.target.value }))}><option value="">Select candidate</option>{applications.map(a => (<option key={a._id} value={a.name}>{a.name}</option>))}</select></div>
            <div><label className={labelCls}>Job Role</label><input className={inputCls} placeholder="e.g. Frontend Developer" value={intForm.job} onChange={e => setIntForm(p => ({ ...p, job: e.target.value }))} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={labelCls}>Date *</label><input type="date" className={inputCls} value={intForm.date} onChange={e => setIntForm(p => ({ ...p, date: e.target.value }))} /></div>
              <div><label className={labelCls}>Time</label><input type="time" className={inputCls} value={intForm.time} onChange={e => setIntForm(p => ({ ...p, time: e.target.value }))} /></div>
            </div>
            <div><label className={labelCls}>Interviewer</label><input className={inputCls} placeholder="e.g. Jane Doe (HR)" value={intForm.interviewer} onChange={e => setIntForm(p => ({ ...p, interviewer: e.target.value }))} /></div>
            <div><label className={labelCls}>Mode</label><select className={inputCls} value={intForm.mode} onChange={e => setIntForm(p => ({ ...p, mode: e.target.value }))}><option value="Video Call">Video Call</option><option value="In-Person">In-Person</option><option value="Phone">Phone</option></select></div>
            <div><label className={labelCls}>Meeting Link</label><input className={inputCls} placeholder="https://meet.google.com/..." value={intForm.link} onChange={e => setIntForm(p => ({ ...p, link: e.target.value }))} /></div>
            <div className="flex gap-2 pt-2">
              <button onClick={scheduleInterview} className={btnPrimary}>Schedule</button>
              <button onClick={() => setShowInterviewModal(false)} className={btnSecondary}>Cancel</button>
            </div>
          </div>
        </Modal>
      )}

      {/* CANDIDATE VIEW MODAL */}
      {selectedCandidate && (
        <Modal title="Candidate" onClose={() => setSelectedCandidate(null)}>
          <div className="space-y-2">
            <h3 className="font-bold text-lg">{selectedCandidate.name}</h3>
            <p className="text-sm text-gray-500">{selectedCandidate.email}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["Under Review", "Shortlisted", "Selected", "Rejected"].map(s => (
                <button key={s} onClick={() => updateStatus(selectedCandidate._id, s)} className={`text-xs px-3 py-1.5 rounded-full border ${selectedCandidate.status === s ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>{s}</button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* NOTIFICATION DETAIL MODAL */}
      {selectedNotif && (
        <Modal title="Notification Details" onClose={() => setSelectedNotif(null)} size="max-w-md">
          <div className="space-y-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto ${
              selectedNotif.action === "approved" ? "bg-green-100" : "bg-red-100"
            }`}>
              {selectedNotif.action === "approved" ? "✅" : "❌"}
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-800">{selectedNotif.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{selectedNotif.message}</p>
            </div>

            {selectedNotif.jobTitle && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-1">Job Posting</p>
                <p className="font-semibold text-gray-800">💼 {selectedNotif.jobTitle}</p>
              </div>
            )}

            {selectedNotif.action === "approved" && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                <p className="text-sm text-green-800">🎉 Your job is now <strong>live</strong> on the placement portal. Students can view and apply.</p>
              </div>
            )}

            {selectedNotif.action === "rejected" && selectedNotif.reason && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-[10px] font-bold uppercase tracking-wide text-red-500 mb-2">Admin's Rejection Reason:</p>
                <p className="text-sm text-red-800 leading-relaxed italic">"{selectedNotif.reason}"</p>
              </div>
            )}

            <div className="text-center text-xs text-gray-400">
              🕐 {formatTimeAgo(selectedNotif.createdAt)} &nbsp;·&nbsp; 📅 {formatDate(selectedNotif.createdAt)}
            </div>
          </div>
        </Modal>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}