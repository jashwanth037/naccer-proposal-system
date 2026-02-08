import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all');
    const navigate = useNavigate();

    useEffect(() => {
        fetchProposals();
        setIsVisible(true);
    }, []);

    const fetchProposals = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            const response = await fetch('http://localhost:8000/api/proposals/my', {
                headers: { 'Authorization': `Bearer ${token}` },
            });

            if (response.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }

            const data = await response.json();
            setProposals(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching proposals:', error);
            setProposals([]);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleDelete = async (proposalId, proposalTitle) => {
        if (!window.confirm(`Are you sure you want to delete "${proposalTitle}"? This action cannot be undone.`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8000/api/proposals/${proposalId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` },
            });

            if (response.ok) {
                setProposals(proposals.filter(p => p.id !== proposalId));
            } else {
                const data = await response.json();
                alert(data.detail || 'Failed to delete proposal');
            }
        } catch (error) {
            console.error('Error deleting proposal:', error);
            alert('Failed to delete proposal');
        }
    };

    const getStatusConfig = (status) => {
        switch (status) {
            case 'evaluated':
                return {
                    bg: 'linear-gradient(135deg, #10b981, #059669)',
                    glow: 'rgba(16, 185, 129, 0.4)',
                    icon: '✓',
                    text: 'Evaluated'
                };
            case 'evaluating':
                return {
                    bg: 'linear-gradient(135deg, #f59e0b, #d97706)',
                    glow: 'rgba(245, 158, 11, 0.4)',
                    icon: '⏳',
                    text: 'Evaluating'
                };
            case 'pending':
                return {
                    bg: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    glow: 'rgba(99, 102, 241, 0.4)',
                    icon: '📝',
                    text: 'Pending'
                };
            default:
                return {
                    bg: 'linear-gradient(135deg, #6b7280, #4b5563)',
                    glow: 'rgba(107, 114, 128, 0.4)',
                    icon: '?',
                    text: status
                };
        }
    };

    const filteredProposals = activeFilter === 'all'
        ? proposals
        : proposals.filter(p => p.status === activeFilter);

    const stats = [
        {
            label: 'Total Proposals',
            value: proposals.length,
            icon: '📊',
            gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            glow: 'rgba(99, 102, 241, 0.3)'
        },
        {
            label: 'Evaluated',
            value: proposals.filter(p => p.status === 'evaluated').length,
            icon: '✅',
            gradient: 'linear-gradient(135deg, #10b981, #059669)',
            glow: 'rgba(16, 185, 129, 0.3)'
        },
        {
            label: 'Pending Review',
            value: proposals.filter(p => p.status === 'pending').length,
            icon: '⏳',
            gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
            glow: 'rgba(245, 158, 11, 0.3)'
        },
        {
            label: 'Success Rate',
            value: proposals.length > 0
                ? `${Math.round((proposals.filter(p => p.status === 'evaluated').length / proposals.length) * 100)}%`
                : '0%',
            icon: '🎯',
            gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
            glow: 'rgba(236, 72, 153, 0.3)'
        },
    ];

    if (loading) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '70px',
                        height: '70px',
                        border: '4px solid rgba(255,255,255,0.1)',
                        borderTop: '4px solid #60a5fa',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                        margin: '0 auto 1.5rem',
                        boxShadow: '0 0 30px rgba(96, 165, 250, 0.3)'
                    }} />
                    <p style={{ color: '#94a3b8', fontSize: '1.25rem', fontWeight: '500' }}>
                        Loading your proposals...
                    </p>
                </div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Orbs */}
            <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            width: `${Math.random() * 500 + 300}px`,
                            height: `${Math.random() * 500 + 300}px`,
                            borderRadius: '50%',
                            background: `radial-gradient(circle, ${['rgba(99, 102, 241, 0.08)', 'rgba(139, 92, 246, 0.06)', 'rgba(59, 130, 246, 0.05)'][i % 3]
                                }, transparent 70%)`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `float ${20 + Math.random() * 15}s ease-in-out infinite`,
                            animationDelay: `${-Math.random() * 20}s`
                        }}
                    />
                ))}
            </div>

            {/* Modern Navbar */}
            <nav style={{
                background: 'rgba(15, 12, 41, 0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{
                    maxWidth: '85rem',
                    margin: '0 auto',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            borderRadius: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            boxShadow: '0 0 30px rgba(96, 165, 250, 0.4)',
                            transition: 'transform 0.3s ease'
                        }}>
                            ⚡
                        </div>
                        <div>
                            <h1 style={{
                                fontSize: '1.5rem',
                                fontWeight: '800',
                                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                margin: 0
                            }}>
                                NaCCER
                            </h1>
                            <p style={{ color: '#64748b', fontSize: '0.75rem', margin: 0 }}>
                                Research Dashboard
                            </p>
                        </div>
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link
                            to="/submit"
                            style={{
                                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                                color: 'white',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                fontWeight: '700',
                                fontSize: '0.9375rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                boxShadow: '0 4px 20px rgba(96, 165, 250, 0.4)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                        >
                            <span style={{ fontSize: '1.25rem' }}>+</span> New Proposal
                        </Link>
                        <button
                            onClick={handleLogout}
                            style={{
                                background: 'rgba(239, 68, 68, 0.15)',
                                color: '#f87171',
                                padding: '0.75rem 1.25rem',
                                borderRadius: '12px',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.9375rem',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.background = 'rgba(239, 68, 68, 0.25)';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.background = 'rgba(239, 68, 68, 0.15)';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div style={{
                maxWidth: '85rem',
                margin: '0 auto',
                padding: '2.5rem 2rem',
                position: 'relative',
                zIndex: 1,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s ease-out'
            }}>
                {/* Welcome Header */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: '0 0 0.5rem 0'
                    }}>
                        Welcome Back! 👋
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '1.125rem', margin: 0 }}>
                        Here's an overview of your research proposals
                    </p>
                </div>

                {/* Stats Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '3rem'
                }}>
                    {stats.map((stat, i) => (
                        <StatCard key={i} stat={stat} index={i} />
                    ))}
                </div>

                {/* Filter Tabs */}
                <div style={{
                    display: 'flex',
                    gap: '0.75rem',
                    marginBottom: '2rem',
                    flexWrap: 'wrap'
                }}>
                    {['all', 'pending', 'evaluating', 'evaluated'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            style={{
                                padding: '0.625rem 1.25rem',
                                borderRadius: '10px',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.875rem',
                                transition: 'all 0.3s ease',
                                background: activeFilter === filter
                                    ? 'linear-gradient(135deg, #60a5fa, #a78bfa)'
                                    : 'rgba(255, 255, 255, 0.05)',
                                color: activeFilter === filter ? 'white' : '#94a3b8',
                                boxShadow: activeFilter === filter
                                    ? '0 4px 15px rgba(96, 165, 250, 0.3)'
                                    : 'none',
                                textTransform: 'capitalize'
                            }}
                            onMouseOver={(e) => {
                                if (activeFilter !== filter) {
                                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (activeFilter !== filter) {
                                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                }
                            }}
                        >
                            {filter === 'all' ? 'All Proposals' : filter}
                            <span style={{
                                marginLeft: '0.5rem',
                                fontSize: '0.75rem',
                                opacity: 0.7
                            }}>
                                ({filter === 'all'
                                    ? proposals.length
                                    : proposals.filter(p => p.status === filter).length})
                            </span>
                        </button>
                    ))}
                </div>

                {/* Proposals List */}
                {filteredProposals.length === 0 ? (
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        padding: '5rem 2rem',
                        textAlign: 'center',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}>
                        <div style={{
                            fontSize: '5rem',
                            marginBottom: '1.5rem',
                            animation: 'float 3s ease-in-out infinite'
                        }}>
                            {activeFilter === 'all' ? '📝' : '🔍'}
                        </div>
                        <h3 style={{
                            color: 'white',
                            fontSize: '1.75rem',
                            fontWeight: '700',
                            marginBottom: '0.75rem'
                        }}>
                            {activeFilter === 'all'
                                ? 'No proposals yet'
                                : `No ${activeFilter} proposals`}
                        </h3>
                        <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '1.125rem' }}>
                            {activeFilter === 'all'
                                ? 'Start by creating your first R&D proposal'
                                : 'Try selecting a different filter'}
                        </p>
                        {activeFilter === 'all' && (
                            <Link
                                to="/submit"
                                style={{
                                    background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                                    color: 'white',
                                    padding: '1rem 2.5rem',
                                    borderRadius: '14px',
                                    textDecoration: 'none',
                                    fontWeight: '700',
                                    fontSize: '1.0625rem',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    boxShadow: '0 8px 30px rgba(96, 165, 250, 0.4)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Create First Proposal <span>→</span>
                            </Link>
                        )}
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {filteredProposals.map((proposal, index) => (
                            <ProposalCard
                                key={proposal.id}
                                proposal={proposal}
                                index={index}
                                isHovered={hoveredCard === proposal.id}
                                onHover={() => setHoveredCard(proposal.id)}
                                onLeave={() => setHoveredCard(null)}
                                onDelete={handleDelete}
                                getStatusConfig={getStatusConfig}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(0, -10px); }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.7; }
                }
            `}</style>
        </div>
    );
}

// Stat Card Component
function StatCard({ stat, index }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '1.75rem',
                border: `1px solid ${isHovered ? 'rgba(96, 165, 250, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
                transition: 'all 0.4s ease',
                transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
                boxShadow: isHovered ? `0 20px 40px ${stat.glow}` : 'none',
                animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    background: stat.gradient,
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.75rem',
                    boxShadow: `0 8px 25px ${stat.glow}`,
                    transition: 'transform 0.3s ease',
                    transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)'
                }}>
                    {stat.icon}
                </div>
                <div>
                    <p style={{
                        color: '#94a3b8',
                        fontSize: '0.875rem',
                        margin: '0 0 0.25rem 0',
                        fontWeight: '500'
                    }}>
                        {stat.label}
                    </p>
                    <p style={{
                        color: 'white',
                        fontSize: '2.25rem',
                        fontWeight: '800',
                        margin: 0,
                        lineHeight: 1
                    }}>
                        {stat.value}
                    </p>
                </div>
            </div>
        </div>
    );
}

// Proposal Card Component
function ProposalCard({ proposal, index, isHovered, onHover, onLeave, onDelete, getStatusConfig }) {
    const statusConfig = getStatusConfig(proposal.status);

    return (
        <div
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            style={{
                background: isHovered ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.04)',
                backdropFilter: 'blur(20px)',
                borderRadius: '24px',
                padding: '2rem',
                border: `1px solid ${isHovered ? 'rgba(96, 165, 250, 0.4)' : 'rgba(255, 255, 255, 0.08)'}`,
                transition: 'all 0.4s ease',
                transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: isHovered ? '0 25px 50px rgba(0, 0, 0, 0.3)' : 'none',
                animation: `slideInUp 0.6s ease-out ${index * 0.08}s both`
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                        <h3 style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: 'white',
                            margin: 0,
                            lineHeight: 1.3
                        }}>
                            {proposal.title}
                        </h3>
                        <span style={{
                            background: statusConfig.bg,
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '25px',
                            fontSize: '0.8125rem',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: `0 4px 15px ${statusConfig.glow}`,
                            whiteSpace: 'nowrap'
                        }}>
                            {statusConfig.icon} {statusConfig.text}
                        </span>
                    </div>
                    <p style={{
                        color: '#94a3b8',
                        margin: '0 0 1.25rem 0',
                        lineHeight: '1.7',
                        fontSize: '1rem'
                    }}>
                        {proposal.description.length > 200
                            ? `${proposal.description.substring(0, 200)}...`
                            : proposal.description}
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: '2rem',
                        color: '#64748b',
                        fontSize: '0.875rem',
                        flexWrap: 'wrap'
                    }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1rem' }}>📅</span>
                            {new Date(proposal.submitted_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            })}
                        </span>
                        {proposal.budget && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontSize: '1rem' }}>💰</span>
                                ₹{(proposal.budget / 100000).toFixed(1)} Lakhs
                            </span>
                        )}
                        {proposal.duration_months && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontSize: '1rem' }}>⏱️</span>
                                {proposal.duration_months} months
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div style={{
                marginTop: '1.5rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '0.875rem'
            }}>
                <Link
                    to={`/proposal/${proposal.id}`}
                    style={{
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        fontWeight: '600',
                        fontSize: '0.9375rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 15px rgba(96, 165, 250, 0.35)',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    View Details <span>→</span>
                </Link>
                <button
                    onClick={() => onDelete(proposal.id, proposal.title)}
                    style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        color: '#f87171',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(239, 68, 68, 0.25)',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.9375rem',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                    onMouseOver={(e) => {
                        e.target.style.background = 'rgba(239, 68, 68, 0.25)';
                        e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.background = 'rgba(239, 68, 68, 0.15)';
                        e.target.style.transform = 'translateY(0)';
                    }}
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    );
}