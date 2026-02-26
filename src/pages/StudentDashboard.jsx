import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Bookmark, CalendarDays, LogOut, GraduationCap } from 'lucide-react';

export default function StudentDashboard() {
    const navigate = useNavigate();

    return (
        <div className="app-layout">
            {/* Sidebar Navigation */}
            <aside className="sidebar">
                <div className="sidebar-header" style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', padding: '1.5rem', borderBottom: 'none' }}>
                    <GraduationCap size={28} color="white" />
                    <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0 }}>UniSched</h2>
                </div>

                <nav className="sidebar-nav">
                    <NavLink
                        to="/student"
                        end
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/student/available-courses"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <BookOpen size={20} />
                        Available Courses
                    </NavLink>

                    <NavLink
                        to="/student/my-courses"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Bookmark size={20} />
                        My Courses
                    </NavLink>

                    <NavLink
                        to="/student/timetable"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <CalendarDays size={20} />
                        Timetable
                    </NavLink>

                    <div style={{ marginTop: 'auto' }}>
                        <button
                            className="nav-item"
                            style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', display: 'flex' }}
                            onClick={() => {
                                localStorage.removeItem('isLoggedIn');
                                navigate('/login');
                            }}
                        >
                            <LogOut size={20} />
                            Logout
                        </button>
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'linear-gradient(135deg, #FFFFFF, #F8FAFC)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', background: 'linear-gradient(135deg, #6366F1, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Student Portal</h1>
                        <p style={{ color: 'var(--color-text-light)' }}>Academic Year 2026</p>
                    </div>
                </header>

                <Outlet />
            </main>
        </div>
    );
}
