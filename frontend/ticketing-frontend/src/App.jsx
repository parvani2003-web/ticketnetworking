




// // src/App.jsx
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoginPage from "./pages/LoginPage";
// import SignupPage from "./pages/SignupPage";
// import Dashboard from "./pages/Dashboard";
// import TicketForm from "./pages/TicketForm";
// import TicketList from "./pages/TicketList";
// import TicketDetails from "./pages/TicketDetails";
// import AssignTicket from "./pages/AssignTicket";
// import FeedbackForm from "./pages/FeedbackForm";
// import { useAuth } from "./api/auth";

// export default function App() {
//   const { user } = useAuth();
//   const role = user?.role?.toLowerCase();

//   return (
//     <Router>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/" element={<LoginPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />

//         {/* Customer routes */}
//         {role === "customer" && (
//           <>
//             <Route path="/tickets" element={<TicketList />} />
//             <Route path="/tickets/new" element={<TicketForm />} />
//             <Route path="/tickets/:id" element={<TicketDetails />} />
//             <Route path="/feedback/:ticket_id" element={<FeedbackForm />} />
//             <Route path="*" element={<Navigate to="/tickets" />} />
//           </>
//         )}

//         {/* Agent/Manager routes */}
//         {(role === "agent" || role === "manager") && (
//           <>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/tickets" element={<TicketList />} />
//             <Route path="/tickets/assign/:ticket_id" element={<AssignTicket />} />
//             <Route path="/tickets/:id" element={<TicketDetails />} />
//             <Route path="*" element={<Navigate to="/dashboard" />} />
//           </>
//         )}

//         {/* Unauthenticated fallback */}
//         {!role && <Route path="*" element={<Navigate to="/login" replace />} />}
//       </Routes>
//     </Router>
//   );
// }


import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import TicketForm from "./pages/TicketForm";
import TicketList from "./pages/TicketList";
import TicketDetails from "./pages/TicketDetails";
import AssignTicket from "./pages/AssignTicket";
import FeedbackForm from "./pages/FeedbackForm";
import { useAuth } from "./api/auth";
import ToastContainer from "./components/ToastContainer";

function AnimatedRoutes() {
  const location = useLocation();
  const { user } = useAuth();
  const role = user?.role;

  return (
    <>
      <ToastContainer />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {role === "customer" && (
            <>
              <Route path="/tickets" element={<TicketList />} />
              <Route path="/tickets/new" element={<TicketForm />} />
              <Route path="/tickets/:id" element={<TicketDetails />} />
              <Route path="/feedback/:ticket_id" element={<FeedbackForm />} />
              <Route path="*" element={<Navigate to="/tickets" />} />
            </>
          )}

          {(role === "agent" || role === "manager") && (
            <>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tickets" element={<TicketList />} />
              <Route path="/tickets/assign/:ticket_id" element={<AssignTicket />} />
              <Route path="/tickets/:id" element={<TicketDetails />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </>
          )}

          {!role && <Route path="*" element={<Navigate to="/" />} />}
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}
