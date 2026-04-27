import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import { Toaster } from "react-hot-toast";
import ScrollTop from "./components/ScrollTop";
import Report from "./pages/Report";
import HelpSupport from "./pages/HelpSupport";
import ServiceDetails from "./pages/ServiceDetails";
import BookingDetails from "./pages/BookingDetails";
import Ai from "./components/Ai";
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./components/Routes/ProtectedRoute";
import AdminRoute from "./components/Routes/AdminRoute";
import AdminCreateService from "./pages/Admin/AdminCreateService";
import AdminAllServices from "./pages/Admin/AdminAllServices";
import AcServices from "./components/homeServices/AcServices";
import ElectricianServices from "./components/homeServices/ElectricianServices";
import Men from "./components/menServices/Men";
import Women from "./components/womenServices/Women";
import Plumber from "./components/homeServices/Plumber";
import HomeCleaning from "./components/homeServices/HomeCleaning";
import SalonCategory from "./components/salon/SaloonCategory";
import HomeInstallationServices from "./components/homeServices/HomeInstallationServices";
import HomeRepairServices from './components/homeServices/HomeRepairServices';
import MoreServices from './pages/MoreServices';
import BookedServices from './pages/BookedServices';
import AddTechnician from "./pages/Admin/AddTechnician";
import AdminTechnicians from "./pages/Admin/AdminTechnicians";
import AdminBookings from "./pages/Admin/AdminBookings";
import AdminCivicIssues from "./pages/Admin/AdminCivicIssues";
import TechnicianRoute from "./components/Routes/TechnicianRoute";
import TechnicianDashboard from "./pages/Technician/TechnicianDashboard";
import TechnicianLogin from "./pages/Technician/TechnicianLogin";

const App = () => {
  return (
    <>
      <Toaster
        position="top-right"
        containerStyle={{ top: 90 }}
        toastOptions={{
          style: {
            background: "#fff",
            color: "#000",
            borderRadius: "12px",
            padding: "14px 18px",
          },
        }}
      />

      <ScrollTop />

      <Routes>
        <Route element={<MainLayout />}>

          {/* Truly Public - sirf yeh do routes bina login ke accessible */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Protected - login required for everything else */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/acservices" element={<ProtectedRoute><AcServices /></ProtectedRoute>} />
          <Route path="/booking-details" element={<ProtectedRoute><BookingDetails /></ProtectedRoute>} />
          <Route path="/electrician" element={<ProtectedRoute><ElectricianServices /></ProtectedRoute>} />
          <Route path="/salooncategory" element={<ProtectedRoute><SalonCategory /></ProtectedRoute>} />
          <Route path="/men" element={<ProtectedRoute><Men /></ProtectedRoute>} />
          <Route path="/women" element={<ProtectedRoute><Women /></ProtectedRoute>} />
          <Route path="/plumber" element={<ProtectedRoute><Plumber /></ProtectedRoute>} />
          <Route path="/homecleaning" element={<ProtectedRoute><HomeCleaning /></ProtectedRoute>} />
          <Route path="/homeinstallation" element={<ProtectedRoute><HomeInstallationServices /></ProtectedRoute>} />
          <Route path="/home-repair-services" element={<ProtectedRoute><HomeRepairServices /></ProtectedRoute>} />
          <Route path="/services" element={<ProtectedRoute><MoreServices /></ProtectedRoute>} />
          <Route path="/help-support" element={<ProtectedRoute><HelpSupport /></ProtectedRoute>} />
          <Route path="/service/:id" element={<ProtectedRoute><ServiceDetails /></ProtectedRoute>} />

          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/dashboard/booked-services" element={<ProtectedRoute><BookedServices /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />

          {/* Admin Only */}
          <Route path="/admin/create-service" element={<AdminRoute><AdminCreateService /></AdminRoute>} />
          <Route path="/admin/services" element={<AdminRoute><AdminAllServices /></AdminRoute>} />
          <Route path="/admin/add-technician" element={<AdminRoute><AddTechnician /></AdminRoute>} />
          <Route path="/admin/technicians" element={<AdminRoute><AdminTechnicians /></AdminRoute>} />
          <Route path="/admin/bookings" element={<AdminRoute><AdminBookings /></AdminRoute>} />
          <Route path="/admin/civic-issues" element={<AdminRoute><AdminCivicIssues /></AdminRoute>} />

          <Route
            path="/technician/dashboard"
            element={
              <TechnicianRoute>
                <TechnicianDashboard />
              </TechnicianRoute>
            }
          />

          <Route path="/technician/login" element={<TechnicianLogin />} />

        </Route>
      </Routes>

      <Ai />
    </>
  );
};

export default App;