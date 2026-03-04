import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import lessons, { getBadgesForDays } from '../data/lessons'
import './Certificate.css'

export default function Certificate() {
    const { state } = useApp()
    const navigate = useNavigate()
    const badges = getBadgesForDays(state.completedDays)
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    })

    const allComplete = state.completedDays.length === 7

    return (
        <div className="cert-screen screen">
            <div className="cert-page" id="certificate">
                <div className="cert-border">
                    <div className="cert-header">
                        <span className="cert-star">⭐</span>
                        <h1 className="cert-title">Certificate of Achievement</h1>
                        <span className="cert-star">⭐</span>
                    </div>

                    <div className="cert-body">
                        <p className="cert-presented">This certificate is proudly presented to</p>
                        <h2 className="cert-name">{state.userName || 'Learner'}</h2>

                        <p className="cert-text">
                            for successfully completing the <strong>Digital Confidence for Seniors</strong> program
                            {allComplete ? ` — all 7 days!` : ` — ${state.completedDays.length} of 7 days.`}
                        </p>

                        <div className="cert-badges">
                            {badges.map((badge, i) => (
                                <div key={i} className="cert-badge">
                                    <span className="cert-badge-emoji">{badge.emoji}</span>
                                    <span className="cert-badge-name">{badge.name}</span>
                                </div>
                            ))}
                        </div>

                        <p className="cert-date">{today}</p>

                        <div className="cert-footer">
                            <p className="cert-congrats">
                                🎉 You are now more digitally confident! 🎉
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="cert-actions no-print">
                <button className="btn btn-primary btn-full btn-lg" onClick={() => window.print()}>
                    🖨️ Print My Certificate
                </button>
                <button className="btn btn-secondary btn-full" onClick={() => navigate('/journey')}>
                    ← Back to Journey
                </button>
            </div>
        </div>
    )
}
