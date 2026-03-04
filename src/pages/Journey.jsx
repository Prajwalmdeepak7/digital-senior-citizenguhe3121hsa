import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useVoice } from '../hooks/useVoice'
import { useTranslation } from '../data/translations'
import { FiSettings, FiAward, FiCheckCircle, FiLock, FiPlay } from 'react-icons/fi'
import ProgressHeader from '../components/ProgressHeader'
import HelpBar from '../components/HelpBar'
import lessons from '../data/lessons'
import './Journey.css'

export default function Journey() {
    const { state } = useApp()
    const { speak } = useVoice()
    const t = useTranslation(state.language)
    const navigate = useNavigate()

    const isDayUnlocked = (day) => {
        if (day === 1) return true
        return state.completedDays.includes(day - 1)
    }

    const isDayCompleted = (day) => {
        return state.completedDays.includes(day)
    }

    const handleStartDay = (day) => {
        navigate(`/day/${day}`)
    }

    const allDaysCompleted = state.completedDays.length === 7

    return (
        <div className="journey-screen screen">
            <ProgressHeader />

            <div className="journey-content container screen-content">
                <header className="journey-header flex items-center justify-between mb-lg">
                    <div>
                        <h1 className="text-xl">{t('journey_greeting')} {state.userName || ''}! 👋</h1>
                        <p className="text-muted">{t('journey_title')}</p>
                    </div>
                    <div className="flex gap-sm">
                        <button
                            className="btn btn-icon"
                            onClick={() => navigate('/settings')}
                            aria-label={t('settings')}
                        >
                            <FiSettings size={28} />
                        </button>
                        {allDaysCompleted && (
                            <button
                                className="btn btn-icon btn-accent"
                                onClick={() => navigate('/certificate')}
                                aria-label="Certificate"
                            >
                                <FiAward size={28} />
                            </button>
                        )}
                    </div>
                </header>

                <div className="journey-map">
                    {lessons.map((lesson) => {
                        const unlocked = isDayUnlocked(lesson.day)
                        const completed = isDayCompleted(lesson.day)

                        return (
                            <div
                                key={lesson.day}
                                className={`journey-card ${!unlocked ? 'journey-card-locked' : ''} ${completed ? 'journey-card-completed' : ''} animate-slide-up`}
                                style={{ '--delay': `${lesson.day * 0.1}s` }}
                            >
                                <div className="journey-card-icon" style={{ backgroundColor: lesson.color + '20' }}>
                                    {completed ? (
                                        <FiCheckCircle size={40} color="var(--color-success)" />
                                    ) : unlocked ? (
                                        <span className="emoji-icon">{lesson.emoji}</span>
                                    ) : (
                                        <FiLock size={40} color="var(--color-text-muted)" />
                                    )}
                                </div>

                                <div className="journey-card-info">
                                    <span className="journey-card-day">{t('day')} {lesson.day}</span>
                                    <h3 className="journey-card-title">{t(`day${lesson.day}_title`)}</h3>
                                    <p className="journey-card-subtitle">{t(`day${lesson.day}_subtitle`)}</p>
                                </div>

                                <div className="journey-card-action">
                                    {completed ? (
                                        <span className="badge badge-success">{t('done')} ✓</span>
                                    ) : unlocked ? (
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => handleStartDay(lesson.day)}
                                        >
                                            <FiPlay /> {t('start')}
                                        </button>
                                    ) : (
                                        <span className="badge badge-locked">{t('locked')}</span>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {allDaysCompleted && (
                    <div className="journey-celebration mt-xl animate-bounce">
                        <div className="card card-accent text-center">
                            <h2 className="mb-sm">🎓 {t('congratulations')}</h2>
                            <p className="mb-md">{t('journey_completed_msg')}</p>
                            <button className="btn btn-primary btn-lg" onClick={() => navigate('/certificate')}>
                                {t('journey_get_cert')}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <HelpBar currentVoiceText={t('journey_help_voice')} />
        </div>
    )
}
