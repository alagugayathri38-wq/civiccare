import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import CitizenDashboard from "./pages/CitizenDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import RegisterComplaint from "./pages/RegisterComplaint";
import MyComplaints from "./pages/MyComplaints";
import ManageComplaints from "./pages/ManageComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import TrackComplaint from "./pages/TrackComplaint";
import AdminNotifications from "./pages/AdminNotifications";
import CitizenNotifications from "./pages/CitizenNotifications";
import ComplaintHistory from "./pages/ComplaintHistory";
import ComplaintTimeline from "./pages/ComplaintTimeline";
import CitizenComplaintHistory from "./pages/CitizenComplaintHistory";
import Users from "./pages/Users";
import ComplaintAnalytics from "./pages/ComplaintAnalytics";
import Register from "./pages/Register";
import About from "./pages/About";
import Profile from "./pages/Profile";
import AdminComplaintProcessing from "./pages/AdminComplaintProcessing";
import AdminComplaintTimeline from "./pages/AdminComplaintTimeline";



function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={<Login />}
        />

        <Route
    path="/register"
    element={<Register />}
/>

        {/* Citizen */}
        <Route
          path="/citizen"
          element={<CitizenDashboard />}
        />

        <Route
          path="/registerComplaint"
          element={<RegisterComplaint />}
        />

        <Route
          path="/myComplaints"
          element={<MyComplaints />}
        />

        <Route
          path="/citizen/history"
          element={<CitizenComplaintHistory />}
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/complaints"
          element={<ManageComplaints />}
        />

        <Route
          path="/users"
          element={<Users />}
        />

        <Route
          path="/analytics"
          element={<ComplaintAnalytics />}
        />

        {/* Complaint Details */}
        <Route
          path="/complaint/:id"
          element={<ComplaintDetails />}
        />

        {/* Complaint Tracking */}
        <Route
          path="/trackComplaint"
          element={<TrackComplaint />}
        />

       
        

        {/* History */}
        <Route
          path="/history"
          element={<ComplaintHistory />}
        />

        {/* Timeline */}
        <Route
          path="/complaint/:id/timeline"
          element={<ComplaintTimeline />}
        />
        <Route
    path="/about"
    element={<About />}
/>
<Route path="/profile" element={<Profile />} />
<Route
  path="/admin/complaint/:id"
  element={<AdminComplaintProcessing />}
/>
<Route
  path="/admin/notifications"
  element={<AdminNotifications />}
/>

<Route
  path="/citizen/notifications"
  element={<CitizenNotifications />}
/>

<Route
  path="/admin/complaint/:id/timeline"
  element={<AdminComplaintTimeline />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;