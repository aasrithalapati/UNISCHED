import { getEnrolledCourses } from './MyCourses';
import { formatTo12Hour, toMinutes } from '../utils';

export default function Timetable() {
    const courses = getEnrolledCourses();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    const colors = [
        { bg: '#DBEAFE', border: '#3B82F6' }, // Blue
        { bg: '#D1FAE5', border: '#10B981' }, // Green
        { bg: '#FEF3C7', border: '#F59E0B' }, // Yellow
        { bg: '#EDE9FE', border: '#8B5CF6' }, // Purple
        { bg: '#FCE7F3', border: '#EC4899' }, // Pink
        { bg: '#E0E7FF', border: '#6366F1' }, // Indigo
        { bg: '#FFEDD5', border: '#F97316' }, // Orange
    ];

    const schedule = {
        'Monday': {}, 'Tuesday': {}, 'Wednesday': {}, 'Thursday': {}, 'Friday': {}
    };

    const courseTimes = new Set([
        '08:00', '09:00', '10:00', '11:00',
        '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
    ]);

    courses.forEach(course => {
        let targetDays = [];
        if (course.day === 'Mon-Fri') {
            targetDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        } else {
            if (course.day.includes('Mon')) targetDays.push('Monday');
            if (course.day.includes('Tue')) targetDays.push('Tuesday');
            if (course.day.includes('Wed')) targetDays.push('Wednesday');
            if (course.day.includes('Thu')) targetDays.push('Thursday');
            if (course.day.includes('Fri')) targetDays.push('Friday');
        }

        // Check if there is already a course here (for overlap visual aid if needed later)
        courseTimes.add(course.startTime);

        targetDays.forEach(day => {
            schedule[day][course.startTime] = {
                id: course.id,
                name: course.name,
                duration: `${formatTo12Hour(course.startTime)} - ${formatTo12Hour(course.endTime)}`
            };
        });
    });

    const times = Array.from(courseTimes).sort((a, b) => toMinutes(a) - toMinutes(b));

    const getEvent = (day, time) => {
        return schedule[day] && schedule[day][time] ? schedule[day][time] : null;
    };

    return (
        <div>
            <div className="card" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)', color: 'white', marginBottom: '1.5rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0, marginBottom: '0.5rem' }}>📅 Weekly Timetable</h2>
                        <p style={{ opacity: 0.9, margin: 0 }}>Your complete schedule at a glance</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{courses.length}</span>
                        <span style={{ fontSize: '0.875rem' }}>Courses</span>
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'auto', maxHeight: 'calc(100vh - 180px)', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', borderRadius: '16px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px', tableLayout: 'fixed' }}>
                    <thead>
                        <tr>
                            <th style={{ width: '80px', padding: '0.75rem', borderRight: '2px solid #E2E8F0', borderBottom: '2px solid #E2E8F0', background: 'linear-gradient(135deg, #667EEA, #764BA2)', color: 'white', position: 'sticky', top: 0, left: 0, zIndex: 10, fontSize: '0.75rem', fontWeight: 700 }}>⏰ Time</th>
                            {days.map(day => (
                                <th key={day} style={{ padding: '0.75rem', borderBottom: '2px solid #E2E8F0', borderRight: '2px solid #E2E8F0', background: 'linear-gradient(135deg, #F8FAFC, #EEF2FF)', textAlign: 'center', fontWeight: 700, fontSize: '0.875rem', color: '#667EEA' }}>
                                    {day}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {times.map((time, index) => (
                            <tr key={index} style={{ height: '50px' }}>
                                <td style={{ padding: '0.5rem', borderRight: '2px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', fontWeight: 700, fontSize: '0.75rem', color: '#667EEA', textAlign: 'center', background: 'linear-gradient(135deg, #FAFAFA, #F3F4F6)', position: 'sticky', left: 0 }}>
                                    {formatTo12Hour(time)}
                                </td>
                                {days.map(day => {
                                    const event = getEvent(day, time);
                                    if (event) {
                                        const color = colors[event.id % colors.length];
                                        return (
                                            <td key={`${day}-${time}`} style={{ padding: '0.25rem', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', verticalAlign: 'top' }}>
                                                <div style={{ background: `linear-gradient(135deg, ${color.bg}, ${color.bg}dd)`, borderLeft: `4px solid ${color.border}`, borderRadius: '8px', padding: '0.5rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                                                    <p style={{ fontWeight: 700, color: '#1E293B', margin: 0, fontSize: '0.8rem', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>📚 {event.name}</p>
                                                    <span style={{ fontSize: '0.7rem', color: '#64748B', display: 'block', marginTop: '0.25rem', fontWeight: 600 }}>{event.duration}</span>
                                                </div>
                                            </td>
                                        );
                                    }
                                    return <td key={`${day}-${time}`} style={{ padding: '0.25rem', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', background: '#FAFAFA' }}></td>;
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
