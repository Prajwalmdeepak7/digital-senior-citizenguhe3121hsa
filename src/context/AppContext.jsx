import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext(null)

const STORAGE_KEY = 'dc_seniors_state'

const defaultState = {
    currentDay: 1,
    completedDays: [],
    currentStep: 0,       // 0=intro, 1=demo, 2=sandbox, 3=quiz, 4=action
    userName: '',
    language: 'en',       // en | hi | kn | bn | mr | ta | te | ur | as
    settings: {
        textSize: 'normal',  // normal | large | xlarge
        contrast: 'normal',  // normal | high
        voiceEnabled: true,
        helpPhone: '+1-800-555-0100',
        premiumVoice: true
    },
    keys: {
        gemini: 'AIzaSyB6UGWpHEUQjhSJ0pZ8zszO7KMdkkzA_so',
        elevenlabs: 'sk_583e9f8506ed40e08034fe9cbea287c1a7d9e8cf1cc8f67e',
        elevenlabsVoiceId: '7qBNUtXRGP0jPi0H4r8k'
    },
    streak: 0,
    lastVisit: null,
    analytics: [],
    adminLessonOverrides: {}
}

const getInitialState = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState
    } catch (e) {
        return defaultState
    }
}

function reducer(state, action) {
    switch (action.type) {
        case 'SET_USER_NAME':
            return { ...state, userName: action.payload }

        case 'SET_LANGUAGE':
            return { ...state, language: action.payload }

        case 'SET_CURRENT_DAY':
            return { ...state, currentDay: action.payload, currentStep: 0 }

        case 'SET_CURRENT_STEP':
            return { ...state, currentStep: action.payload }

        case 'COMPLETE_DAY': {
            const day = action.payload
            if (state.completedDays.includes(day)) return state
            return {
                ...state,
                completedDays: [...state.completedDays, day],
                currentDay: Math.min(day + 1, 7)
            }
        }

        case 'UPDATE_SETTINGS':
            return { ...state, settings: { ...state.settings, ...action.payload } }

        case 'UPDATE_STREAK': {
            const today = new Date().toDateString()
            if (state.lastVisit === today) return state
            const yesterday = new Date(Date.now() - 86400000).toDateString()
            const newStreak = state.lastVisit === yesterday ? state.streak + 1 : 1
            return { ...state, streak: newStreak, lastVisit: today }
        }

        case 'LOG_EVENT':
            return {
                ...state,
                analytics: [...state.analytics, {
                    ...action.payload,
                    timestamp: new Date().toISOString()
                }]
            }

        case 'SAVE_ADMIN_OVERRIDE':
            return {
                ...state,
                adminLessonOverrides: {
                    ...state.adminLessonOverrides,
                    [action.payload.dayId]: action.payload.data
                }
            }

        case 'DELETE_ALL_DATA':
            localStorage.removeItem(STORAGE_KEY)
            return { ...defaultState }

        case 'HYDRATE':
            return { ...defaultState, ...action.payload }

        default:
            return state
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, defaultState, getInitialState)

    // No longer need mount-time hydration as it's done via lazy initializer
    /*
    useEffect(() => {
        ...
    }, [])
    */

    // Persist to localStorage on every state change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        } catch (e) {
            console.warn('Could not save progress:', e)
        }
    }, [state])

    // Apply settings to DOM
    useEffect(() => {
        document.documentElement.setAttribute('data-text-size', state.settings.textSize)
        document.documentElement.setAttribute('data-contrast', state.settings.contrast)
    }, [state.settings.textSize, state.settings.contrast])

    // Track streak on mount
    useEffect(() => {
        dispatch({ type: 'UPDATE_STREAK' })
    }, [])

    const logEvent = (eventName, data = {}) => {
        dispatch({ type: 'LOG_EVENT', payload: { event: eventName, ...data } })
    }

    return (
        <AppContext.Provider value={{ state, dispatch, logEvent }}>
            {children}
        </AppContext.Provider>
    )
}

export function useApp() {
    const context = useContext(AppContext)
    if (!context) throw new Error('useApp must be used inside AppProvider')
    return context
}
