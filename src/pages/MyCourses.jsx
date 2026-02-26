import { useState } from 'react';
import { BookOpen, CalendarDays, Trash2 } from 'lucide-react';
import { formatTo12Hour, getCourses } from '../utils';

export const getEnrolledCourses = () => {
    const userEmail = localStorage.getItem('userEmail') || 'student';
    const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
    const allCourses = getCourses();

    const userEnrollments = enrollments.filter(e => e.studentEmail === userEmail);
    return userEnrollments.map(e => allCourses.find(c => c.id === e.courseId)).filter(Boolean);
};

export default function MyCourses() {
    const [courses, setCourses] = useState(getEnrolledCourses());

    const handleDrop = (id) => {
        if (window.confirm("Are you sure you want to drop this course?")) {
            const userEmail = localStorage.getItem('userEmail') || 'student';
            const enrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');

            // Remove from global enrollments
            const updatedEnrollments = enrollments.filter(e => !(e.courseId === id && e.studentEmail === userEmail));
            localStorage.setItem('enrollments', JSON.stringify(updatedEnrollments));

            // Update UI
            setCourses(courses.filter(c => c.id !== id));
        }
    };

    return (
        <div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', color: 'white', marginBottom: '1.5rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0, marginBottom: '0.5rem' }}>My Enrolled Courses</h2>
                        <p style={{ opacity: 0.9, margin: 0 }}>Manage your current semester courses</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '12px' }}>
                        <BookOpen size={32} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
                {courses.map((course, index) => {
                    const cardColors = [
                        { bg: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)', border: '#667EEA', icon: '#667EEA' },
                        { bg: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)', border: '#10B981', icon: '#10B981' },
                        { bg: 'linear-gradient(135deg, #FEF3C7, #FDE68A)', border: '#F59E0B', icon: '#F59E0B' },
                        { bg: 'linear-gradient(135deg, #FCE7F3, #FBCFE8)', border: '#EC4899', icon: '#EC4899' },
                    ];
                    const color = cardColors[index % cardColors.length];
                    
                    return (
                        <div key={course.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', background: color.bg, borderLeft: `4px solid ${color.border}`, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ background: 'white', padding: '0.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                        <BookOpen size={24} color={color.icon} />
                                    </div>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1E293B', margin: 0 }}>{course.name}</h3>
                                </div>
                            </div>

                            <p style={{ color: '#64748B', marginBottom: '0.5rem', fontWeight: 500 }}>👨‍🏫 {course.faculty}</p>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155', marginBottom: '1rem', flexGrow: 1, background: 'white', padding: '0.75rem', borderRadius: '8px' }}>
                                <CalendarDays size={18} color={color.icon} />
                                <span style={{ fontWeight: 500 }}>{course.day} • {formatTo12Hour(course.startTime)} - {formatTo12Hour(course.endTime)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid white', paddingTop: '1rem' }}>
                                <span style={{ fontWeight: 700, color: color.icon, fontSize: '1rem' }}>📚 {course.credits} Credits</span>
                                <button
                                    onClick={() => handleDrop(course.id)}
                                    className="btn btn-outline"
                                    style={{ padding: '0.5rem 1rem', color: '#EF4444', borderColor: '#EF4444', background: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                >
                                    <Trash2 size={16} />
                                    Drop
                                </button>
                            </div>
                        </div>
                    );
                })}
                {courses.length === 0 && (
                    <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, #F8FAFC, #EEF2FF)' }}>
                        <BookOpen size={64} style={{ margin: '0 auto 1rem', opacity: 0.2, color: '#667EEA' }} />
                        <p style={{ color: 'var(--color-text-light)', fontSize: '1.125rem' }}>You have no enrolled courses yet.</p>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>Browse available courses to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
