import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { languages } from '../data/translations'
import './LanguageSelect.css'

export default function LanguageSelect() {
    const { dispatch } = useApp()
    const navigate = useNavigate()

    const handleSelect = (langId) => {
        dispatch({ type: 'SET_LANGUAGE', payload: langId })
        navigate('/welcome')
    }

    return (
        <div className="language-screen screen">
            <div className="language-content container text-center">
                <h1 className="mb-lg">Choose Your Language</h1>
                <p className="mb-xl">अपनी भाषा चुनें</p>

                <div className="language-grid">
                    {languages.map(lang => (
                        <button
                            key={lang.id}
                            className="language-card"
                            onClick={() => handleSelect(lang.id)}
                        >
                            <span className="language-emoji">{lang.emoji}</span>
                            <span className="language-native">{lang.native}</span>
                            <span className="language-name">{lang.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
