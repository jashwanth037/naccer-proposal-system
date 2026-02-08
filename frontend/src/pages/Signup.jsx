import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [institution, setInstitution] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        setIsVisible(true);
    }, []);

    useEffect(() => {
        // Calculate password strength
        let strength = 0;
        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        setPasswordStrength(strength);
    }, [password]);

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await fetch('http://localhost:8000/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    password,
                    full_name: fullName,
                    institution,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('Account created successfully! Redirecting to login...');
                setTimeout(() => navigate('/login'), 2000);
            } else {
                if (Array.isArray(data.detail)) {
                    const messages = data.detail.map(err => err.msg || JSON.stringify(err)).join(', ');
                    setError(messages);
                } else if (typeof data.detail === 'string') {
                    setError(data.detail);
                } else {
                    setError('Signup failed');
                }
            }
        } catch (err) {
            setError('Signup failed');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = (fieldName) => ({
        width: '100%',
        padding: '0.875rem 1.25rem',
        background: 'rgba(255, 255, 255, 0.05)',
        border: `2px solid ${focusedField === fieldName ? 'rgba(96, 165, 250, 0.6)' : 'rgba(255, 255, 255, 0.1)'}`,
        borderRadius: '12px',
        color: 'white',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.3s ease',
        boxShadow: focusedField === fieldName ? '0 0 20px rgba(96, 165, 250, 0.2)' : 'none'
    });

    const getStrengthColor = () => {
        if (passwordStrength <= 1) return '#ef4444';
        if (passwordStrength <= 2) return '#f59e0b';
        if (passwordStrength <= 3) return '#eab308';
        return '#10b981';
    };

    const getStrengthText = () => {
        if (passwordStrength <= 1) return 'Weak';
        if (passwordStrength <= 2) return 'Fair';
        if (passwordStrength <= 3) return 'Good';
        return 'Strong';
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Orbs */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                {[...Array(10)].map((_, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            width: `${Math.random() * 400 + 200}px`,
                            height: `${Math.random() * 400 + 200}px`,
                            borderRadius: '50%',
                            background: `radial-gradient(circle, ${['rgba(99, 102, 241, 0.15)', 'rgba(139, 92, 246, 0.12)', 'rgba(59, 130, 246, 0.1)', 'rgba(16, 185, 129, 0.08)'][i % 4]
                                }, transparent 70%)`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `float ${15 + Math.random() * 20}s ease-in-out infinite`,
                            animationDelay: `${-Math.random() * 20}s`
                        }}
                    />
                ))}
            </div>

            {/* Signup Card */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '28px',
                padding: '2.5rem',
                width: '100%',
                maxWidth: '480px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out',
                position: 'relative',
                zIndex: 10
            }}>
                {/* Logo & Header */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <div style={{
                            width: '65px',
                            height: '65px',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            borderRadius: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.75rem',
                            margin: '0 auto 1.25rem',
                            boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05) rotate(-5deg)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}>
                            🚀
                        </div>
                    </Link>
                    <h1 style={{
                        fontSize: '1.875rem',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, #fff, #10b981)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                        Create Account
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>
                        Join NaCCER's R&D evaluation platform
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: '#fca5a5',
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        marginBottom: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        animation: 'slideInUp 0.3s ease-out'
                    }}>
                        <span style={{ fontSize: '1.25rem' }}>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {/* Success Message */}
                {success && (
                    <div style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: '#6ee7b7',
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        marginBottom: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        animation: 'slideInUp 0.3s ease-out'
                    }}>
                        <span style={{ fontSize: '1.25rem' }}>✅</span>
                        <span>{success}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Full Name */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#94a3b8',
                            marginBottom: '0.625rem'
                        }}>
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            onFocus={() => setFocusedField('fullName')}
                            onBlur={() => setFocusedField(null)}
                            style={inputStyle('fullName')}
                            placeholder="John Doe"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#94a3b8',
                            marginBottom: '0.625rem'
                        }}>
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setFocusedField('email')}
                            onBlur={() => setFocusedField(null)}
                            style={inputStyle('email')}
                            placeholder="you@institution.edu"
                            required
                        />
                    </div>

                    {/* Institution */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#94a3b8',
                            marginBottom: '0.625rem'
                        }}>
                            Institution <span style={{ color: '#64748b', fontWeight: '400' }}>(optional)</span>
                        </label>
                        <input
                            type="text"
                            value={institution}
                            onChange={(e) => setInstitution(e.target.value)}
                            onFocus={() => setFocusedField('institution')}
                            onBlur={() => setFocusedField(null)}
                            style={inputStyle('institution')}
                            placeholder="University / Research Center"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label style={{
                            display: 'block',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#94a3b8',
                            marginBottom: '0.625rem'
                        }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onFocus={() => setFocusedField('password')}
                            onBlur={() => setFocusedField(null)}
                            style={inputStyle('password')}
                            placeholder="••••••••"
                            required
                        />
                        {/* Password Strength Indicator */}
                        {password && (
                            <div style={{ marginTop: '0.75rem' }}>
                                <div style={{
                                    display: 'flex',
                                    gap: '4px',
                                    marginBottom: '0.5rem'
                                }}>
                                    {[1, 2, 3, 4, 5].map((level) => (
                                        <div
                                            key={level}
                                            style={{
                                                flex: 1,
                                                height: '4px',
                                                borderRadius: '2px',
                                                background: level <= passwordStrength ? getStrengthColor() : 'rgba(255, 255, 255, 0.1)',
                                                transition: 'all 0.3s ease'
                                            }}
                                        />
                                    ))}
                                </div>
                                <p style={{
                                    color: getStrengthColor(),
                                    fontSize: '0.75rem',
                                    fontWeight: '600',
                                    margin: 0
                                }}>
                                    {getStrengthText()}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            background: loading ? 'rgba(16, 185, 129, 0.5)' : 'linear-gradient(135deg, #10b981, #059669)',
                            color: 'white',
                            padding: '1rem',
                            borderRadius: '12px',
                            border: 'none',
                            fontWeight: '700',
                            fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            boxShadow: '0 8px 30px rgba(16, 185, 129, 0.4)',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            marginTop: '0.5rem'
                        }}
                        onMouseOver={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
                        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                        {loading ? (
                            <>
                                <div style={{
                                    width: '20px',
                                    height: '20px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTop: '2px solid white',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite'
                                }}></div>
                                Creating Account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <span>🚀</span>
                            </>
                        )}
                    </button>
                </form>

                {/* Divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    margin: '1.75rem 0'
                }}>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
                    <span style={{ color: '#64748b', fontSize: '0.875rem' }}>or</span>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
                </div>

                {/* Login Link */}
                <p style={{ textAlign: 'center', color: '#94a3b8', margin: 0 }}>
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        style={{
                            color: '#60a5fa',
                            textDecoration: 'none',
                            fontWeight: '600',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => e.target.style.color = '#a78bfa'}
                        onMouseOut={(e) => e.target.style.color = '#60a5fa'}
                    >
                        Sign In
                    </Link>
                </p>

                {/* Back to Home */}
                <Link
                    to="/"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        color: '#64748b',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        marginTop: '1.25rem',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.color = '#94a3b8'}
                    onMouseOut={(e) => e.target.style.color = '#64748b'}
                >
                    ← Back to Home
                </Link>
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translate(0, 0) rotate(0deg); }
                    25% { transform: translate(30px, -30px) rotate(5deg); }
                    50% { transform: translate(-20px, 20px) rotate(-5deg); }
                    75% { transform: translate(20px, 30px) rotate(3deg); }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                input::placeholder {
                    color: rgba(148, 163, 184, 0.5);
                }
            `}</style>
        </div>
    );
}