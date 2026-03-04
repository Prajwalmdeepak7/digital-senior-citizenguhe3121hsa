import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useVoice } from '../hooks/useVoice'
import { useAI } from '../hooks/useAI'
import { useTranslation } from '../data/translations'
import { FiHelpCircle, FiRepeat, FiX, FiVolume2, FiVolumeX, FiSend } from 'react-icons/fi'
import './HelpBar.css'

export default function HelpBar({ currentVoiceText, onExit, lessonContext }) {
    const { state, logEvent } = useApp()
    const { speak, stop, isSpeaking } = useVoice()
    const { askAssistant, isLoading: aiLoading } = useAI()
    const t = useTranslation(state.language)
    const [showHelp, setShowHelp] = useState(false)
    const [chat, setChat] = useState([])
    const [userInput, setUserInput] = useState('')
    const chatEndRef = useRef(null)

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        if (showHelp) scrollToBottom()
    }, [chat, showHelp])

    const handleHelpToggle = () => {
        if (!showHelp) {
            logEvent('help_clicked')
            // Initial greeting if chat is empty
            if (chat.length === 0) {
                setChat([{ role: 'ai', text: t('assistant_placeholder').replace('Margaret', state.userName || 'Friend') }])
            }
        }
        setShowHelp(!showHelp)
    }

    const handleSend = async () => {
        if (!userInput.trim() || aiLoading) return

        const userMsg = userInput.trim()
        setUserInput('')
        setChat(prev => [...prev, { role: 'user', text: userMsg }])

        const response = await askAssistant(userMsg, lessonContext)
        setChat(prev => [...prev, { role: 'ai', text: response }])
        speak(response)
    }

    const handleRepeat = () => {
        if (currentVoiceText) {
            speak(currentVoiceText)
        }
    }

    return (
        <>
            <div className="help-bar no-print" role="toolbar" aria-label="Help controls">
                <button className="help-bar-btn" onClick={handleHelpToggle} aria-label="Get help">
                    <FiHelpCircle size={24} />
                    <span>{t('help')}</span>
                </button>

                <button className="help-bar-btn" onClick={handleRepeat} aria-label="Repeat instruction">
                    <FiRepeat size={24} />
                    <span>{t('repeat')}</span>
                </button>

                <button
                    className="help-bar-btn"
                    onClick={() => {
                        if (isSpeaking) stop()
                        else if (currentVoiceText) speak(currentVoiceText)
                    }}
                    aria-label={isSpeaking ? 'Stop voice' : 'Play voice'}
                >
                    {isSpeaking ? <FiVolumeX size={24} /> : <FiVolume2 size={24} />}
                    <span>{isSpeaking ? t('exit').replace('Exit', 'Stop') : t('voice')}</span>
                </button>

                {onExit && (
                    <button className="help-bar-btn help-bar-btn-exit" onClick={onExit} aria-label="Exit lesson">
                        <FiX size={24} />
                        <span>{t('exit')}</span>
                    </button>
                )}
            </div>

            {/* AI Assistant Modal/Chat */}
            {showHelp && (
                <div className="overlay" onClick={() => setShowHelp(false)}>
                    <div className="modal ai-modal" onClick={e => e.stopPropagation()} role="dialog" aria-label="AI Assistant">
                        <div className="modal-header">
                            <h3>🤖 {t('assistant_title')}</h3>
                            <button className="btn-close" onClick={() => setShowHelp(false)}><FiX size={24} /></button>
                        </div>

                        <div className="chat-container">
                            {chat.map((msg, i) => (
                                <div key={i} className={`chat-bubble chat-bubble-${msg.role}`}>
                                    {msg.text}
                                </div>
                            ))}
                            {aiLoading && <div className="chat-bubble chat-bubble-ai ai-typing">...</div>}
                            <div ref={chatEndRef} />
                        </div>

                        <div className="chat-input-area">
                            <input
                                type="text"
                                className="chat-input"
                                placeholder="Type your question..."
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button className="btn-send" onClick={handleSend} disabled={aiLoading}>
                                <FiSend size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
