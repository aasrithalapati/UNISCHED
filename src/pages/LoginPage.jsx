import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Errors
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState('');

    const validate = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Invalid email address";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormError('');
        setFormSuccess('');

        if (!validate()) return;

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);

        if (!user) {
            setFormError("User not registered");
            return;
        }

        if (user.password !== password) {
            setFormError("Incorrect password");
            return;
        }

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("uniSchedCurrentUser", JSON.stringify(user));

        if (email === 'admin@college.edu') {
            localStorage.setItem("userRole", "admin");
            navigate('/admin');
        } else {
            localStorage.setItem("userRole", "student");
            navigate('/student'); // Redirect to Dashboard
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 50%, #F093FB 100%)' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
                <div className="flex flex-col items-center mb-6">
                    <div style={{ background: 'linear-gradient(135deg, #667EEA, #764BA2)', color: 'white', padding: '1.25rem', borderRadius: '50%', marginBottom: '1rem', boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)' }}>
                        <BookOpen size={48} strokeWidth={2.5} />
                    </div>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', background: 'linear-gradient(135deg, #667EEA, #764BA2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 700 }}>Welcome Back</h2>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '0.875rem' }}>Sign in to your account</p>
                </div>

                {formError && (
                    <div style={{ color: '#dc2626', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.875rem', textAlign: 'center', backgroundColor: '#fee2e2' }}>
                        {formError}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group mb-4">
                        <label className="form-label" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        {errors.email && <div style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.email}</div>}
                    </div>
                    <div className="form-group mb-6">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {errors.password && <div style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.password}</div>}
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem', background: 'linear-gradient(135deg, #667EEA, #764BA2)', border: 'none', padding: '0.75rem', fontWeight: 600, fontSize: '1rem' }}>
                        Login
                    </button>

                    <div style={{ textAlign: 'center', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                        <Link to="/forgot-password" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Forgot Password?</Link>
                    </div>
                </form>

                <div style={{ textAlign: 'center', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--color-text-light)' }}>
                        Don't have an account?
                    </span>{' '}
                    <Link to="/register" style={{ fontWeight: 500, color: 'var(--color-primary)', textDecoration: 'none' }}>
                        Register
                    </Link>
                </div>
            </div>
        </div>
    );
}
