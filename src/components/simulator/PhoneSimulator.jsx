import { useState, useEffect } from 'react'
import { useVoice } from '../../hooks/useVoice'
import './PhoneSimulator.css'

/**
 * PhoneSimulator — An in-browser phone simulator with guided overlays.
 * Renders a generic smartphone UI inside a phone frame.
 * Steps through scenario, highlighting target elements, detecting correct taps.
 */
export default function PhoneSimulator({ scenario, onComplete }) {
    const [currentStep, setCurrentStep] = useState(0)
    const [screen, setScreen] = useState('home')
    const [feedback, setFeedback] = useState(null)
    const [isComplete, setIsComplete] = useState(false)
    const { speak } = useVoice()

    const step = scenario.steps[currentStep]

    useEffect(() => {
        if (step) {
            speak(step.hint)
        }
    }, [currentStep])

    const handleTap = (targetId) => {
        if (isComplete) return

        if (targetId === step.target) {
            // Correct tap
            setFeedback({ type: 'success', message: step.successMessage })
            speak(step.successMessage)

            // Transition screen if needed
            if (targetId.includes('-app') || targetId === 'phone-app') {
                setScreen(scenario.type)
            }

            setTimeout(() => {
                setFeedback(null)
                if (currentStep < scenario.steps.length - 1) {
                    setCurrentStep(currentStep + 1)
                } else {
                    setIsComplete(true)
                    onComplete()
                }
            }, 1800)
        } else {
            // Incorrect tap
            setFeedback({ type: 'error', message: 'Try tapping the glowing area!' })
            speak('Try tapping the highlighted area.')
            setTimeout(() => setFeedback(null), 2000)
        }
    }

    return (
        <div className="simulator-wrapper">
            {/* Instruction */}
            <div className="simulator-instruction">
                <span className="simulator-step-count">
                    Step {currentStep + 1} of {scenario.steps.length}
                </span>
                <p className="simulator-hint">{step?.hint || 'Tap to continue'}</p>
            </div>

            {/* Phone Frame */}
            <div className="phone-frame" role="application" aria-label="Phone simulator">
                {/* Speaker notch */}
                <div className="phone-notch" />

                {/* Phone Screen */}
                <div className="phone-screen">
                    {screen === 'home' ? (
                        <HomeScreen step={step} onTap={handleTap} />
                    ) : (
                        <AppScreen
                            type={scenario.type}
                            step={step}
                            onTap={handleTap}
                            isComplete={isComplete}
                        />
                    )}

                    {/* Feedback overlay */}
                    {feedback && (
                        <div className={`simulator-feedback simulator-feedback-${feedback.type} animate-in`}>
                            <span className="simulator-feedback-icon">
                                {feedback.type === 'success' ? '✅' : '👆'}
                            </span>
                            <span>{feedback.message}</span>
                        </div>
                    )}

                    {/* Completion overlay */}
                    {isComplete && (
                        <div className="simulator-complete animate-in">
                            <span className="emoji-icon emoji-icon-lg">🎉</span>
                            <p>Practice Complete!</p>
                        </div>
                    )}
                </div>

                {/* Home bar */}
                <div className="phone-home-bar" />
            </div>
        </div>
    )
}

/* ---- Home Screen ---- */
function HomeScreen({ step, onTap }) {
    const apps = [
        { id: 'phone-app', label: 'Phone', emoji: '📞', color: '#4CAF50' },
        { id: 'messages-app', label: 'Messages', emoji: '💬', color: '#2196F3' },
        { id: 'camera-app', label: 'Camera', emoji: '📷', color: '#FF9800' },
        { id: 'browser-app', label: 'Browser', emoji: '🌐', color: '#9C27B0' },
        { id: 'settings-app', label: 'Settings', emoji: '⚙️', color: '#607D8B' },
        { id: 'appstore-icon', label: 'App Store', emoji: '🏪', color: '#00BCD4' },
        { id: 'video-app', label: 'Video', emoji: '🎥', color: '#E91E63' },
        { id: 'assistant-btn', label: 'Assistant', emoji: '🤖', color: '#795548' },
        { id: 'photos-app', label: 'Photos', emoji: '🖼️', color: '#FFEB3B' }
    ]

    return (
        <div className="sim-home">
            <div className="sim-status-bar">
                <span>9:41</span>
                <span>📶 🔋</span>
            </div>
            <div className="sim-app-grid">
                {apps.map(app => (
                    <button
                        key={app.id}
                        className={`sim-app-icon ${step?.target === app.id ? 'sim-highlight' : ''}`}
                        onClick={() => onTap(app.id)}
                        aria-label={`Open ${app.label}`}
                    >
                        <div className="sim-app-bg" style={{ backgroundColor: app.color + '20' }}>
                            {step?.target === app.id && <div className="sim-pulse-ring" />}
                            <span className="sim-app-emoji">{app.emoji}</span>
                        </div>
                        <span className="sim-app-label">{app.label}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

/* ---- App Screens ---- */
function AppScreen({ type, step, onTap, isComplete }) {
    const screens = {
        dialer: <DialerScreen step={step} onTap={onTap} />,
        messaging: <MessagingScreen step={step} onTap={onTap} />,
        camera: <CameraScreen step={step} onTap={onTap} />,
        browser: <BrowserScreen step={step} onTap={onTap} />,
        settings: <SettingsScreen step={step} onTap={onTap} />,
        appstore: <AppStoreScreen step={step} onTap={onTap} />,
        assistant: <AssistantScreen step={step} onTap={onTap} />
    }

    return (
        <div className="sim-app-screen">
            <div className="sim-status-bar">
                <span>9:41</span>
                <span>📶 🔋</span>
            </div>
            {screens[type] || <div>App not found</div>}
        </div>
    )
}

/* ---- Individual App Screens ---- */

function DialerScreen({ step, onTap }) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']
    return (
        <div className="sim-dialer">
            <div className="sim-dialer-display">555</div>
            <div className="sim-dialer-pad">
                {digits.map(d => (
                    <button
                        key={d}
                        className={`sim-dialer-key ${step?.target === `digit-${d}` ? 'sim-highlight' : ''}`}
                        onClick={() => onTap(`digit-${d}`)}
                    >
                        {step?.target === `digit-${d}` && <div className="sim-pulse-ring" />}
                        {d}
                    </button>
                ))}
            </div>
            <button
                className={`sim-call-btn ${step?.target === 'call-button' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('call-button')}
            >
                {step?.target === 'call-button' && <div className="sim-pulse-ring" />}
                📞 Call
            </button>
        </div>
    )
}

function MessagingScreen({ step, onTap }) {
    const [typedText, setTypedText] = useState('')
    const [isTyping, setIsTyping] = useState(false)

    useEffect(() => {
        if (step?.target === 'type-hello' && !isTyping && typedText === '') {
            // No-op, wait for user to tap the "Hello" chip or trigger
        }
    }, [step])

    const handleType = (text) => {
        setIsTyping(true)
        setTypedText('')
        const chars = Array.from(text)
        let i = 0
        const interval = setInterval(() => {
            if (i < chars.length) {
                setTypedText(prev => prev + chars[i])
                i++
            } else {
                clearInterval(interval)
                setIsTyping(false)
                onTap('type-hello') // Auto-trigger success after typing
            }
        }, 120)
    }

    return (
        <div className="sim-messaging">
            <div className="sim-msg-header">Messages</div>
            <div className="sim-msg-area">
                {typedText ? (
                    <div className="sim-msg-bubble sim-msg-user animate-in">{typedText}</div>
                ) : (
                    <div className="sim-msg-empty">No messages yet</div>
                )}
            </div>

            <div className="sim-msg-compose">
                <div className="sim-msg-input-box">
                    {isTyping ? <span className="typing-cursor">|</span> : (typedText || 'Tap to type...')}
                </div>

                {!typedText && !isTyping && (
                    <button
                        className={`sim-quick-type ${step?.target === 'type-hello' ? 'sim-highlight' : ''}`}
                        onClick={() => handleType('Hello! 👋')}
                    >
                        {step?.target === 'type-hello' && <div className="sim-pulse-ring" />}
                        Hello 👋
                    </button>
                )}

                {typedText && !isTyping && (
                    <button
                        className={`sim-send-btn ${step?.target === 'send-btn' ? 'sim-highlight' : ''}`}
                        onClick={() => onTap('send-btn')}
                    >
                        {step?.target === 'send-btn' && <div className="sim-pulse-ring" />}
                        ➤ Send
                    </button>
                )}
            </div>
        </div>
    )
}

function CameraScreen({ step, onTap }) {
    const [showFlash, setShowFlash] = useState(false)
    const gardenImg = "C:/Users/WindowsTelemetry/.gemini/antigravity/brain/5897793c-d11b-42f3-a8de-0ed44c7f3276/camera_preview_garden_1772371024658.png"

    const handleShutter = () => {
        setShowFlash(true)
        setTimeout(() => setShowFlash(false), 200)
        onTap('shutter-btn')
    }

    return (
        <div className="sim-camera">
            <div className="sim-camera-viewfinder" style={{
                backgroundImage: `url(file:///${gardenImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                {showFlash && <div className="sim-camera-flash" />}
                <div className="sim-camera-ui-overlay">
                    <div className="sim-camera-grid">
                        <div className="grid-line line-h"></div>
                        <div className="grid-line line-v"></div>
                    </div>
                </div>
            </div>

            <div className="sim-camera-controls">
                <div className="sim-camera-gallery-thumb" />
                <button
                    className={`sim-shutter ${step?.target === 'shutter-btn' ? 'sim-highlight' : ''}`}
                    onClick={handleShutter}
                >
                    {step?.target === 'shutter-btn' && <div className="sim-pulse-ring" />}
                    <div className="shutter-inner" />
                </button>
                <button className="sim-camera-switch">🔄</button>
            </div>
        </div>
    )
}

function BrowserScreen({ step, onTap }) {
    return (
        <div className="sim-browser">
            <button
                className={`sim-search-bar ${step?.target === 'search-bar' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('search-bar')}
            >
                {step?.target === 'search-bar' && <div className="sim-pulse-ring" />}
                🔍 Search or type a question...
            </button>
            <button
                className={`sim-quick-search ${step?.target === 'type-weather' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('type-weather')}
            >
                {step?.target === 'type-weather' && <div className="sim-pulse-ring" />}
                🌤️ Weather today
            </button>
            <button
                className={`sim-search-go ${step?.target === 'search-btn' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('search-btn')}
            >
                {step?.target === 'search-btn' && <div className="sim-pulse-ring" />}
                Search →
            </button>
            <div className="sim-results">
                <button
                    className={`sim-result-item ${step?.target === 'first-result' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('first-result')}
                >
                    {step?.target === 'first-result' && <div className="sim-pulse-ring" />}
                    <strong>Today's Weather</strong>
                    <span>Sunny, 72°F — Light breeze</span>
                </button>
            </div>
        </div>
    )
}

function SettingsScreen({ step, onTap }) {
    return (
        <div className="sim-settings">
            <div className="sim-settings-header">Settings</div>
            <button
                className={`sim-settings-item ${step?.target === 'security-option' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('security-option')}
            >
                {step?.target === 'security-option' && <div className="sim-pulse-ring" />}
                🔒 Security
            </button>
            <button
                className={`sim-settings-item ${step?.target === 'set-password' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('set-password')}
            >
                {step?.target === 'set-password' && <div className="sim-pulse-ring" />}
                🔑 Set Password
            </button>
            <button
                className={`sim-settings-item sim-password-field ${step?.target === 'password-input' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('password-input')}
            >
                {step?.target === 'password-input' && <div className="sim-pulse-ring" />}
                ••••••••
            </button>
            <button
                className={`sim-save-btn ${step?.target === 'save-btn' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('save-btn')}
            >
                {step?.target === 'save-btn' && <div className="sim-pulse-ring" />}
                ✓ Save
            </button>
        </div>
    )
}

function AppStoreScreen({ step, onTap }) {
    return (
        <div className="sim-appstore">
            <div className="sim-appstore-header">App Store</div>
            <button
                className={`sim-search-bar ${step?.target === 'search-apps' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('search-apps')}
            >
                {step?.target === 'search-apps' && <div className="sim-pulse-ring" />}
                🔍 Search for apps...
            </button>
            <button
                className={`sim-quick-search ${step?.target === 'type-weather' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('type-weather')}
            >
                {step?.target === 'type-weather' && <div className="sim-pulse-ring" />}
                ☀️ Weather
            </button>
            <div className="sim-app-result">
                <span>🌤️ Weather Pro — Free</span>
                <button
                    className={`sim-install-btn ${step?.target === 'install-btn' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('install-btn')}
                >
                    {step?.target === 'install-btn' && <div className="sim-pulse-ring" />}
                    Get
                </button>
            </div>
            <button
                className={`sim-open-btn ${step?.target === 'open-weather' ? 'sim-highlight' : ''}`}
                onClick={() => onTap('open-weather')}
            >
                {step?.target === 'open-weather' && <div className="sim-pulse-ring" />}
                Open
            </button>
        </div>
    )
}

function AssistantScreen({ step, onTap }) {
    return (
        <div className="sim-assistant">
            <div className="sim-assistant-orb">
                <span className="emoji-icon">🤖</span>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>I'm listening...</p>
            </div>
            <div className="sim-assistant-options">
                <button
                    className={`sim-assistant-chip ${step?.target === 'ask-weather' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('ask-weather')}
                >
                    {step?.target === 'ask-weather' && <div className="sim-pulse-ring" />}
                    🌤️ What is the weather?
                </button>
                <button
                    className={`sim-assistant-chip ${step?.target === 'try-again' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('try-again')}
                >
                    {step?.target === 'try-again' && <div className="sim-pulse-ring" />}
                    🔄 Ask something else
                </button>
                <button
                    className={`sim-assistant-chip ${step?.target === 'set-reminder' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('set-reminder')}
                >
                    {step?.target === 'set-reminder' && <div className="sim-pulse-ring" />}
                    ⏰ Set a reminder
                </button>
                <button
                    className={`sim-assistant-chip done ${step?.target === 'done-btn' ? 'sim-highlight' : ''}`}
                    onClick={() => onTap('done-btn')}
                >
                    {step?.target === 'done-btn' && <div className="sim-pulse-ring" />}
                    ✅ I'm done
                </button>
            </div>
        </div>
    )
}
