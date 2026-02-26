import { useState } from 'react';
import { Save, CalendarPlus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { saveCourse } from '../utils';

export default function AddCourseForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        courseName: '',
        facultyName: '',
        credits: '3',
        day: 'Monday',
        startTime: '',
        endTime: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate time
        if (formData.endTime && formData.startTime) {
            const [startHour, startMin] = formData.startTime.split(':').map(Number);
            const [endHour, endMin] = formData.endTime.split(':').map(Number);
            const startMins = startHour * 60 + startMin;
            const endMins = endHour * 60 + endMin;

            if (endMins <= startMins) {
                alert("End time must be after start time");
                return;
            }
        }

        saveCourse({
            name: formData.courseName,
            faculty: formData.facultyName,
            credits: parseInt(formData.credits, 10),
            day: formData.day,
            startTime: formData.startTime,
            endTime: formData.endTime
        });
        alert(`Course "${formData.courseName}" has been successfully added to the schedule!`);
        navigate('/admin');
    };

    return (
        <div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)', color: 'white', marginBottom: '1.5rem', padding: '1.5rem', boxShadow: '0 10px 30px rgba(220, 38, 38, 0.3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '12px' }}>
                        <CalendarPlus size={32} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0, marginBottom: '0.25rem' }}>➕ Add New Course</h2>
                        <p style={{ opacity: 0.9, margin: 0, fontSize: '0.875rem' }}>Create a new course offering for students</p>
                    </div>
                </div>
            </div>

            <div className="card" style={{ maxWidth: '700px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', borderRadius: '16px' }}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="courseName" style={{ fontWeight: 600, color: '#1E293B' }}>📚 Course Name</label>
                        <input
                            type="text"
                            id="courseName"
                            name="courseName"
                            className="form-input"
                            value={formData.courseName}
                            onChange={handleChange}
                            placeholder="e.g. Introduction to Physics"
                            required
                            style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="facultyName" style={{ fontWeight: 600, color: '#1E293B' }}>👨‍🏫 Faculty Name</label>
                            <input
                                type="text"
                                id="facultyName"
                                name="facultyName"
                                className="form-input"
                                value={formData.facultyName}
                                onChange={handleChange}
                                placeholder="e.g. Dr. Albert Einstein"
                                required
                                style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="credits" style={{ fontWeight: 600, color: '#1E293B' }}>🎓 Credits</label>
                            <select
                                id="credits"
                                name="credits"
                                className="form-input"
                                value={formData.credits}
                                onChange={handleChange}
                                required
                                style={{ appearance: 'auto', backgroundColor: 'white', borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                            >
                                <option value="1">1 Credit</option>
                                <option value="2">2 Credits</option>
                                <option value="3">3 Credits</option>
                                <option value="4">4 Credits</option>
                                <option value="5">5 Credits</option>
                            </select>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', marginTop: '1.5rem', borderBottom: '2px solid #FEE2E2', paddingBottom: '0.5rem', color: '#DC2626', fontWeight: 700 }}>📅 Schedule Details</h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="day" style={{ fontWeight: 600, color: '#1E293B' }}>Day of Week</label>
                            <select
                                id="day"
                                name="day"
                                className="form-input"
                                value={formData.day}
                                onChange={handleChange}
                                required
                                style={{ appearance: 'auto', backgroundColor: 'white', borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                            >
                                <option value="Monday">Monday</option>
                                <option value="Tuesday">Tuesday</option>
                                <option value="Wednesday">Wednesday</option>
                                <option value="Thursday">Thursday</option>
                                <option value="Friday">Friday</option>
                                <option value="Mon/Wed">Monday & Wednesday</option>
                                <option value="Tue/Thu">Tuesday & Thursday</option>
                                <option value="Mon-Fri">Monday - Friday</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="startTime" style={{ fontWeight: 600, color: '#1E293B' }}>⏰ Start Time</label>
                            <input
                                type="time"
                                id="startTime"
                                name="startTime"
                                className="form-input"
                                value={formData.startTime}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="endTime" style={{ fontWeight: 600, color: '#1E293B' }}>⏰ End Time</label>
                            <input
                                type="time"
                                id="endTime"
                                name="endTime"
                                className="form-input"
                                value={formData.endTime}
                                onChange={handleChange}
                                required
                                style={{ borderColor: '#E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => navigate('/admin')}
                            style={{ fontWeight: 600 }}
                        >
                            <X size={18} /> Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #DC2626, #991B1B)', border: 'none', fontWeight: 600, boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)' }}>
                            <Save size={18} /> Save Course
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
