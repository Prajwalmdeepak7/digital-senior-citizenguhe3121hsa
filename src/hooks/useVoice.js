import { useState, useCallback, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useElevenLabs } from './useElevenLabs'

/**
 * useVoice — Custom hook for text-to-speech.
 * Integrates ElevenLabs premium voice with browser fallback.
 */
export function useVoice() {
    const { state } = useApp()
    const { speakPremium } = useElevenLabs()
    const [isSpeaking, setIsSpeaking] = useState(false)
    const utteranceRef = useRef(null)

    const stop = useCallback(() => {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel()
            setIsSpeaking(false)
        }
    }, [])

    const speak = useCallback(async (text) => {
        if (!text || !state.settings.voiceEnabled) return

        stop()
        setIsSpeaking(true)

        // 1. Try Premium ElevenLabs if enabled
        if (state.settings.premiumVoice) {
            const success = await speakPremium(text)
            if (success) {
                setIsSpeaking(false)
                return
            }
            console.warn('ElevenLabs failed, falling back to Web Speech API')
        }

        // 2. Fallback to Browser Native Speech
        if (!window.speechSynthesis) {
            setIsSpeaking(false)
            return
        }

        const utterance = new SpeechSynthesisUtterance(text)
        utterance.rate = 0.85        // Slow, calm pace
        utterance.pitch = 1.0
        utterance.volume = 1.0

        // Target Indian languages or English
        const langMap = {
            hi: 'hi-IN', kn: 'kn-IN', bn: 'bn-IN', mr: 'mr-IN',
            ta: 'ta-IN', te: 'te-IN', ur: 'ur-IN', as: 'as-IN', en: 'en-GB'
        }
        const targetLang = langMap[state.language] || 'en-US'
        utterance.lang = targetLang

        // Try to pick a voice for the language
        const voices = window.speechSynthesis.getVoices()
        const voice = voices.find(v => v.lang.startsWith(targetLang)) ||
            voices.find(v => v.lang.startsWith('en'))

        if (voice) utterance.voice = voice

        utterance.onstart = () => setIsSpeaking(true)
        utterance.onend = () => setIsSpeaking(false)
        utterance.onerror = () => setIsSpeaking(false)

        utteranceRef.current = utterance
        window.speechSynthesis.speak(utterance)
    }, [state.settings.voiceEnabled, state.settings.premiumVoice, state.language, speakPremium, stop])

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel()
            }
        }
    }, [])

    return { speak, stop, isSpeaking }
}
