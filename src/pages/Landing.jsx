import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { languages, useTranslation } from '../data/translations'
import './Landing.css'

export default function Landing() {
    const { state, dispatch } = useApp()
    const navigate = useNavigate()
    const t = useTranslation(state.language)
    const [showLangPicker, setShowLangPicker] = useState(!state.language || state.language === 'en')

    const handleLangSelect = (langId) => {
        dispatch({ type: 'SET_LANGUAGE', payload: langId })
        setShowLangPicker(false)
    }

    const handleStart = () => {
        if (state.userName) {
            navigate('/journey')
        } else {
            navigate('/welcome')
        }
    }

    // If returning user, skip lang picker
    const showPicker = showLangPicker && !state.userName

    return (
        <div className="landing-screen">
            {/* Language Picker Overlay */}
            {showPicker && (
                <div className="landing-lang-overlay animate-in">
                    <div className="landing-lang-modal">
                        <div className="landing-lang-header">
                            <span className="landing-lang-icon">🗣️</span>
                            <h2>Choose Your Language</h2>
                            <p>अपनी भाषा चुनें • ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ</p>
                        </div>
                        <div className="landing-lang-grid">
                            {languages.map(lang => (
                                <button
                                    key={lang.id}
                                    className="landing-lang-btn"
                                    onClick={() => handleLangSelect(lang.id)}
                                >
                                    <span className="landing-lang-native">{lang.native}</span>
                                    <span className="landing-lang-name">{lang.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            {!showPicker && (
                <div className="landing-hero animate-in">
                    <div className="landing-container">
                        {/* Top bar */}
                        <div className="landing-topbar">
                            <button
                                className="landing-lang-switch"
                                onClick={() => setShowLangPicker(true)}
                                aria-label="Change language"
                            >
                                🗣️ {languages.find(l => l.id === state.language)?.native || 'English'}
                            </button>
                        </div>

                        {/* Hero content */}
                        <div className="landing-hero-content">
                            <div className="landing-hero-emoji animate-bounce">📱</div>

                            <h1 className="landing-title">{t('landing_title')}</h1>
                            <p className="landing-subtitle">{t('landing_subtitle')}</p>

                            {/* Trust badges */}
                            <div className="landing-trust-badges">
                                <div className="trust-badge">
                                    <span className="trust-badge-icon">🆓</span>
                                    <span>{t('landing_free')}</span>
                                </div>
                                <div className="trust-badge">
                                    <span className="trust-badge-icon">🔒</span>
                                    <span>{t('landing_safe')}</span>
                                </div>
                                <div className="trust-badge">
                                    <span className="trust-badge-icon">🐢</span>
                                    <span>{t('landing_slow_pace')}</span>
                                </div>
                            </div>
                        </div>

                        {/* What you'll learn */}
                        <div className="landing-promises card">
                            <h2 className="landing-promises-title">{t('landing_learn_title')}</h2>
                            <ul className="landing-promise-list stagger-children">
                                <li>
                                    <span className="promise-emoji">📞</span>
                                    <span>{t('landing_learn_1')}</span>
                                </li>
                                <li>
                                    <span className="promise-emoji">💬</span>
                                    <span>{t('landing_learn_2')}</span>
                                </li>
                                <li>
                                    <span className="promise-emoji">📸</span>
                                    <span>{t('landing_learn_3')}</span>
                                </li>
                                <li>
                                    <span className="promise-emoji">🛡️</span>
                                    <span>{t('landing_learn_4')}</span>
                                </li>
                            </ul>
                        </div>

                        {/* Reassurance section */}
                        <div className="landing-reassurance">
                            <div className="reassurance-item">
                                <span className="reassurance-icon">🤗</span>
                                <p>{t('landing_reassure_1')}</p>
                            </div>
                            <div className="reassurance-item">
                                <span className="reassurance-icon">⏱️</span>
                                <p>{t('landing_reassure_2')}</p>
                            </div>
                            <div className="reassurance-item">
                                <span className="reassurance-icon">💡</span>
                                <p>{t('landing_reassure_3')}</p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="landing-cta">
                            <button className="btn btn-primary btn-full btn-lg landing-cta-btn" onClick={handleStart}>
                                {state.userName ? t('landing_continue') : t('landing_start')}
                            </button>
                            <p className="landing-cta-note">{t('landing_no_signup')}</p>
                        </div>

                        {/* Social proof */}
                        <div className="landing-social-proof">
                            <p className="landing-testimonial">"{t('landing_testimonial')}"</p>
                            <p className="landing-testimonial-author">— {t('landing_testimonial_author')}</p>
                        </div>

                        <footer className="landing-footer">
                            <p>{t('landing_footer')}</p>
                        </footer>
                    </div>
                </div>
            )}
        </div>
    )
}
