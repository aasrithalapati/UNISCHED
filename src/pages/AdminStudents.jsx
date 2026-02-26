import { useState, useEffect } from 'react';
import { Users, BookOpen } from 'lucide-react';

export default function AdminStudents() {
    const [students, setStudents] = useState([]);
    const [enrollments, setEnrollments] = useState([]);

    useEffect(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const studentUsers = users.filter(u => u.email !== 'admin@college.edu' && u.email.endsWith('@college.edu'));
        setStudents(studentUsers);

        const allEnrollments = JSON.parse(localStorage.getItem('enrollments') || '[]');
        setEnrollments(allEnrollments);
    }, []);

    const getStudentEnrollmentCount = (email) => {
        return enrollments.filter(e => e.studentEmail === email).length;
    };

    return (
        <div>
            <div className="card mb-6" style={{ background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)', color: 'white', boxShadow: '0 10px 30px rgba(220, 38, 38, 0.3)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.75rem', margin: 0, marginBottom: '0.5rem' }}>👥 Registered Students</h2>
                        <p style={{ opacity: 0.95, margin: 0 }}>View all registered students and their enrollment status</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={32} />
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{students.length}</div>
                            <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Students</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card table-container" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.08)', borderRadius: '16px' }}>
                <table className="data-table">
                    <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)' }}>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Name</th>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Email</th>
                            <th style={{ color: '#DC2626', fontWeight: 700 }}>Enrolled Courses</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map((student, idx) => (
                                <tr key={idx} style={{ transition: 'all 0.2s' }}>
                                    <td style={{ fontWeight: 600, color: '#1E293B' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #DC2626, #991B1B)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem' }}>
                                                {student.name.charAt(0).toUpperCase()}
                                            </div>
                                            {student.name}
                                        </div>
                                    </td>
                                    <td style={{ color: '#64748B' }}>{student.email}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)', color: '#1D4ED8', padding: '0.35rem 0.85rem', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                                <BookOpen size={16} />
                                                {getStudentEnrollmentCount(student.email)} Courses
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>
                                    <Users size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                                    <p>No students registered yet.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
