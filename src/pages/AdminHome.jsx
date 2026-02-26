import { useState } from 'react';
import { Plus, Edit, Trash2, X, BookOpen, CalendarDays, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCourses, deleteCourse, formatTo12Hour } from '../utils';

export default function AdminHome() {
    const navigate = useNavigate();
    const [adminCourses, setAdminCourses] = useState(getCourses());

    // View Course Modal State
    const [viewCourse, setViewCourse] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    // View Students Modal State
    const [viewStudentsCourse, setViewStudentsCourse] = useState(null);
    const [isStudentsModalOpen, setIsStudentsModalOpen] = useState(false);
    const [courseStudents, setCourseStudents] = useState([]);

    const getStudentsForCourse = (courseId) => {
        const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];
        return enrollments.filter(e => e.courseId === courseId);
    };

    const handleViewStudents = (course) => {
        const students = getStudentsForCourse(course.id);
        setCourseStudents(students);
        setViewStudentsCourse(course);
        setIsStudentsModalOpen(true);
    };

    const getEnrollmentCount = (courseId) => {
        const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];
        return enrollments.filter(e => e.courseId === courseId).length;
    };

    const handleView = (course) => {
        setViewCourse(course);
        setIsViewModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this course? This will also remove it from any enrolled students' schedules.")) {
            const updatedCourses = deleteCourse(id);
            setAdminCourses(updatedCourses);
        }
    };

    return (
        <div>
            <div className="card mb-6" style={{ background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)', color: 'white', boxShadow: '0 10px 30px rgba(220, 38, 38, 0.3)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.75rem', margin: 0, marginBottom: '0.5rem' }}>🛡️ Administrator Dashboard</h2>
                        <p style={{ opacity: 0.95, margin: 0 }}>Overview of course offerings and enrollment statistics</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px' }}>
                        <BookOpen size={40} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>📚 Active Courses</h3>
                <button className="btn btn-outline" onClick={() => navigate('/admin/add-course')} style={{ background: 'linear-gradient(135deg, #DC2626, #991B1B)', color: 'white', border: 'none', fontWeight: 600, boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)' }}>
                    <Plus size={18} /> Add Course
                </button>
            </div>

            <div className="card table-container" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.08)', borderRadius: '16px' }}>
                <table className="data-table">
                    <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)' }}>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Course Name</th>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Faculty</th>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Credits</th>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Enrolled</th>
                            <th style={{ textAlign: 'right', color: '#DC2626', fontWeight: 700 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {adminCourses.map(course => (
                            <tr key={course.id} style={{ transition: 'all 0.2s' }}>
                                <td style={{ fontWeight: 600, color: '#1E293B' }}>{course.name}</td>
                                <td>{course.faculty}</td>
                                <td>
                                    <span style={{ background: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)', color: '#DC2626', padding: '0.25rem 0.75rem', borderRadius: '12px', fontWeight: 600, fontSize: '0.875rem' }}>
                                        {course.credits} cr.
                                    </span>
                                </td>
                                <td>
                                    <span style={{ background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)', color: '#1D4ED8', padding: '0.35rem 0.85rem', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                        👥 {getEnrollmentCount(course.id)}
                                    </span>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.5rem', border: 'none', color: '#1D4ED8', background: '#EFF6FF', borderRadius: '8px' }}
                                            onClick={() => handleViewStudents(course)}
                                            title="View Students"
                                        >
                                            <Users size={16} />
                                        </button>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.5rem', border: 'none', background: '#F3F4F6', borderRadius: '8px' }}
                                            onClick={() => handleView(course)}
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            className="btn btn-outline"
                                            style={{ padding: '0.5rem', border: 'none', color: '#DC2626', background: '#FEF2F2', borderRadius: '8px' }}
                                            onClick={() => handleDelete(course.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Course Details Modal */}
            {isViewModalOpen && viewCourse && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '500px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-primary)' }}>
                                <BookOpen size={24} />
                                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Course Details</h3>
                            </div>
                            <button
                                className="btn btn-outline"
                                style={{ padding: '0.2rem', border: 'none' }}
                                onClick={() => setIsViewModalOpen(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ backgroundColor: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                            <h4 style={{ fontSize: '1.125rem', color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>{viewCourse.name}</h4>
                            <p style={{ color: 'var(--color-text-light)', marginBottom: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>Faculty: {viewCourse.faculty}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '0.5rem' }}>
                                <div>
                                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-light)', fontWeight: 600 }}>Credits</span>
                                    <p style={{ fontWeight: 500 }}>{viewCourse.credits} cr.</p>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-light)', fontWeight: 600 }}>Enrolled</span>
                                    <p style={{ fontWeight: 500 }}>{getEnrollmentCount(viewCourse.id)} students</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text)', marginTop: '1rem', backgroundColor: 'white', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                                <CalendarDays size={18} color="var(--color-primary)" />
                                <span style={{ fontWeight: 500 }}>{viewCourse.day}</span>
                                <span style={{ color: 'var(--color-text-light)' }}> • {formatTo12Hour(viewCourse.startTime)} - {formatTo12Hour(viewCourse.endTime)}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button className="btn btn-primary" onClick={() => setIsViewModalOpen(false)}>
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* View Students Modal */}
            {isStudentsModalOpen && viewStudentsCourse && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '700px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-primary)' }}>
                                <Users size={24} />
                                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Enrolled Students - {viewStudentsCourse.name}</h3>
                            </div>
                            <button
                                className="btn btn-outline"
                                style={{ padding: '0.2rem', border: 'none' }}
                                onClick={() => setIsStudentsModalOpen(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="card table-container" style={{ padding: 0 }}>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Student Email</th>
                                        <th>Course Name</th>
                                        <th>Day</th>
                                        <th>Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courseStudents.length > 0 ? (
                                        courseStudents.map((enrollment, idx) => (
                                            <tr key={idx}>
                                                <td>{enrollment.studentEmail}</td>
                                                <td>{enrollment.courseName}</td>
                                                <td>{enrollment.day}</td>
                                                <td>{formatTo12Hour(enrollment.startTime)} - {formatTo12Hour(enrollment.endTime)}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-light)' }}>
                                                No students enrolled in this course yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                            <button className="btn btn-primary" onClick={() => setIsStudentsModalOpen(false)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
