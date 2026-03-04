import { useState } from 'react'
import { useApp } from '../context/AppContext'

/**
 * useElevenLabs — Hook for premium text-to-speech using ElevenLabs API.
 */
export function useElevenLabs() {
    const { state } = useApp()
    const [isLoading, setIsLoading] = useState(false)
    const { elevenlabs: apiKey, elevenlabsVoiceId: voiceId } = state.keys

    const speakPremium = async (text) => {
        if (!apiKey || !voiceId || !text) return false

        setIsLoading(true)
        try {
            const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': apiKey
                },
                body: JSON.stringify({
                    text,
                    model_id: 'eleven_multilingual_v2', // Supports Indian languages
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.75
                    }
                })
            })

            if (!response.ok) throw new Error('ElevenLabs request failed')

            const blob = await response.blob()
            const url = URL.createObjectURL(blob)
            const audio = new Audio(url)

            return new Promise((resolve) => {
                audio.onended = () => {
                    URL.revokeObjectURL(url)
                    setIsLoading(false)
                    resolve(true)
                }
                audio.play().catch(e => {
                    console.error('Playback error:', e)
                    setIsLoading(false)
                    resolve(false)
                })
            })
        } catch (error) {
            console.error('ElevenLabs Error:', error)
            setIsLoading(false)
            return false
        }
    }

    return { speakPremium, isLoading }
}
