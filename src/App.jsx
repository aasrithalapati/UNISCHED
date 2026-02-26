import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import DashboardHome from './pages/DashboardHome';
import AvailableCourses from './pages/AvailableCourses';
import MyCourses from './pages/MyCourses';
import Timetable from './pages/Timetable';
import AdminHome from './pages/AdminHome';
import AddCourseForm from './pages/AddCourseForm';
import AdminStudents from './pages/AdminStudents';

const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Student Routes */}
        <Route path="/student" element={<PrivateRoute><StudentDashboard /></PrivateRoute>}>
          <Route index element={<DashboardHome />} />
          <Route path="available-courses" element={<AvailableCourses />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="timetable" element={<Timetable />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>}>
          <Route index element={<AdminHome />} />
          <Route path="add-course" element={<AddCourseForm />} />
          <Route path="students" element={<AdminStudents />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
