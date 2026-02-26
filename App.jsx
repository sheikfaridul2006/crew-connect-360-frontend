import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import CustomerLogin from './pages/customer/Login';
import CustomerOTP from './pages/customer/OTP';
import CustomerDashboard from './pages/customer/Dashboard';
import WorkerAuth from './pages/worker/Auth';
import WorkerVerification from './pages/worker/Verification';
import WorkerDashboard from './pages/worker/Dashboard';

function App() {
  return (
    <Router>
      <div className="app-wrapper min-h-screen">
        <Routes>
          <Route path="/" element={<Landing />} />

          {/* Customer Routes */}
          <Route path="/customer/login" element={<CustomerLogin />} />
          <Route path="/customer/otp" element={<CustomerOTP />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />

          {/* Worker Routes */}
          <Route path="/worker/auth" element={<WorkerAuth />} />
          <Route path="/worker/verify" element={<WorkerVerification />} />
          <Route path="/worker/dashboard" element={<WorkerDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
