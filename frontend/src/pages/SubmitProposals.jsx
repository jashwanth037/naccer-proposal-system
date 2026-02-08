import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function SubmitProposal() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [coalRelevance, setCoalRelevance] = useState('');
    const [technicalApproach, setTechnicalApproach] = useState('');
    const [budget, setBudget] = useState('');
    const [duration, setDuration] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [focusedField, setFocusedField] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8000/api/proposals/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title,
                    description,
                    coal_sector_relevance: coalRelevance,
                    technical_approach: technicalApproach,
                    budget: parseFloat(budget),
                    duration_months: parseInt(duration),
                }),
            });

            const data = await response.json();

            if (response.ok) {
                navigate(`/proposal/${data.id}`);
            } else {
                // Handle validation errors
                if (Array.isArray(data.detail)) {
                    const messages = data.detail.map(err => err.msg || JSON.stringify(err)).join(', ');
                    setError(messages);
                } else {
                    setError(data.detail || 'Submission failed');
                }
            }
        } catch (err) {
            setError('Submission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Calculate progress
    const getProgress = () => {
        let filled = 0;
        if (title.length >= 5) filled++;
        if (description.length >= 50) filled++;
        if (coalRelevance.length >= 20) filled++;
        if (technicalApproach.length >= 20) filled++;
        if (budget) filled++;
        if (duration) filled++;
        return Math.round((filled / 6) * 100);
    };

    const inputStyle = (fieldName) => ({
        width: '100%',
        padding: '0.875rem 1rem',
        background: 'rgba(255, 255, 255, 0.05)',
        border: focusedField === fieldName ? '2px solid #60a5fa' : '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '12px',
        color: 'white',
        fontSize: '0.9375rem',
        transition: 'all 0.3s ease',
        outline: 'none',
        boxShadow: focusedField === fieldName ? '0 0 20px rgba(96, 165, 250, 0.2)' : 'none'
    });

    const labelStyle = {
        display: 'block',
        color: '#94a3b8',
        fontSize: '0.875rem',
        fontWeight: '600',
        marginBottom: '0.5rem'
    };

    const progress = getProgress();

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)'
        }}>
            {/* Navbar */}
            <nav style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{
                    maxWidth: '56rem',
                    margin: '0 auto',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Link to="/dashboard" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#94a3b8',
                        textDecoration: 'none',
                        fontSize: '0.9375rem',
                        transition: 'color 0.3s ease'
                    }}>
                        ← Back to Dashboard
                    </Link>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <div style={{
                            width: '35px',
                            height: '35px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1rem'
                        }}>
                            ⚡
                        </div>
                        <span style={{
                            fontSize: '1.125rem',
                            fontWeight: '700',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            NaCCER
                        </span>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '2rem' }}>
                {/* Header */}
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{
                        fontSize: '2rem',
                        fontWeight: '800',
                        color: 'white',
                        margin: '0 0 0.5rem 0'
                    }}>
                        Submit New Proposal
                    </h1>
                    <p style={{ color: '#94a3b8', margin: 0 }}>
                        Fill in the details for your coal R&D proposal
                    </p>
                </div>

                {/* Progress Bar */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '1rem 1.25rem',
                    marginBottom: '1.5rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Completion Progress</span>
                        <span style={{ color: progress === 100 ? '#10b981' : '#60a5fa', fontWeight: '700', fontSize: '0.875rem' }}>{progress}%</span>
                    </div>
                    <div style={{
                        height: '8px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${progress}%`,
                            background: progress === 100
                                ? 'linear-gradient(90deg, #10b981, #059669)'
                                : 'linear-gradient(90deg, #60a5fa, #a78bfa)',
                            borderRadius: '4px',
                            transition: 'width 0.5s ease'
                        }} />
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: '#f87171',
                        padding: '1rem',
                        borderRadius: '12px',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <span style={{ fontSize: '1.25rem' }}>⚠️</span>
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '20px',
                        padding: '2rem',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}>
                        {/* Title */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>
                                📝 Proposal Title <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onFocus={() => setFocusedField('title')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="e.g., AI-Based Coal Mine Safety Monitoring System"
                                style={inputStyle('title')}
                                required
                                minLength="5"
                            />
                            <p style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                {title.length}/5 characters minimum
                            </p>
                        </div>

                        {/* Description */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>
                                📄 Description <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onFocus={() => setFocusedField('description')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Provide a detailed description of your R&D proposal..."
                                style={{ ...inputStyle('description'), minHeight: '140px', resize: 'vertical' }}
                                required
                                minLength="50"
                            />
                            <p style={{ color: description.length >= 50 ? '#10b981' : '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                {description.length}/50 characters minimum {description.length >= 50 && '✓'}
                            </p>
                        </div>

                        {/* Coal Sector Relevance */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>
                                ⛏️ Coal Sector Relevance <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <textarea
                                value={coalRelevance}
                                onChange={(e) => setCoalRelevance(e.target.value)}
                                onFocus={() => setFocusedField('coalRelevance')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Explain how this proposal is relevant to the coal industry (mining, processing, power generation, etc.)"
                                style={{ ...inputStyle('coalRelevance'), minHeight: '120px', resize: 'vertical' }}
                                required
                                minLength="20"
                            />
                            <p style={{ color: coalRelevance.length >= 20 ? '#10b981' : '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                {coalRelevance.length}/20 characters minimum {coalRelevance.length >= 20 && '✓'}
                            </p>
                        </div>

                        {/* Technical Approach */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={labelStyle}>
                                🔧 Technical Approach <span style={{ color: '#ef4444' }}>*</span>
                            </label>
                            <textarea
                                value={technicalApproach}
                                onChange={(e) => setTechnicalApproach(e.target.value)}
                                onFocus={() => setFocusedField('technicalApproach')}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Describe your technical methodology and implementation plan..."
                                style={{ ...inputStyle('technicalApproach'), minHeight: '120px', resize: 'vertical' }}
                                required
                                minLength="20"
                            />
                            <p style={{ color: technicalApproach.length >= 20 ? '#10b981' : '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                {technicalApproach.length}/20 characters minimum {technicalApproach.length >= 20 && '✓'}
                            </p>
                        </div>

                        {/* Budget and Duration */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div>
                                <label style={labelStyle}>
                                    💰 Budget (₹) <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <input
                                    type="number"
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    onFocus={() => setFocusedField('budget')}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder="e.g., 2500000"
                                    style={inputStyle('budget')}
                                    required
                                    min="100000"
                                    max="50000000"
                                />
                                <p style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                    ₹1 Lakh - ₹5 Crore
                                </p>
                            </div>

                            <div>
                                <label style={labelStyle}>
                                    ⏱️ Duration (Months) <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <input
                                    type="number"
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                    onFocus={() => setFocusedField('duration')}
                                    onBlur={() => setFocusedField(null)}
                                    placeholder="e.g., 24"
                                    style={inputStyle('duration')}
                                    required
                                    min="1"
                                    max="60"
                                />
                                <p style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.375rem' }}>
                                    1 - 60 months
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading || progress < 100}
                            style={{
                                width: '100%',
                                background: progress === 100
                                    ? 'linear-gradient(135deg, #60a5fa, #a78bfa)'
                                    : 'rgba(255, 255, 255, 0.1)',
                                color: progress === 100 ? 'white' : '#64748b',
                                padding: '1rem',
                                borderRadius: '12px',
                                border: 'none',
                                fontWeight: '700',
                                fontSize: '1rem',
                                cursor: progress === 100 && !loading ? 'pointer' : 'not-allowed',
                                transition: 'all 0.3s ease',
                                boxShadow: progress === 100 ? '0 8px 25px rgba(96, 165, 250, 0.35)' : 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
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
                                    }} />
                                    Submitting...
                                </>
                            ) : progress === 100 ? (
                                <>🚀 Submit Proposal</>
                            ) : (
                                <>Complete all fields to submit</>
                            )}
                        </button>
                    </div>
                </form>

                {/* Tips Card */}
                <div style={{
                    background: 'rgba(96, 165, 250, 0.1)',
                    border: '1px solid rgba(96, 165, 250, 0.2)',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    marginTop: '1.5rem'
                }}>
                    <h3 style={{ color: '#60a5fa', fontSize: '0.9375rem', fontWeight: '700', margin: '0 0 0.75rem 0' }}>
                        💡 Tips for a Strong Proposal
                    </h3>
                    <ul style={{ color: '#94a3b8', fontSize: '0.8125rem', margin: 0, paddingLeft: '1.25rem', lineHeight: '1.8' }}>
                        <li>Clearly mention coal industry keywords (mining, safety, thermal power, etc.)</li>
                        <li>Explain the specific problem your proposal solves for the coal sector</li>
                        <li>Include measurable outcomes and success metrics</li>
                        <li>Ensure your proposal is unique and not similar to existing submissions</li>
                    </ul>
                </div>
            </div>

            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                input::placeholder, textarea::placeholder { color: #64748b; }
            `}</style>
        </div>
    );
}