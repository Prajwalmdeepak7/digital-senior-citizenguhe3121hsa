import { useState } from 'react'
import { useApp } from '../context/AppContext'

/**
 * useAI — Hook for interacting with Gemini 1.5 Flash.
 */
export function useAI() {
    const { state } = useApp()
    const [isLoading, setIsLoading] = useState(false)
    const apiKey = state.keys.gemini

    const askAssistant = async (userPrompt, context = '') => {
        if (!apiKey || !userPrompt) return 'I am sorry, I need an API key to help you.'

        setIsLoading(true)
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a patient, encouraging AI Assistant for Indian seniors who are learning to use a smartphone. 
                            The user's native language is ${state.language}. Speak in a simple, friendly manner (Grade 4 level).
                            Avoid technical jargon. If they are stuck on a lesson step, guide them gently.
                            Current Lesson Context: ${context}
                            
                            User asks: ${userPrompt}`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 2048
                    }
                })
            })

            if (!response.ok) {
                const errData = await response.json()
                console.error('Gemini API Error:', errData)
                throw new Error(errData.error?.message || 'Gemini API Failure')
            }

            const data = await response.json()
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't understand that. Could you try asking again?"
            setIsLoading(false)
            return text
        } catch (error) {
            console.error('Gemini Error:', error)
            setIsLoading(false)
            return "I am having a little trouble connecting to my brain. Please try again in a moment."
        }
    }

    return { askAssistant, isLoading }
}
