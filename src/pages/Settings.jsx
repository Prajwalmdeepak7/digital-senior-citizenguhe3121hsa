import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { useTranslation, languages } from '../data/translations'
import './Settings.css'

export default function Settings() {
    const { state, dispatch } = useApp()
    const navigate = useNavigate()
    const t = useTranslation(state.language)

    const handleTextSize = (size) => {
        dispatch({ type: 'UPDATE_SETTINGS', payload: { textSize: size } })
    }

    const handleContrast = () => {
        const next = state.settings.contrast === 'normal' ? 'high' : 'normal'
        dispatch({ type: 'UPDATE_SETTINGS', payload: { contrast: next } })
    }

    const handleVoice = () => {
        dispatch({ type: 'UPDATE_SETTINGS', payload: { voiceEnabled: !state.settings.voiceEnabled } })
    }

    const handlePremiumVoice = () => {
        dispatch({ type: 'UPDATE_SETTINGS', payload: { premiumVoice: !state.settings.premiumVoice } })
    }

    const handleLanguage = (langId) => {
        dispatch({ type: 'SET_LANGUAGE', payload: langId })
    }

    const handleDeleteData = () => {
        if (window.confirm(t('delete_confirm'))) {
            dispatch({ type: 'DELETE_ALL_DATA' })
            navigate('/')
        }
    }

    return (
        <div className="settings-screen screen">
            <div className="settings-content screen-content">
                <div className="container">
                    <button className="btn btn-ghost mb-lg" onClick={() => navigate(-1)}>
                        {t('back')}
                    </button>

                    <h1 className="mb-lg">⚙️ {t('settings')}</h1>

                    {/* Language */}
                    <div className="card mb-md">
                        <h3 className="mb-md">{t('language')}</h3>
                        <div className="settings-grid">
                            {languages.map(lang => (
                                <button
                                    key={lang.id}
                                    className={`settings-option ${state.language === lang.id ? 'settings-option-active' : ''}`}
                                    onClick={() => handleLanguage(lang.id)}
                                >
                                    {lang.emoji} {lang.native}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Text Size */}
                    <div className="card mb-md">
                        <h3 className="mb-md">{t('text_size')}</h3>
                        <p className="mb-md">{t('text_size_desc')}</p>
                        <div className="settings-options">
                            {[
                                { value: 'normal', labelKey: 'text_normal', preview: '20px' },
                                { value: 'large', labelKey: 'text_large', preview: '24px' },
                                { value: 'xlarge', labelKey: 'text_xlarge', preview: '28px' }
                            ].map(opt => (
                                <button
                                    key={opt.value}
                                    className={`settings-option ${state.settings.textSize === opt.value ? 'settings-option-active' : ''}`}
                                    onClick={() => handleTextSize(opt.value)}
                                    style={{ fontSize: opt.preview }}
                                >
                                    {t(opt.labelKey)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Contrast */}
                    <div className="card mb-md">
                        <h3 className="mb-md">{t('contrast')}</h3>
                        <p className="mb-md">{t('contrast_desc')}</p>
                        <button
                            className={`btn btn-full ${state.settings.contrast === 'high' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={handleContrast}
                        >
                            {state.settings.contrast === 'high' ? `✓ ${t('on')}` : t('off')}
                        </button>
                    </div>

                    {/* Voice */}
                    <div className="card mb-md">
                        <h3 className="mb-md">{t('voice_guidance')}</h3>
                        <p className="mb-md">{t('voice_guidance_desc')}</p>
                        <div className="flex flex-col gap-sm">
                            <button
                                className={`btn btn-full ${state.settings.voiceEnabled ? 'btn-primary' : 'btn-secondary'}`}
                                onClick={handleVoice}
                            >
                                {state.settings.voiceEnabled ? `🔊 ${t('on')}` : `🔇 ${t('off')}`}
                            </button>
                            {state.settings.voiceEnabled && (
                                <button
                                    className={`btn btn-full ${state.settings.premiumVoice ? 'btn-accent' : 'btn-secondary'}`}
                                    onClick={handlePremiumVoice}
                                    style={state.settings.premiumVoice ? { background: 'var(--color-accent)', color: 'white' } : {}}
                                >
                                    {state.settings.premiumVoice ? t('premium_voice_on') : t('premium_voice_off')}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Delete */}
                    <div className="card mb-md" style={{ borderColor: 'var(--color-error)' }}>
                        <h3 className="mb-md">{t('delete_data')}</h3>
                        <p className="mb-md">{t('delete_data_desc')}</p>
                        <button className="btn btn-danger btn-full" onClick={handleDeleteData}>
                            {t('delete_data_btn')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
