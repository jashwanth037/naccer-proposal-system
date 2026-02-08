import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function ProposalDetail() {
    const { id } = useParams();
    const [proposal, setProposal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [evaluating, setEvaluating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProposal();
    }, [id]);

    const fetchProposal = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            const response = await fetch(`http://localhost:8000/api/proposals/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` },
            });
            if (response.status === 401) {
                navigate('/login');
                return;
            }
            const data = await response.json();
            setProposal(data);
        } catch (error) {
            console.error('Error fetching proposal:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEvaluate = async () => {
        setEvaluating(true);
        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:8000/api/evaluations/${id}/evaluate`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
            });
            await fetchProposal();
        } catch (error) {
            console.error('Error evaluating:', error);
        } finally {
            setEvaluating(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 70) return '#10b981';
        if (score >= 50) return '#f59e0b';
        return '#ef4444';
    };

    const getRecommendationStyle = (rec) => {
        if (rec === 'PASS') return { bg: 'linear-gradient(135deg, #10b981, #059669)', icon: '✓' };
        if (rec === 'REVIEW') return { bg: 'linear-gradient(135deg, #f59e0b, #d97706)', icon: '⏳' };
        return { bg: 'linear-gradient(135deg, #ef4444, #dc2626)', icon: '✗' };
    };

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        border: '4px solid rgba(255,255,255,0.2)',
                        borderTop: '4px solid #60a5fa',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        margin: '0 auto 1rem'
                    }} />
                    <p style={{ color: '#94a3b8' }}>Loading proposal...</p>
                </div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (!proposal) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ textAlign: 'center', color: 'white' }}>
                    <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>😕</p>
                    <h2>Proposal not found</h2>
                    <Link to="/dashboard" style={{ color: '#60a5fa', marginTop: '1rem', display: 'inline-block' }}>
                        ← Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    const evaluation = proposal.evaluation;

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
                    maxWidth: '80rem',
                    margin: '0 auto',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Link to="/dashboard" style={{
                        color: '#94a3b8',
                        textDecoration: 'none',
                        fontSize: '0.9375rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        ← Back to Dashboard
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '35px',
                            height: '35px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1rem'
                        }}>⚡</div>
                        <span style={{
                            fontSize: '1.125rem',
                            fontWeight: '700',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>NaCCER</span>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem' }}>
                {/* Proposal Info Card */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    padding: '2rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    marginBottom: '1.5rem'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', margin: 0 }}>
                            {proposal.title}
                        </h1>
                        <span style={{
                            background: proposal.status === 'evaluated'
                                ? 'linear-gradient(135deg, #10b981, #059669)'
                                : 'linear-gradient(135deg, #6366f1, #4f46e5)',
                            color: 'white',
                            padding: '0.375rem 0.875rem',
                            borderRadius: '20px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            textTransform: 'uppercase'
                        }}>
                            {proposal.status}
                        </span>
                    </div>
                    <p style={{ color: '#94a3b8', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                        {proposal.description}
                    </p>
                    <div style={{ display: 'flex', gap: '2rem', color: '#64748b', fontSize: '0.875rem' }}>
                        <span>📅 {new Date(proposal.submitted_at).toLocaleDateString()}</span>
                        {proposal.budget && <span>💰 ₹{(proposal.budget / 100000).toFixed(1)} Lakh</span>}
                        {proposal.duration_months && <span>⏱️ {proposal.duration_months} months</span>}
                    </div>
                </div>

                {/* Evaluate Button or Results */}
                {!evaluation ? (
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.15), rgba(167, 139, 250, 0.15))',
                        border: '1px solid rgba(96, 165, 250, 0.3)',
                        borderRadius: '20px',
                        padding: '3rem',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔬</div>
                        <h2 style={{ color: 'white', fontSize: '1.375rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                            Ready for AI Evaluation
                        </h2>
                        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                            Click the button below to evaluate this proposal using our AI model
                        </p>
                        <button
                            onClick={handleEvaluate}
                            disabled={evaluating}
                            style={{
                                background: evaluating
                                    ? 'rgba(255, 255, 255, 0.1)'
                                    : 'linear-gradient(135deg, #10b981, #059669)',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '12px',
                                border: 'none',
                                fontWeight: '700',
                                fontSize: '1rem',
                                cursor: evaluating ? 'not-allowed' : 'pointer',
                                boxShadow: evaluating ? 'none' : '0 8px 25px rgba(16, 185, 129, 0.35)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {evaluating ? (
                                <>
                                    <div style={{
                                        width: '20px',
                                        height: '20px',
                                        border: '2px solid rgba(255,255,255,0.3)',
                                        borderTop: '2px solid white',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite'
                                    }} />
                                    Evaluating (10-15 seconds)...
                                </>
                            ) : (
                                <>🚀 Evaluate Proposal</>
                            )}
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Recommendation Banner */}
                        <div style={{
                            background: getRecommendationStyle(evaluation.recommendation).bg,
                            borderRadius: '16px',
                            padding: '1.5rem 2rem',
                            marginBottom: '1.5rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <div>
                                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem', margin: '0 0 0.25rem 0' }}>
                                    AI Recommendation
                                </p>
                                <h2 style={{ color: 'white', fontSize: '1.75rem', fontWeight: '800', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {getRecommendationStyle(evaluation.recommendation).icon} {evaluation.recommendation}
                                </h2>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem', margin: '0 0 0.25rem 0' }}>
                                    Final Score
                                </p>
                                <p style={{ color: 'white', fontSize: '2.5rem', fontWeight: '800', margin: 0 }}>
                                    {evaluation.final_score.toFixed(1)}
                                </p>
                            </div>
                        </div>

                        {/* Score Cards */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1rem',
                            marginBottom: '1.5rem'
                        }}>
                            {[
                                { label: 'Technical Feasibility', score: evaluation.technical_feasibility_score, icon: '🔧' },
                                { label: 'Financial Viability', score: evaluation.financial_viability_score, icon: '💰' },
                                { label: 'Novelty (Coal Sector)', score: evaluation.novelty_in_coal_sector_score, icon: '💡' },
                                { label: 'Industry Relevance', score: evaluation.industry_relevance_score, icon: '⛏️' },
                                { label: 'Safety Compliance', score: evaluation.safety_compliance_score, icon: '🛡️' },
                                { label: 'Environmental Impact', score: evaluation.environmental_impact_score, icon: '🌱' },
                            ].map((item, i) => (
                                <div key={i} style={{
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '16px',
                                    padding: '1.25rem',
                                    border: '1px solid rgba(255, 255, 255, 0.1)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                        <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                                        <span style={{ color: '#94a3b8', fontSize: '0.8125rem' }}>{item.label}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                                        <span style={{ fontSize: '2rem', fontWeight: '800', color: getScoreColor(item.score) }}>
                                            {item.score.toFixed(1)}
                                        </span>
                                        <span style={{ color: '#64748b', fontSize: '0.875rem' }}>/100</span>
                                    </div>
                                    {/* Score Bar */}
                                    <div style={{
                                        height: '6px',
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        borderRadius: '3px',
                                        marginTop: '0.75rem',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{
                                            height: '100%',
                                            width: `${item.score}%`,
                                            background: getScoreColor(item.score),
                                            borderRadius: '3px',
                                            transition: 'width 0.5s ease'
                                        }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Risk Assessment */}
                        {evaluation.risk_assessment && (
                            <div style={{
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                borderRadius: '16px',
                                padding: '1.25rem',
                                marginBottom: '1.5rem'
                            }}>
                                <h3 style={{ color: '#f87171', fontSize: '0.9375rem', fontWeight: '700', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    ⚠️ Risk Assessment
                                </h3>
                                <p style={{ color: '#fca5a5', margin: 0, fontSize: '0.9375rem' }}>
                                    {evaluation.risk_assessment}
                                </p>
                            </div>
                        )}

                        {/* Feedback */}
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            <h3 style={{ color: 'white', fontSize: '1rem', fontWeight: '700', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                📋 Detailed Feedback
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {evaluation.feedback.split(' | ').map((item, i) => (
                                    <div key={i} style={{
                                        padding: '0.75rem 1rem',
                                        background: item.startsWith('✓')
                                            ? 'rgba(16, 185, 129, 0.15)'
                                            : item.startsWith('✗')
                                                ? 'rgba(239, 68, 68, 0.15)'
                                                : 'rgba(251, 191, 36, 0.15)',
                                        borderRadius: '8px',
                                        color: item.startsWith('✓')
                                            ? '#6ee7b7'
                                            : item.startsWith('✗')
                                                ? '#fca5a5'
                                                : '#fcd34d',
                                        fontSize: '0.875rem'
                                    }}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}