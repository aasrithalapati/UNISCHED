import { useState } from 'react';
import { Search, Filter, CalendarDays, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getEnrolledCourses } from './MyCourses';
import { getCourses, formatTo12Hour, hasConflict } from '../utils';

export default function AvailableCourses() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCredit, setFilterCredit] = useState('all');
    const [enrolledCourses, setEnrolledCourses] = useState(getEnrolledCourses());
    const navigate = useNavigate();

    const handleEnroll = (course) => {
        if (enrolledCourses.some(c => c.id === course.id)) {
            alert("You are already enrolled in this course.");
            return;
        }

        if (hasConflict(course, enrolledCourses)) {
            alert("Enrollment denied: Schedule conflict detected. You already have another course at this time.");
            return;
        }

        const updated = [...enrolledCourses, course];
        setEnrolledCourses(updated);

        const enrollments = JSON.parse(localStorage.getItem("enrollments")) || [];
        const currentUserEmail = localStorage.getItem('userEmail') || 'student';

        enrollments.push({
            studentEmail: currentUserEmail,
            courseId: course.id,
            courseName: course.name,
            day: course.day,
            startTime: course.startTime,
            endTime: course.endTime
        });

        localStorage.setItem("enrollments", JSON.stringify(enrollments));
        alert(`Successfully enrolled in ${course.name}`);
    };

    const allCourses = getCourses();
    const available = allCourses.filter(course => !enrolledCourses.find(ec => ec.id === course.id));

    const filteredCourses = available.filter(course => {
        const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) || course.faculty.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterCredit === 'all' || course.credits.toString() === filterCredit;
        return matchesSearch && matchesFilter;
    });

    return (
        <div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', color: 'white', marginBottom: '1.5rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0, marginBottom: '0.5rem' }}>Browse Available Courses</h2>
                        <p style={{ opacity: 0.9, margin: 0 }}>Discover and enroll in courses that match your interests</p>
                    </div>
                    <BookOpen size={48} style={{ opacity: 0.3 }} />
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                    <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-light)' }} />
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Search by course name or faculty..."
                            style={{ paddingLeft: '2.5rem', width: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <Filter size={14} style={{ position: 'absolute', left: '0.6rem', color: 'var(--color-text-light)', pointerEvents: 'none' }} />
                        <select
                            className="btn btn-outline"
                            style={{ padding: '0.2rem 1.5rem 0.2rem 1.75rem', appearance: 'auto', backgroundColor: 'white', cursor: 'pointer', fontSize: '0.8rem', height: '42px', width: '150px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                            value={filterCredit}
                            onChange={(e) => setFilterCredit(e.target.value)}
                        >
                            <option value="all">All Credits</option>
                            <option value="3">3 Credits</option>
                            <option value="4">4 Credits</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="card table-container" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.08)', borderRadius: '16px' }}>
                <table className="data-table">
                    <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #F8FAFC, #EEF2FF)' }}>
                            <th style={{ color: '#667EEA', fontWeight: 700 }}>Course Name</th>
                            <th style={{ color: '#667EEA', fontWeight: 700 }}>Faculty</th>
                            <th style={{ color: '#667EEA', fontWeight: 700 }}>Credits</th>
                            <th style={{ color: '#667EEA', fontWeight: 700 }}>Schedule</th>
                            <th style={{ color: '#667EEA', fontWeight: 700 }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCourses.map(course => (
                            <tr key={course.id} style={{ transition: 'all 0.2s' }}>
                                <td style={{ fontWeight: 600, color: '#1E293B' }}>{course.name}</td>
                                <td>{course.faculty}</td>
                                <td>
                                    <span style={{ background: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)', color: '#667EEA', padding: '0.25rem 0.75rem', borderRadius: '12px', fontWeight: 600, fontSize: '0.875rem' }}>
                                        {course.credits} Credits
                                    </span>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-light)' }}>
                                        <CalendarDays size={16} />
                                        {course.day} • {formatTo12Hour(course.startTime)} - {formatTo12Hour(course.endTime)}
                                    </div>
                                </td>
                                <td>
                                    <button onClick={() => handleEnroll(course)} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', background: 'linear-gradient(135deg, #667EEA, #764BA2)', border: 'none', fontWeight: 600, boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)' }}>
                                        Enroll
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredCourses.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-light)' }}>
                                    <BookOpen size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                                    <p>No courses match your search criteria.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
