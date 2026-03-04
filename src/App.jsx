import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Landing from './pages/Landing'
import Welcome from './pages/Welcome'
import Journey from './pages/Journey'
import Lesson from './pages/Lesson'
import Certificate from './pages/Certificate'
import Settings from './pages/Settings'
import Admin from './pages/admin/Admin'

export default function App() {
    const { state } = useApp()

    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/day/:id" element={<Lesson />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
