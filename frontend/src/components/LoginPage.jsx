import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

/* ─────────────────────────────────────────
   Medical Illustration SVG (left/right teal panel)
───────────────────────────────────────── */
const MedicalIllustration = () => (
    <svg
        className="lp-login-illustration-svg"
        viewBox="0 0 520 700"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* Background wavy teal shape */}
        <rect width="520" height="700" fill="#3ecfca" />
        {/* Wave */}
        <path
            d="M0 420 Q130 370 260 420 Q390 470 520 420 L520 700 L0 700 Z"
            fill="#2dbcb6"
            opacity="0.5"
        />
        {/* Plus / cross decor */}
        {[
            [60, 200], [80, 480], [120, 600], [420, 280], [460, 550], [350, 520], [260, 490], [40, 340],
        ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x},${y})`} opacity="0.25">
                <rect x="-3" y="-12" width="6" height="24" rx="3" fill="white" />
                <rect x="-12" y="-3" width="24" height="6" rx="3" fill="white" />
            </g>
        ))}

        {/* ─── First Aid Kit (bottom left) ─── */}
        <g transform="translate(40,570)">
            <rect x="0" y="0" width="80" height="65" rx="8" fill="#9b3030" />
            <rect x="0" y="0" width="80" height="65" rx="8" fill="#b83232" />
            <rect x="28" y="15" width="24" height="35" rx="3" fill="white" opacity="0.9" />
            <rect x="15" y="26" width="50" height="13" rx="3" fill="white" opacity="0.9" />
        </g>

        {/* ─── Surgical mask (bottom left area) ─── */}
        <g transform="translate(170,580)">
            <ellipse cx="35" cy="28" rx="38" ry="25" fill="#2eada6" />
            <path d="M0 20 Q35 50 70 20" fill="#26968f" />
            <line x1="0" y1="16" x2="70" y2="16" stroke="#1c7a73" strokeWidth="2" />
            <line x1="0" y1="24" x2="70" y2="24" stroke="#1c7a73" strokeWidth="2" />
            <line x1="0" y1="32" x2="70" y2="32" stroke="#1c7a73" strokeWidth="2" />
        </g>

        {/* ─── Pill blister pack (bottom center) ─── */}
        <g transform="translate(260,590)">
            <rect x="0" y="0" width="100" height="60" rx="6" fill="#c8e6c9" />
            {[0, 1, 2].map(col =>
                [0, 1].map(row => (
                    <ellipse
                        key={`${col}-${row}`}
                        cx={18 + col * 32}
                        cy={16 + row * 28}
                        rx="10"
                        ry="8"
                        fill={row === 0 ? '#4caf50' : '#ffeb3b'}
                    />
                ))
            )}
        </g>

        {/* ─── Medicine bottle large (top center) ─── */}
        <g transform="translate(195,30)">
            <rect x="10" y="0" width="50" height="14" rx="4" fill="#6bc5ac" />
            <rect x="0" y="14" width="70" height="110" rx="10" fill="#a0d8a0" />
            <rect x="10" y="40" width="50" height="50" rx="5" fill="#d7f0d5" opacity="0.8" />
            <text x="35" y="73" textAnchor="middle" fontSize="12" fill="#3a7a3a" fontWeight="bold">Rx</text>
        </g>

        {/* ─── Medicine bottle dark (top right) ─── */}
        <g transform="translate(300,15)">
            <rect x="8" y="0" width="44" height="12" rx="3" fill="#7a3535" />
            <rect x="0" y="12" width="60" height="95" rx="8" fill="#8b3a3a" />
            <rect x="0" y="12" width="60" height="95" rx="8" fill="#9b4040" />
            <rect x="8" y="35" width="44" height="40" rx="4" fill="#d4a0a0" opacity="0.6" />
            <circle cx="30" cy="20" r="5" fill="white" opacity="0.7" />
        </g>

        {/* ─── Blue bottle (far top right) ─── */}
        <g transform="translate(390,40)">
            <rect x="5" y="0" width="36" height="10" rx="3" fill="#1976D2" />
            <rect x="0" y="10" width="46" height="80" rx="7" fill="#1565C0" />
            <rect x="6" y="28" width="34" height="34" rx="3" fill="#5c9eef" opacity="0.5" />
            <text x="23" y="50" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">+</text>
        </g>

        {/* ─── Pill strips top left ─── */}
        <g transform="translate(40,80)">
            <rect x="0" y="0" width="110" height="55" rx="6" fill="#e8c85a" opacity="0.9" />
            {[0, 1, 2, 3].map(i => (
                <circle key={i} cx={14 + i * 26} cy="16" r="9" fill="#c8a020" />
            ))}
            {[0, 1, 2, 3].map(i => (
                <circle key={i} cx={14 + i * 26} cy="40" r="9" fill="#d4a922" />
            ))}
        </g>

        {/* ─── Notepad / clipboard (bottom) ─── */}
        <g transform="translate(30,430)">
            <rect x="0" y="0" width="75" height="95" rx="5" fill="#e3f2fd" />
            <rect x="0" y="0" width="75" height="18" rx="5" fill="#29b6f6" />
            <line x1="8" y1="30" x2="67" y2="30" stroke="#90caf9" strokeWidth="2" />
            <line x1="8" y1="42" x2="67" y2="42" stroke="#90caf9" strokeWidth="2" />
            <line x1="8" y1="54" x2="67" y2="54" stroke="#90caf9" strokeWidth="2" />
            <line x1="8" y1="66" x2="50" y2="66" stroke="#90caf9" strokeWidth="2" />
        </g>

        {/* ─── Stethoscope ─── */}
        <g transform="translate(130,450)">
            <path
                d="M30 0 Q50 10 60 40 Q70 70 50 85 Q30 100 20 80 Q10 60 30 55 Q50 50 55 35"
                stroke="#8b4040"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
            />
            <circle cx="50" cy="87" r="12" fill="#5d2020" />
            <circle cx="50" cy="87" r="7" fill="#8b4040" />
            <circle cx="30" cy="5" r="5" fill="#5d2020" />
            <circle cx="30" cy="5" r="3" fill="#8b6060" />
        </g>

        {/* ─── Syringe / dropper bottle (bottom right) ─── */}
        <g transform="translate(360,530)">
            <rect x="10" y="0" width="30" height="80" rx="8" fill="#80cbc4" />
            <rect x="14" y="10" width="22" height="40" rx="4" fill="#e0f7f4" opacity="0.6" />
            <rect x="18" y="80" width="14" height="20" rx="3" fill="#4db6ac" />
            <ellipse cx="25" cy="0" rx="18" ry="8" fill="#4db6ac" />
        </g>
    </svg>
);

/* ─────────────────────────────────────────
   LOGIN FORM CARD
   mode: 'user' | 'staff'
───────────────────────────────────────── */
const LoginForm = ({ mode }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const isStaff = mode === 'staff';
    const title = isStaff ? 'Staff Login' : 'User Login';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        setLoading(true);
        // TODO: connect to real auth endpoint
        setTimeout(() => {
            setLoading(false);
            // navigate('/dashboard');
            alert(`${title} submitted! Connect to your backend endpoint here.`);
        }, 900);
    };

    return (
        <div className="lp-login-form-wrapper">
            <h1 className="lp-login-title">{title}</h1>
            <div className="lp-login-card">
                <form onSubmit={handleSubmit} noValidate>
                    <div className="lp-field">
                        <label className="lp-field-label">{isStaff ? 'Email / ID' : 'Email'}</label>
                        <input
                            className="lp-field-input"
                            type={isStaff ? 'text' : 'email'}
                            placeholder="Value"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="username"
                        />
                    </div>
                    <div className="lp-field">
                        <label className="lp-field-label">Password</label>
                        <div className="lp-pass-wrapper">
                            <input
                                className="lp-field-input"
                                type={showPass ? 'text' : 'password'}
                                placeholder="Value"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="lp-pass-toggle"
                                onClick={() => setShowPass(v => !v)}
                                aria-label="Toggle password visibility"
                            >
                                {showPass ? '🙈' : '👁'}
                            </button>
                        </div>
                    </div>
                    {error && <p className="lp-error-msg">{error}</p>}
                    <button
                        type="submit"
                        className={`lp-signin-btn${loading ? ' lp-signin-btn--loading' : ''}`}
                        disabled={loading}
                    >
                        {loading ? 'Signing In…' : 'Sign In'}
                    </button>
                </form>
                <a href="#" className="lp-forgot-link">Forgot password?</a>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────
   LOGIN PAGE
───────────────────────────────────────── */
const LoginPage = () => {
    // 'user' = User Login active, 'staff' = Staff Login active
    const [activeMode, setActiveMode] = useState('user');
    const navigate = useNavigate();

    const isUser = activeMode === 'user';

    return (
        <div className="lp-login-root">
            {/* Back button */}
            <button
                className="lp-back-btn"
                onClick={() => navigate('/')}
                aria-label="Go back to home"
                style={{ [isUser ? 'left' : 'right']: '18px' }}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d7e7b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            </button>

            {/* ── USER LOGIN form side ── */}
            <div className={`lp-panel lp-panel-form ${isUser ? 'lp-panel-form--left' : 'lp-panel-form--right'}`}>
                <LoginForm mode={isUser ? 'user' : 'staff'} />
            </div>

            {/* ── ILLUSTRATION side with toggle pill ── */}
            <div className={`lp-panel lp-panel-illus ${isUser ? 'lp-panel-illus--right' : 'lp-panel-illus--left'}`}>
                <MedicalIllustration />
                <button
                    className="lp-switch-pill"
                    onClick={() => setActiveMode(isUser ? 'staff' : 'user')}
                >
                    {isUser ? 'Staff Login' : 'User Login'}
                </button>
            </div>
        </div>
    );
};

export default LoginPage;
