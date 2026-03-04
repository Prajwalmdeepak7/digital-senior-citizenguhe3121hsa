import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useVoice } from '../hooks/useVoice'
import { getLessonByDay } from '../data/lessons'
import { useTranslation } from '../data/translations'
import ProgressHeader from '../components/ProgressHeader'
import HelpBar from '../components/HelpBar'
import PhoneSimulator from '../components/simulator/PhoneSimulator'
import './Lesson.css'

export default function Lesson() {
    const { id } = useParams()
    const dayNum = parseInt(id)
    const lesson = getLessonByDay(dayNum)
    const navigate = useNavigate()
    const { state, dispatch, logEvent } = useApp()
    const t = useTranslation(state.language)
    const { speak } = useVoice()
    const [step, setStep] = useState(0) // 0-4
    const [quizIndex, setQuizIndex] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [showFeedback, setShowFeedback] = useState(false)
    const [sandboxComplete, setSandboxComplete] = useState(false)
    const [showBadge, setShowBadge] = useState(false)

    useEffect(() => {
        if (!lesson) {
            navigate('/journey')
            return
        }
        dispatch({ type: 'SET_CURRENT_DAY', payload: dayNum })
        logEvent('lesson_started', { day: dayNum })
    }, [dayNum])

    // Voice narration per step
    useEffect(() => {
        if (!lesson) return
        const scripts = [
            lesson.intro.voiceScript,
            lesson.demo[0]?.voiceScript,
            lesson.sandbox.instruction,
            'Let\'s see what you remember. Don\'t worry, there are no wrong answers here!',
            lesson.realWorldAction.description
        ]
        if (scripts[step]) speak(scripts[step])
    }, [step])

    if (!lesson) return null

    const currentVoiceText = [
        lesson.intro.voiceScript,
        lesson.demo[step === 1 ? 0 : 0]?.voiceScript || '',
        lesson.sandbox.instruction,
        'Choose the answer that feels right. There is no pressure.',
        lesson.realWorldAction.description
    ][step]

    const handleNext = () => {
        if (step < 4) {
            setStep(step + 1)
        }
    }

    const handleBack = () => {
        if (step > 0) setStep(step - 1)
    }

    const handleQuizAnswer = (index) => {
        setSelectedAnswer(index)
        setShowFeedback(true)
        const q = lesson.quiz[quizIndex]
        if (index === q.correct) {
            speak(t('quiz_correct') + ' ' + q.feedback)
        } else {
            speak(t('quiz_incorrect') + ' ' + q.options[q.correct] + '. ' + q.feedback)
        }
    }

    const handleQuizNext = () => {
        if (quizIndex < lesson.quiz.length - 1) {
            setQuizIndex(quizIndex + 1)
            setSelectedAnswer(null)
            setShowFeedback(false)
        } else {
            setStep(4)
        }
    }

    const handleComplete = () => {
        dispatch({ type: 'COMPLETE_DAY', payload: dayNum })
        logEvent('lesson_completed', { day: dayNum })
        setShowBadge(true)

        if (dayNum === 7) {
            logEvent('course_completed')
        }

        speak(`Wonderful! You completed Day ${dayNum}. ${lesson.badge.name} badge earned!`)
    }

    const handleExit = () => {
        navigate('/journey')
    }

    // Render current step content
    const renderStep = () => {
        switch (step) {
            // INTRO
            case 0:
                return (
                    <div className="lesson-step animate-slide-up" key="intro">
                        <div className="lesson-emoji">{lesson.emoji}</div>
                        <h2 className="lesson-step-title">{lesson.title}</h2>
                        <p className="lesson-step-subtitle">{lesson.subtitle}</p>

                        <div className="card card-accent mt-lg">
                            <p className="lesson-greeting">{lesson.intro.greeting}</p>
                            <p className="mt-sm">{lesson.intro.message}</p>
                        </div>

                        <button className="btn btn-primary btn-full btn-lg mt-lg" onClick={handleNext}>
                            {t('ready_to_learn')}
                        </button>
                    </div>
                )

            // DEMO
            case 1:
                return (
                    <DemoStep
                        key="demo"
                        lesson={lesson}
                        speak={speak}
                        onComplete={handleNext}
                    />
                )

            // SANDBOX
            case 2:
                return (
                    <div className="lesson-step animate-slide-up" key="sandbox">
                        <h2 className="lesson-step-title">Time to Practice!</h2>
                        <p className="mb-lg">{lesson.sandbox.instruction}</p>

                        <PhoneSimulator
                            scenario={lesson.sandbox}
                            onComplete={() => {
                                setSandboxComplete(true)
                                logEvent('sandbox_success', { day: dayNum })
                                speak('Excellent! You completed the practice. You are doing amazing!')
                            }}
                        />

                        {sandboxComplete && (
                            <button className="btn btn-primary btn-full btn-lg mt-lg animate-in" onClick={handleNext}>
                                I Did It! Next →
                            </button>
                        )}
                    </div>
                )

            // QUIZ
            case 3:
                const q = lesson.quiz[quizIndex]
                return (
                    <div className="lesson-step animate-slide-up" key="quiz">
                        <h2 className="lesson-step-title">Quick Check ✓</h2>
                        <p className="mb-md">Don't worry — this is just to help you remember.</p>

                        <div className="card mt-md">
                            <p className="quiz-question">{q.question}</p>
                            <div className="quiz-options">
                                {q.options.map((opt, i) => (
                                    <button
                                        key={i}
                                        className={`quiz-option ${selectedAnswer === i ? (i === q.correct ? 'quiz-correct' : 'quiz-wrong') : ''}`}
                                        onClick={() => !showFeedback && handleQuizAnswer(i)}
                                        disabled={showFeedback}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>

                            {showFeedback && (
                                <div className={`quiz-feedback animate-in ${selectedAnswer === q.correct ? 'quiz-feedback-correct' : 'quiz-feedback-wrong'}`}>
                                    <p>{selectedAnswer === q.correct ? '✅ ' : '💡 '}{q.feedback}</p>
                                </div>
                            )}
                        </div>

                        {showFeedback && (
                            <button className="btn btn-primary btn-full btn-lg mt-lg animate-in" onClick={handleQuizNext}>
                                {quizIndex < lesson.quiz.length - 1 ? 'Next Question →' : 'Almost Done! →'}
                            </button>
                        )}
                    </div>
                )

            // ACTION
            case 4:
                return (
                    <div className="lesson-step animate-slide-up" key="action">
                        <div className="lesson-emoji">{lesson.realWorldAction.emoji}</div>
                        <h2 className="lesson-step-title">{lesson.realWorldAction.title}</h2>

                        <div className="card card-success mt-lg">
                            <p className="lesson-action-text">{lesson.realWorldAction.description}</p>
                        </div>

                        <div className="lesson-encouragement mt-lg">
                            <p className="text-center">
                                <strong>You're getting more confident every day! 💪</strong>
                            </p>
                        </div>

                        {!state.completedDays.includes(dayNum) ? (
                            <button className="btn btn-primary btn-full btn-lg mt-lg" onClick={handleComplete}>
                                Complete Day {dayNum} 🎉
                            </button>
                        ) : (
                            <button className="btn btn-primary btn-full btn-lg mt-lg" onClick={handleExit}>
                                Back to My Journey →
                            </button>
                        )}
                    </div>
                )

            default:
                return null
        }
    }

    return (
        <div className="lesson-screen screen">
            <ProgressHeader day={dayNum} step={step} totalSteps={5} />

            <div className="lesson-content screen-content">
                <div className="container">
                    {/* Inline back button for steps 1-3 */}
                    {step > 0 && step < 4 && (
                        <button className="btn btn-ghost mb-md no-print" onClick={handleBack}>
                            ← Back
                        </button>
                    )}
                    {renderStep()}
                </div>
            </div>

            <HelpBar
                currentVoiceText={currentVoiceText}
                onExit={handleExit}
                lessonContext={`${lesson.title} - Step ${step + 1}: ${lesson.intro.message}`}
            />

            {/* Badge Celebration Modal */}
            {showBadge && (
                <div className="overlay" onClick={() => { setShowBadge(false); handleExit() }}>
                    <div className="modal text-center" onClick={e => e.stopPropagation()}>
                        <div className="badge-celebration animate-in">
                            <div className="emoji-icon emoji-icon-lg animate-bounce">{lesson.badge.emoji}</div>
                            <h2 className="mt-md">Well Done!</h2>
                            <p className="mt-sm">You earned the <strong>{lesson.badge.name}</strong> badge!</p>
                            <p className="mt-sm" style={{ color: 'var(--color-text-muted)' }}>
                                Day {dayNum} of 7 complete
                            </p>

                            <button
                                className="btn btn-primary btn-full btn-lg mt-lg"
                                onClick={() => {
                                    setShowBadge(false)
                                    if (dayNum === 7) {
                                        navigate('/certificate')
                                    } else {
                                        handleExit()
                                    }
                                }}
                            >
                                {dayNum === 7 ? '🎓 See My Certificate!' : 'Continue Journey →'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

/* Demo sub-component with paginated visual steps */
function DemoStep({ lesson, speak, onComplete }) {
    const [demoIndex, setDemoIndex] = useState(0)
    const demoItem = lesson.demo[demoIndex]

    const visualEmojis = {
        home_screen: '📱', tapping: '👆', phone_icon: '📞', dialer: '🔢',
        messages_icon: '💬', new_message: '✏️', keyboard: '⌨️', send_button: '📤',
        camera_icon: '📸', shutter: '📷', video_call: '🎥', video_active: '🤳',
        browser_icon: '🌐', search_bar: '🔍', search_query: '💭', search_results: '📋',
        password_concept: '🔑', password_tips: '💡', scam_warning: '⚠️', lock_screen: '🔒',
        app_concept: '📦', app_store: '🏪', weather_app: '🌤️', maps_app: '🗺️',
        assistant_intro: '🤖', assistant_question: '❓', assistant_reminder: '⏰', assistant_music: '🎵'
    }

    useEffect(() => {
        speak(demoItem.voiceScript)
    }, [demoIndex])

    return (
        <div className="lesson-step animate-slide-up">
            <h2 className="lesson-step-title">Let's Learn</h2>
            <p className="mb-sm" style={{ color: 'var(--color-text-muted)' }}>
                Step {demoIndex + 1} of {lesson.demo.length}
            </p>

            <div className="card mt-md">
                <div className="demo-visual">
                    <span className="emoji-icon emoji-icon-lg">
                        {visualEmojis[demoItem.visual] || '📖'}
                    </span>
                </div>
                <h3 className="mt-md">{demoItem.title}</h3>
                <p className="mt-sm">{demoItem.description}</p>
            </div>

            <div className="demo-nav mt-lg">
                {demoIndex > 0 && (
                    <button className="btn btn-secondary" onClick={() => setDemoIndex(demoIndex - 1)}>
                        ← Previous
                    </button>
                )}
                {demoIndex < lesson.demo.length - 1 ? (
                    <button className="btn btn-primary" onClick={() => setDemoIndex(demoIndex + 1)}>
                        Next Step →
                    </button>
                ) : (
                    <button className="btn btn-primary btn-lg" onClick={onComplete}>
                        Let's Practice! →
                    </button>
                )}
            </div>
        </div>
    )
}
