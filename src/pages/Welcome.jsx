import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useVoice } from '../hooks/useVoice'
import { useTranslation } from '../data/translations'
import './Welcome.css'

export default function Welcome() {
    const { state, dispatch } = useApp()
    const { speak } = useVoice()
    const t = useTranslation(state.language)
    const navigate = useNavigate()
    const [name, setName] = useState(state.userName)
    const [nameStep, setNameStep] = useState(state.userName ? 1 : 0)

    useEffect(() => {
        if (state.userName && nameStep === 1) {
            speak(t('welcome_greeting') + ' ' + state.userName + '!')
        }
    }, [])

    const handleNameSubmit = (e) => {
        e.preventDefault()
        if (name.trim()) {
            dispatch({ type: 'SET_USER_NAME', payload: name.trim() })
            setNameStep(1)
            speak(t('welcome_greeting') + ' ' + name.trim() + '!')
        }
    }

    const handleBegin = () => {
        navigate('/journey')
    }

    return (
        <div className="welcome-screen screen">
            <div className="welcome-content container text-center">
                <div className="welcome-card card animate-slide-up">
                    {nameStep === 0 ? (
                        <>
                            <div className="emoji-icon mb-lg animate-bounce">🤝</div>
                            <h1 className="mb-md">{t('welcome')}</h1>
                            <p className="mb-xl welcome-subtitle">{t('welcome_ask_name')}</p>

                            <form onSubmit={handleNameSubmit} className="name-form">
                                <input
                                    type="text"
                                    className="name-input mb-lg"
                                    placeholder={t('welcome_name_placeholder')}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    autoFocus
                                    aria-label="Your name"
                                />
                                <button type="submit" className="btn btn-primary btn-full btn-lg">
                                    {t('thats_my_name')}
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <div className="emoji-icon mb-lg">🌟</div>
                            <h1 className="mb-md">{t('welcome_greeting')} {state.userName}!</h1>
                            <div className="welcome-promises mb-xl text-left">
                                <p className="mb-sm">{t('welcome_promise_title')}</p>
                                <ul className="welcome-list">
                                    <li>{t('welcome_promise_1')}</li>
                                    <li>{t('welcome_promise_2')}</li>
                                    <li>{t('welcome_promise_3')}</li>
                                    <li>{t('welcome_promise_4')}</li>
                                </ul>
                                <p className="mt-md welcome-safe-note">
                                    <strong>{t('welcome_safe_note')}</strong>
                                </p>
                            </div>
                            <button className="btn btn-primary btn-full btn-lg mt-lg" onClick={handleBegin}>
                                {t('lets_begin')}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
