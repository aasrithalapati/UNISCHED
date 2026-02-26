import { BookOpen, Bookmark, GraduationCap } from 'lucide-react';
import { getCourses } from '../utils';
import { getEnrolledCourses } from './MyCourses';

export default function DashboardHome() {
    const currentUser = JSON.parse(localStorage.getItem('uniSchedCurrentUser') || '{"name": "Student"}');

    const enrolledCourses = getEnrolledCourses();
    const allCourses = getCourses();
    const availableCoursesCount = allCourses.filter(course => !enrolledCourses.find(ec => ec.id === course.id)).length;
    const totalCredits = enrolledCourses.reduce((sum, course) => sum + course.credits, 0);

    return (
        <div>
            <div className="card mb-6" style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #EC4899)', color: 'white', boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)' }}>
                <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Welcome back, {currentUser.name}! 👋</h2>
                <p style={{ opacity: 0.95 }}>You have successfully registered for the spring semester. Review your schedule or browse available courses.</p>
            </div>

            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Overview</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #6366F1' }}>
                    <div style={{ background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#6366F1' }}>
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>Available Courses</p>
                        <h4 style={{ fontSize: '1.5rem', margin: 0, color: '#6366F1' }}>{availableCoursesCount}</h4>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #10B981' }}>
                    <div style={{ background: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#10B981' }}>
                        <Bookmark size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>Enrolled Courses</p>
                        <h4 style={{ fontSize: '1.5rem', margin: 0, color: '#10B981' }}>{enrolledCourses.length}</h4>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #F59E0B' }}>
                    <div style={{ background: 'linear-gradient(135deg, #FEF3C7, #FDE68A)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#F59E0B' }}>
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>Total Credits</p>
                        <h4 style={{ fontSize: '1.5rem', margin: 0, color: '#F59E0B' }}>{totalCredits}</h4>
                    </div>
                </div>
            </div>
        </div>
    );
}
