import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    const [displayText, setDisplayText] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const fullText = "AI-Powered R&D Proposal Evaluation System";

    useEffect(() => {
        setIsVisible(true);
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setDisplayText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    const features = [
        {
            icon: '🤖',
            title: 'AI-Powered Analysis',
            description: 'Zero-shot learning with BART-Large-MNLI model evaluates proposals across 6 key dimensions without prior training data.',
            gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
        },
        {
            icon: '⚡',
            title: 'Instant Results',
            description: 'Get comprehensive feasibility analysis within seconds. No more waiting weeks for manual reviews.',
            gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)'
        },
        {
            icon: '🔒',
            title: 'Secure & Reliable',
            description: 'JWT authentication, bcrypt password hashing, and strict CORS policies protect your research data.',
            gradient: 'linear-gradient(135deg, #10b981, #059669)'
        }
    ];

    const steps = [
        { number: '01', title: 'Submit', description: 'Upload your R&D proposal with technical details and budget', icon: '📝' },
        { number: '02', title: 'Analyze', description: 'AI processes your proposal using advanced NLP techniques', icon: '🔍' },
        { number: '03', title: 'Evaluate', description: 'Multi-dimensional scoring across relevance, feasibility & more', icon: '📊' },
        { number: '04', title: 'Results', description: 'Get instant feedback with actionable recommendations', icon: '✅' }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
            overflow: 'hidden',
            position: 'relative'
        }}>
            {/* Animated Background Particles */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="floating-orb"
                        style={{
                            position: 'absolute',
                            width: `${Math.random() * 300 + 100}px`,
                            height: `${Math.random() * 300 + 100}px`,
                            borderRadius: '50%',
                            background: `radial-gradient(circle, ${['rgba(99, 102, 241, 0.15)', 'rgba(139, 92, 246, 0.12)', 'rgba(59, 130, 246, 0.1)', 'rgba(236, 72, 153, 0.08)'][i % 4]
                                }, transparent 70%)`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `float ${15 + Math.random() * 20}s ease-in-out infinite`,
                            animationDelay: `${-Math.random() * 20}s`
                        }}
                    />
                ))}
            </div>

            {/* Navbar */}
            <nav style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: 'rgba(15, 12, 41, 0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <div style={{
                    maxWidth: '80rem',
                    margin: '0 auto',
                    padding: '1rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: '45px',
                            height: '45px',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            boxShadow: '0 0 30px rgba(96, 165, 250, 0.5)'
                        }}>
                            ⚡
                        </div>
                        <span style={{
                            fontSize: '1.5rem',
                            fontWeight: '800',
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            NaCCER
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Link to="/login" style={{
                            color: '#94a3b8',
                            textDecoration: 'none',
                            padding: '0.625rem 1.25rem',
                            borderRadius: '10px',
                            fontWeight: '600',
                            transition: 'all 0.3s ease',
                            border: '1px solid transparent'
                        }}
                            onMouseOver={(e) => {
                                e.target.style.color = '#fff';
                                e.target.style.borderColor = 'rgba(255,255,255,0.2)';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.color = '#94a3b8';
                                e.target.style.borderColor = 'transparent';
                            }}>
                            Login
                        </Link>
                        <Link to="/signup" style={{
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            color: 'white',
                            padding: '0.625rem 1.25rem',
                            borderRadius: '10px',
                            textDecoration: 'none',
                            fontWeight: '600',
                            boxShadow: '0 4px 20px rgba(96, 165, 250, 0.4)',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}>
                            Sign Up
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6rem 2rem 4rem',
                position: 'relative'
            }}>
                <div style={{
                    textAlign: 'center',
                    maxWidth: '900px',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'all 1s ease-out'
                }}>
                    {/* Glowing Badge */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'rgba(99, 102, 241, 0.2)',
                        border: '1px solid rgba(99, 102, 241, 0.4)',
                        padding: '0.5rem 1rem',
                        borderRadius: '50px',
                        marginBottom: '2rem',
                        animation: 'pulse 3s ease-in-out infinite'
                    }}>
                        <span style={{ fontSize: '0.875rem' }}>🚀</span>
                        <span style={{ color: '#a5b4fc', fontSize: '0.875rem', fontWeight: '500' }}>
                            National Centre for Coal and Energy Research
                        </span>
                    </div>

                    {/* Main Title */}
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        fontWeight: '900',
                        background: 'linear-gradient(135deg, #fff 0%, #60a5fa 50%, #a78bfa 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        textShadow: '0 0 80px rgba(96, 165, 250, 0.5)'
                    }}>
                        NaCCER
                    </h1>

                    {/* Typewriter Subtitle */}
                    <p style={{
                        fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                        color: '#94a3b8',
                        marginBottom: '1rem',
                        minHeight: '2.5rem'
                    }}>
                        {displayText}
                        <span style={{
                            borderRight: '3px solid #60a5fa',
                            animation: 'blink 1s step-end infinite',
                            marginLeft: '2px'
                        }}></span>
                    </p>

                    <p style={{
                        fontSize: '1.125rem',
                        color: '#64748b',
                        maxWidth: '600px',
                        margin: '0 auto 3rem',
                        lineHeight: '1.8'
                    }}>
                        Streamline your R&D proposal submission with cutting-edge AI evaluation.
                        Get instant feasibility analysis aligned with national coal utilization goals.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/login" style={{
                            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                            color: 'white',
                            padding: '1rem 2.5rem',
                            borderRadius: '14px',
                            textDecoration: 'none',
                            fontWeight: '700',
                            fontSize: '1.125rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            boxShadow: '0 8px 40px rgba(96, 165, 250, 0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
                            transition: 'all 0.3s ease',
                            border: 'none'
                        }}
                            onMouseOver={(e) => {
                                e.target.style.transform = 'translateY(-4px) scale(1.02)';
                                e.target.style.boxShadow = '0 12px 50px rgba(96, 165, 250, 0.6)';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.transform = 'translateY(0) scale(1)';
                                e.target.style.boxShadow = '0 8px 40px rgba(96, 165, 250, 0.5)';
                            }}>
                            Get Started <span>→</span>
                        </Link>
                        <Link to="/signup" style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(10px)',
                            color: 'white',
                            padding: '1rem 2.5rem',
                            borderRadius: '14px',
                            textDecoration: 'none',
                            fontWeight: '700',
                            fontSize: '1.125rem',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseOver={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                e.target.style.transform = 'translateY(0)';
                            }}>
                            Create Account
                        </Link>
                    </div>

                    {/* Scroll Indicator */}
                    <div style={{
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        animation: 'bounce 2s ease-in-out infinite'
                    }}>
                        <div style={{
                            width: '30px',
                            height: '50px',
                            border: '2px solid rgba(255, 255, 255, 0.3)',
                            borderRadius: '20px',
                            display: 'flex',
                            justifyContent: 'center',
                            paddingTop: '10px'
                        }}>
                            <div style={{
                                width: '4px',
                                height: '10px',
                                background: '#60a5fa',
                                borderRadius: '2px',
                                animation: 'scrollDown 2s ease-in-out infinite'
                            }}></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{
                padding: '6rem 2rem',
                position: 'relative'
            }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: '800',
                            color: 'white',
                            marginBottom: '1rem'
                        }}>
                            Why Choose <span style={{
                                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>NaCCER</span>?
                        </h2>
                        <p style={{ color: '#64748b', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
                            Experience the future of R&D proposal evaluation with our cutting-edge platform
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '2rem'
                    }}>
                        {features.map((feature, index) => (
                            <FeatureCard key={index} feature={feature} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section style={{
                padding: '6rem 2rem',
                background: 'rgba(0, 0, 0, 0.2)'
            }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: '800',
                            color: 'white',
                            marginBottom: '1rem'
                        }}>
                            How It <span style={{
                                background: 'linear-gradient(135deg, #10b981, #059669)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>Works</span>
                        </h2>
                        <p style={{ color: '#64748b', fontSize: '1.125rem' }}>
                            From submission to evaluation in four simple steps
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem',
                        position: 'relative'
                    }}>
                        {steps.map((step, index) => (
                            <StepCard key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section style={{
                padding: '4rem 2rem',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))'
            }}>
                <div style={{
                    maxWidth: '80rem',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem',
                    textAlign: 'center'
                }}>
                    {[
                        { value: '6', label: 'Evaluation Dimensions' },
                        { value: '<5s', label: 'Analysis Time' },
                        { value: '100%', label: 'Objective Scoring' },
                        { value: '24/7', label: 'Availability' }
                    ].map((stat, i) => (
                        <div key={i} style={{ padding: '1.5rem' }}>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '900',
                                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                marginBottom: '0.5rem'
                            }}>
                                {stat.value}
                            </div>
                            <div style={{ color: '#94a3b8', fontSize: '1rem' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                padding: '6rem 2rem',
                textAlign: 'center'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))',
                    borderRadius: '30px',
                    padding: '4rem 2rem',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    backdropFilter: 'blur(20px)'
                }}>
                    <h2 style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                        fontWeight: '800',
                        color: 'white',
                        marginBottom: '1rem'
                    }}>
                        Ready to Transform Your Proposal Process?
                    </h2>
                    <p style={{
                        color: '#94a3b8',
                        fontSize: '1.125rem',
                        marginBottom: '2rem',
                        maxWidth: '500px',
                        margin: '0 auto 2rem'
                    }}>
                        Join researchers leveraging AI for faster, more objective proposal evaluations.
                    </p>
                    <Link to="/signup" style={{
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        color: 'white',
                        padding: '1rem 3rem',
                        borderRadius: '14px',
                        textDecoration: 'none',
                        fontWeight: '700',
                        fontSize: '1.125rem',
                        display: 'inline-block',
                        boxShadow: '0 8px 40px rgba(96, 165, 250, 0.4)',
                        transition: 'all 0.3s ease'
                    }}
                        onMouseOver={(e) => {
                            e.target.style.transform = 'translateY(-4px)';
                            e.target.style.boxShadow = '0 12px 50px rgba(96, 165, 250, 0.6)';
                        }}
                        onMouseOut={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 8px 40px rgba(96, 165, 250, 0.4)';
                        }}>
                        Start Free Today
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                padding: '3rem 2rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                        width: '35px',
                        height: '35px',
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                    }}>
                        ⚡
                    </div>
                    <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        NaCCER
                    </span>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} National Centre for Coal and Energy Research. All rights reserved.
                </p>
            </footer>

            {/* CSS Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translate(0, 0) rotate(0deg); }
                    25% { transform: translate(30px, -30px) rotate(5deg); }
                    50% { transform: translate(-20px, 20px) rotate(-5deg); }
                    75% { transform: translate(20px, 30px) rotate(3deg); }
                }
                
                @keyframes pulse {
                    0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
                    50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
                }
                
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
                
                @keyframes bounce {
                    0%, 100% { transform: translateX(-50%) translateY(0); }
                    50% { transform: translateX(-50%) translateY(10px); }
                }
                
                @keyframes scrollDown {
                    0% { transform: translateY(0); opacity: 1; }
                    100% { transform: translateY(10px); opacity: 0; }
                }
                
                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}

// Feature Card Component
function FeatureCard({ feature, index }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: isHovered ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '24px',
                padding: '2.5rem',
                border: `1px solid ${isHovered ? 'rgba(96, 165, 250, 0.5)' : 'rgba(255, 255, 255, 0.1)'}`,
                transition: 'all 0.4s ease',
                transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: isHovered ? '0 25px 50px rgba(0, 0, 0, 0.3)' : 'none',
                animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`
            }}
        >
            <div style={{
                width: '70px',
                height: '70px',
                background: feature.gradient,
                borderRadius: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                marginBottom: '1.5rem',
                boxShadow: `0 10px 30px ${feature.gradient.includes('6366f1') ? 'rgba(99, 102, 241, 0.3)' :
                    feature.gradient.includes('f59e0b') ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                transition: 'transform 0.3s ease',
                transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)'
            }}>
                {feature.icon}
            </div>
            <h3 style={{
                fontSize: '1.375rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
            }}>
                {feature.title}
            </h3>
            <p style={{
                color: '#94a3b8',
                lineHeight: '1.7',
                fontSize: '1rem'
            }}>
                {feature.description}
            </p>
        </div>
    );
}

// Step Card Component
function StepCard({ step, index }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                textAlign: 'center',
                padding: '2rem',
                borderRadius: '20px',
                background: isHovered ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                transition: 'all 0.3s ease',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                animation: `slideInUp 0.6s ease-out ${index * 0.15}s both`
            }}
        >
            <div style={{
                fontSize: '3rem',
                marginBottom: '1rem',
                transition: 'transform 0.3s ease',
                transform: isHovered ? 'scale(1.2)' : 'scale(1)'
            }}>
                {step.icon}
            </div>
            <div style={{
                fontSize: '0.875rem',
                color: '#60a5fa',
                fontWeight: '700',
                marginBottom: '0.5rem',
                letterSpacing: '2px'
            }}>
                STEP {step.number}
            </div>
            <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '0.75rem'
            }}>
                {step.title}
            </h3>
            <p style={{
                color: '#94a3b8',
                fontSize: '0.9375rem',
                lineHeight: '1.6'
            }}>
                {step.description}
            </p>
        </div>
    );
}
