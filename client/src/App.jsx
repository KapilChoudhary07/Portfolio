// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import { useEffect, useRef } from "react";
// import { useLocation } from "react-router-dom";
// import API from "./services/api";

// import Home from "./pages/Home";
// import AdminSkills from "./admin/AdminSkills";
// import About from "./pages/About";
// import Skills from "./pages/Skills";
// import Projects from "./pages/Projects";
// import AdminLayout from "./admin/AdminLayout";
// import Contact from "./pages/Contact";
// import AdminLogin from "./pages/AdminLogin";
// import AdminProjects from "./admin/AdminProjects";
// import Dashboard from "./admin/Dashboard";
// import AdminMessages from "./admin/AdminMessages";
// import AdminAnalytics from "./admin/AdminAnalytics";

// function VisitorTracker() {
//   const location = useLocation();
//   const lastTracked = useRef("");

//   useEffect(() => {
//     const currentPage = location.pathname;

//     // Admin pages track nahi karne
//     if (currentPage.startsWith("/admin")) return;

//     // Same page ko duplicate track nahi karna
//     if (lastTracked.current === currentPage) return;

//     lastTracked.current = currentPage;

//     API.post("/analytics/track", {
//       page: currentPage
//     }).catch((error) => {
//       console.error("Visitor Tracking Error:", error);
//     });

//   }, [location.pathname]);

//   return null;
// }
// function App() {
//   return (
//    <BrowserRouter>
//   <VisitorTracker />

//   <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//   path="/admin/skills"
//   element={
//     localStorage.getItem("adminToken") ? (
//       <AdminSkills />
//     ) : (
//       <Navigate to="/admin/login" replace />
//     )
//   }
// />
// <Route
//   path="/admin/messages"
//   element={
//     localStorage.getItem("adminToken") ? (
//       <AdminMessages />
//     ) : (
//       <Navigate to="/admin/login" replace />
//     )
//   }
// />
//         <Route path="/about" element={<About />} />
//         <Route path="/admin" element={<Dashboard />} />
//         <Route
//   path="/admin"
//   element={
//     localStorage.getItem("adminToken") ? (
//       <Dashboard />
//     ) : (
//       <Navigate to="/admin/login" replace />
//     )
//   }
// />
//         <Route
//           path="/admin/projects"
//           element={
//             localStorage.getItem("adminToken") ? (
//               <AdminProjects />
//             ) : (
//               <Navigate to="/admin/login" replace />
//             )
//           }
//         />
//         <Route
//   path="/admin/analytics"
//   element={
//     localStorage.getItem("adminToken") ? (
//       <AdminAnalytics />
//     ) : (
//       <Navigate to="/admin/login" replace />
//     )
//   }
// />
//         <Route path="/skills" element={<Skills />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route path="/contact" element={<Contact />} />

//         <Route path="/admin/login" element={<AdminLogin />} />
//       <Route
//   path="/admin"
//   element={
//     localStorage.getItem("adminToken") ? (
//       <Dashboard />
//     ) : (
//       <Navigate to="/admin/login" replace />
//     )
//   }
// />
//       </Routes>

//       <Footer />
//     </BrowserRouter>
//   );
// }

// export default App;


import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import { useEffect, useRef } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import API from "./services/api";

// Public Pages
import Home from "./pages/Home";


// Admin Pages
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import AdminProjects from "./admin/AdminProjects";
import AdminSkills from "./admin/AdminSkills";
import AdminMessages from "./admin/AdminMessages";
import AdminAnalytics from "./admin/AdminAnalytics";

// Visitor Tracker
function VisitorTracker() {
  const location = useLocation();
  const lastTracked = useRef("");

  useEffect(() => {
    const currentPage = location.pathname;

    if (currentPage.startsWith("/admin")) return;

    if (lastTracked.current === currentPage) return;

    lastTracked.current = currentPage;

    API.post("/analytics/track", {
      page: currentPage
    }).catch((error) => {
      console.error("Visitor Tracking Error:", error);
    });

  }, [location.pathname]);

  return null;
}

// Main Application
function App() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      <VisitorTracker />

      {!isAdminPage && <Navbar />}

      <Routes>

<Route path="/" element={<Home />} />


        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Protected Admin Layout */}
        <Route
          path="/admin"
          element={
            localStorage.getItem("adminToken") ? (
              <AdminLayout />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        >

          {/* Dashboard Overview */}
          <Route
            index
            element={<Dashboard />}
          />

          {/* Admin Projects */}
          <Route
            path="projects"
            element={<AdminProjects />}
          />

          {/* Admin Skills */}
          <Route
            path="skills"
            element={<AdminSkills />}
          />

          {/* Admin Messages */}
          <Route
            path="messages"
            element={<AdminMessages />}
          />

          {/* Admin Analytics */}
          <Route
            path="analytics"
            element={<AdminAnalytics />}
          />

        </Route>

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

// Browser Router
export default function RootApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}