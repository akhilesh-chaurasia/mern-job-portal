// // src/pages/HomePage.jsx
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import heroImg from "../assets/hero.jpeg";       // top-left illustration
// import jobsImg from "../assets/job1.jpeg";       // bottom-right illustration
// import "../App.css";
// import "../pages/Student/Student.css";    // corrected CSS path




// export default function HomePage() {
//   const [active, setActive] = useState("home");

//   const panels = [
//     {
//       title: "Student Panel",
//       desc: "Manage profiles, apply to jobs, and track applications.",
//       link: "/login",
//       buttonText: "Login",
//       buttonColor: "bg-blue-600 hover:bg-blue-700",
//     },
//     {
//       title: "Company Panel",
//       desc: "Post jobs, shortlist candidates, and manage recruitment.",
//       link: "/company/login",
//       buttonText: "Login",
//       buttonColor: "bg-blue-600 hover:bg-blue-700",
//     },
//     {
//       title: "Placement Panel",
//       desc: "Coordinate placements, monitor progress, and manage data.",
//       link: "/admin/login",
//       buttonText: "Login",
//       buttonColor: "bg-blue-600 hover:bg-blue-700",
//     },
//   ];

//   return (
//     <div className="font-sans text-gray-800">
//       {/* Hero Section */}
//       <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6">
//         <h2 className="text-4xl md:text-5xl font-bold mb-4">
//           Placement Management System
//         </h2>
//         <p className="max-w-xl text-lg mb-6">
//           Connecting Students, Companies, and Placement Officers in one unified platform.
//         </p>
//         <Link to="/login">
//           <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100">
//             Get Started
//           </button>
//         </Link>
//       </section>

//       {/* Panels Section */}
//       <section className="py-16 px-8 grid md:grid-cols-3 gap-8">
//         {panels.map((panel, index) => (
//           <div
//             key={index}
//             className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition bg-white"
//           >
//             <h3 className="text-xl font-bold mb-2 text-blue-600">
//               {panel.title}
//             </h3>
//             <p className="mb-4 text-gray-600">{panel.desc}</p>
//             <Link to={panel.link}>
//               <div
//                 className={`${panel.buttonColor} text-white px-4 py-2 rounded-lg text-center`}
//               >
//                 {panel.buttonText}
//               </div>
//             </Link>
//           </div>
//         ))}
//       </section>

//       {/* Top Companies Section */}
//       <section className="bg-[#f3f5f9] py-24 px-6">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
//           {/* LEFT SIDE */}
//           <div>
//             <h2 className="text-5xl font-bold text-[#1e3557] leading-tight mb-6">
//               Over 10,000 top <br /> companies join with us
//             </h2>
//             <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
//               Posting now includes out of the box integration with major CRM & accounting and ERP platforms, as well as an open API that allows you to seamlessly integrate with your business systems.
//             </p>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="relative h-[400px] flex items-center justify-center">
//             <div className="absolute w-52 h-52 bg-white rounded-full shadow-xl flex items-center justify-center">
//               <span className="text-2xl font-bold text-blue-700">SAMSUNG</span>
//             </div>
//             <div className="absolute top-4 left-20 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-blue-700">Microsoft</span>
//             </div>
//             <div className="absolute top-10 right-16 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-blue-700">GOOGLE</span>
//             </div>
//             <div className="absolute top-32 right-4 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-pink-700">IBM</span>
//             </div>
//             <div className="absolute bottom-6 left-10 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-blue-700">TCS</span>
//             </div>
//             <div className="absolute bottom-10 right-20 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-blue-700">Infosys</span>
//             </div>
//             <div className="absolute bottom-[-10px] right-0 w-20 h-20 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-red-700">Accenture</span>
//             </div>
//             <div className="absolute bottom-[-20px] left-40 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-pink-700">Wipro</span>
//             </div>
//             <div className="absolute top-40 left-0 w-14 h-14 bg-white rounded-full shadow flex items-center justify-center text-xs">
//               <span className="font-bold text-green-700">SBI</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Image/Text Sections */}
//       <div className="section">
//         <div className="imageWrapper">
//           <img src={heroImg} alt="hero" />
//         </div>
//         <div className="textWrapper">
//           <h2>Find your passion and achieve success</h2>
//           <p>Find a job that suits your interests and talents...</p>
//         </div>
//       </div>

//       <div className="section reverse">
//         <div className="textWrapper">
//           <h2>Millions of jobs, find the one that's right for you</h2>
//           <p>Get your blood tests delivered at home...</p>
//         </div>
//         <div className="imageWrapper">
//           <img src={jobsImg} alt="jobs" />
//         </div>
//       </div>

//       {/* Contact Section */}
//       {/* <section className="py-16 px-8 text-center">
//         <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
//         <p className="text-gray-600">Email: support@placementsys.com</p>
//         <p className="text-gray-600">Phone: +91 9876543210</p>
//       </section> */}
//     </div>
//   );
// }

// src/pages/HomePage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.jpeg";       // top-left illustration
import jobsImg from "../assets/job1.jpeg";       // bottom-right illustration
import "../App.css";
import "../pages/Student/Student.css";    // corrected CSS path

// Reusable Icon Component to avoid external dependencies
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
const [showVideo, setShowVideo] = useState(false);
  const panels = [
    {
      title: "Student Portal",
      desc: "Build your profile, explore opportunities, and land your dream job with personalized recommendations.",
      link: "/login",
      icon: "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5",
      color: "from-blue-500 to-blue-600",
      shadow: "shadow-blue-500/30",
      btnText: "Access Portal"
    },
    {
      title: "Company Portal",
      desc: "Streamline your recruitment process, post openings, and connect with top-tier talent seamlessly.",
      link: "/company/login",
      icon: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21",
      color: "from-purple-500 to-indigo-600",
      shadow: "shadow-purple-500/30",
      btnText: "Start Hiring"
    },
    {
      title: "Placement Cell",
      desc: "Oversee campus drives, analyze placement statistics, and bridge the gap between industry and academia.",
      // link: "/login",
            link: "/admin/login",

      icon: "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605",
      color: "from-teal-500 to-green-600",
      shadow: "shadow-teal-500/30",
      btnText: "Manage Dashboard"
    },
  ];

  const stats = [
    { value: "10K+", label: "Active Students" },
    { value: "500+", label: "Companies" },
    { value: "15K+", label: "Placements" },
    { value: "98%", label: "Satisfaction" },
  ];

  

  return (
    <div className="font-sans text-gray-800 bg-white overflow-x-hidden">
      
      {/* --- NAVIGATION BAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">PlaceHub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Home</a>
              <a href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Features</a>
              <a href="#companies" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Partners</a>
              <Link to="/login">
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-md hover:bg-blue-700 transition transform hover:-translate-y-0.5">
                  Login
                </button>
              </Link>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg absolute w-full">
            <div className="flex flex-col p-4 gap-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
              <a href="#features" className="text-gray-700 hover:text-blue-600">Features</a>
              <Link to="/login" className="bg-blue-600 text-white text-center py-2 rounded-lg font-semibold">Login</Link>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-100/40 rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-purple-100/40 rounded-full blur-3xl transform -translate-x-1/4 translate-y-1/4"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left space-y-6">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm">
              #1 Campus Recruitment Platform
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-blue-800 leading-tight tracking-tight">
              Launch Your <br /> Career Journey
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              A unified ecosystem empowering students, companies, and placement cells to connect, collaborate, and cultivate future success stories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/login">
                <button className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2">
                  Get Started <span>→</span>
                </button>
              </Link>
<button
  onClick={() => setShowVideo(true)}
  className="w-full sm:w-auto px-8 py-3.5 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-center gap-2"
>
  ▶ Watch Demo
</button>
            </div>
          </div>

          {/* Hero Image / Abstract Shape */}
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 transform rotate-3 rounded-3xl opacity-20 blur-2xl"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-2 transform rotate-2 hover:rotate-0 transition-all duration-500 border border-gray-100">
              <img 
                src={heroImg} 
                alt="Student Success" 
                className="w-full h-[400px] object-cover rounded-2xl"
              />
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-gray-50">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl font-bold">✓</div>
                <div>
                  <p className="text-xs text-gray-400">Placement Status</p>
                  <p className="text-sm font-bold text-gray-800">Hired at Google!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-1">
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{stat.value}</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PORTALS SECTION --- */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-2">Portals</h2>
            <h3 className="text-4xl font-bold text-gray-900">Tailored for Every Role</h3>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">Choose your path to begin. Our dedicated portals streamline the experience for every user type.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {panels.map((panel, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-transparent transition-all duration-300 overflow-hidden"
              >
                {/* Hover Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${panel.color} flex items-center justify-center text-white shadow-lg mb-6 transform group-hover:scale-110 transition-transform`}>
                    <Icon path={panel.icon} className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{panel.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">{panel.desc}</p>
                  <Link to={panel.link}>
                    <button className={`w-full py-3 rounded-lg font-semibold text-sm text-white bg-gradient-to-r ${panel.color} shadow-md ${panel.shadow} hover:shadow-lg transition-all transform hover:-translate-y-0.5`}>
                      {panel.btnText}
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COMPANIES SECTION --- */}
{/* --- COMPANIES SECTION (PROFESSIONAL) --- */}
<section id="companies" className="py-24 bg-gray-50 overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">
    
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-3">
        Trusted by Industry Leaders
      </h2>
      <p className="text-gray-500 max-w-2xl mx-auto text-lg">
        Our graduates are building the future at world-class organizations across the globe.
      </p>
    </div>

    {/* Modern Logo Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { name: 'Google', color: '#4285F4' },
        { name: 'Microsoft', color: '#00A4EF' },
        { name: 'Amazon', color: '#FF9900' },
        { name: 'TCS', color: '#EE3326' },
        { name: 'Infosys', color: '#007CC3' },
        { name: 'Samsung', color: '#1428A0' },
        { name: 'IBM', color: '#054ADA' },
        { name: 'Accenture', color: '#A100FF' },
      ].map((company, i) => (
        <div 
          key={i} 
          className="group relative flex items-center justify-center p-2 transition-all duration-300"
        >
          {/* The Card */}
          <div className="relative w-full h-24 bg-white rounded-2xl border border-gray-100 flex items-center justify-center 
                          transition-all duration-500 ease-out 
                          group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-transparent">
            
            {/* Company Logo / Text Placeholder */}
            {/* NOTE: To use real images, replace the <span> below with: <img src={company.imgSrc} className="h-8 object-contain ..." /> */}
            <div className="relative z-10 flex flex-col items-center gap-1">
               <span 
                 className="text-2xl font-extrabold tracking-tight text-gray-300 transition-all duration-300 group-hover:text-gray-800"
                 style={{ fontFamily: "'Segoe UI', Roboto, sans-serif" }} 
               >
                 {company.name}
               </span>
               
               {/* Underline accent that animates on hover */}
               <div 
                 className="h-1 w-0 rounded-full transition-all duration-300 group-hover:w-12"
                 style={{ backgroundColor: company.color }}
               />
            </div>

            {/* Subtle background glow on hover */}
            <div 
               className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
               style={{ backgroundColor: company.color }}
            />
          </div>
          
          {/* Simulating a "Grayscale to Color" effect for text/logos */}
          <style jsx>{`
            div:hover span {
              filter: grayscale(0%) !important;
            }
            div span {
              filter: grayscale(100%);
            }
          `}</style>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* --- FEATURED SECTIONS (Using imported images) --- */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             {/* Decorative elements */}
             <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
             <img src={jobsImg} alt="Jobs" className="relative rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 border-4 border-gray-800" />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">Millions of jobs, find the one that suits you.</h2>
            <p className="text-gray-400 leading-relaxed">
              Whether you are looking for a remote internship or a full-time corporate role, our AI-driven matching engine ensures you find the perfect fit for your skills and aspirations.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Personalized Job Recommendations</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> One-Click Application Process</li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Real-time Application Tracking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-blue-100 mb-10 text-lg max-w-xl mx-auto">
            Join thousands of students and companies who have transformed their recruitment experience.
          </p>
          <Link to="/login">
            <button className="px-10 py-4 bg-white text-blue-700 rounded-xl font-bold text-lg shadow-xl hover:bg-gray-100 transition transform hover:-translate-y-1">
              Create Free Account
            </button>
          </Link>
        </div>
      </section>

      {/* --- FOOTER --- */}
      {/* <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">P</div>
                <span className="text-xl font-bold text-white">PlaceHub</span>
              </div>
              <p className="text-sm">Connecting talent with opportunity. The future of campus recruitment.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Students</h4>
              <ul className="space-y-2 text-sm"><li className="hover:text-white cursor-pointer">Browse Jobs</li><li className="hover:text-white cursor-pointer">Profile Building</li><li className="hover:text-white cursor-pointer">Resources</li></ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">For Companies</h4>
              <ul className="space-y-2 text-sm"><li className="hover:text-white cursor-pointer">Post a Job</li><li className="hover:text-white cursor-pointer">Talent Search</li><li className="hover:text-white cursor-pointer">Branding</li></ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm"><li>support@placehub.com</li><li>+91 9876543210</li></ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-xs">
            © {new Date().getFullYear()} PlaceHub. All rights reserved.
          </div>
        </div>
      </footer> */}


{showVideo && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm p-4">
    <div className="bg-white rounded-xl overflow-hidden w-full max-w-4xl shadow-2xl relative">
      
      {/* Close button */}
      <div className="flex justify-end p-2 bg-gray-100 border-b">
        <button 
          onClick={() => setShowVideo(false)} 
          className="text-gray-500 hover:text-red-500 text-xl font-bold transition"
        >
          ✖
        </button>
      </div>

      {/* Video - Note the URL change */}
      <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          // ❌ Pehle tha: src="https://www.youtube.com/watch?v=fyjyqI2Yvyc"
          // ✅ Sahi hai (embed format with autoplay):
          src="https://www.youtube.com/embed/fyjyqI2Yvyc?autoplay=1" 
          title="Demo Video"
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
    </div>
  </div>
)}

    </div>
);
}