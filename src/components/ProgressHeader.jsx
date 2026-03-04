import { useApp } from '../context/AppContext'
import { useTranslation } from '../data/translations'
import './ProgressHeader.css'

export default function ProgressHeader({ day, step, totalSteps }) {
    const { state } = useApp()
    const t = useTranslation(state.language)
    const overallProgress = ((state.completedDays.length) / 7) * 100

    const stepKeys = ['step_intro', 'step_learn', 'step_practice', 'step_check', 'step_action']

    return (
        <div className="progress-header no-print">
            <div className="progress-header-top">
                <span className="progress-header-day">
                    {t('day_of', { day: day || state.currentDay })}
                </span>
                <span className="progress-header-streak">
                    {state.streak > 0 && t('streak', { count: state.streak })}
                </span>
            </div>

            <div className="progress-bar" role="progressbar" aria-valuenow={overallProgress} aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar-fill" style={{ width: `${overallProgress}%` }} />
            </div>

            {step !== undefined && (
                <div className="step-indicators" role="navigation">
                    {stepKeys.map((key, i) => (
                        <div
                            key={i}
                            className={`step-dot ${i < step ? 'step-done' : ''} ${i === step ? 'step-active' : ''}`}
                            aria-current={i === step ? 'step' : undefined}
                        >
                            <div className="step-dot-circle">
                                {i < step ? '✓' : i + 1}
                            </div>
                            <span className="step-dot-label">{t(key)}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
