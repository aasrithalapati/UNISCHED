import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Users, CalendarPlus, LogOut, Shield } from 'lucide-react';

export default function AdminDashboard() {
    const navigate = useNavigate();

    return (
        <div className="app-layout">
            {/* Sidebar Navigation */}
            <aside className="sidebar">
                <div className="sidebar-header" style={{ background: 'linear-gradient(135deg, #DC2626, #991B1B)', padding: '1.5rem', borderBottom: 'none' }}>
                    <Shield size={28} color="white" />
                    <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0 }}>Admin Portal</h2>
                </div>

                <nav className="sidebar-nav">
                    <NavLink
                        to="/admin"
                        end
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <BookOpen size={20} />
                        Manage Courses
                    </NavLink>

                    <NavLink
                        to="/admin/add-course"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <CalendarPlus size={20} />
                        Add Course
                    </NavLink>

                    <NavLink
                        to="/admin/students"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Users size={20} />
                        View Students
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
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'linear-gradient(135deg, #FFFFFF, #FEF2F2)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', borderLeft: '4px solid #DC2626' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', background: 'linear-gradient(135deg, #DC2626, #991B1B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 700 }}>University Administration</h1>
                        <p style={{ color: 'var(--color-text-light)' }}>Manage courses and student schedules</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/admin/add-course')} style={{ background: 'linear-gradient(135deg, #DC2626, #991B1B)', border: 'none', fontWeight: 600, boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)' }}>
                        <CalendarPlus size={18} />
                        Add Course
                    </button>
                </header>

                <Outlet />
            </main>
        </div>
    );
}
