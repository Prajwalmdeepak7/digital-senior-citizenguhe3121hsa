import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import lessons from '../../data/lessons'
import './Admin.css'

export default function Admin() {
    const { state, dispatch } = useApp()
    const [activeTab, setActiveTab] = useState('analytics')
    const [editingDay, setEditingDay] = useState(null)

    return (
        <div className="admin-screen screen">
            <div className="admin-header">
                <h1>📊 Admin Panel</h1>
                <p>Manage lessons, settings, and view analytics</p>
            </div>

            <div className="admin-tabs">
                {['analytics', 'lessons', 'settings'].map(tab => (
                    <button
                        key={tab}
                        className={`admin-tab ${activeTab === tab ? 'admin-tab-active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab === 'analytics' && '📊 '}
                        {tab === 'lessons' && '📝 '}
                        {tab === 'settings' && '⚙️ '}
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            <div className="admin-content">
                {activeTab === 'analytics' && <AnalyticsView analytics={state.analytics} completedDays={state.completedDays} />}
                {activeTab === 'lessons' && (
                    <LessonsEditor
                        editingDay={editingDay}
                        setEditingDay={setEditingDay}
                        overrides={state.adminLessonOverrides}
                        dispatch={dispatch}
                    />
                )}
                {activeTab === 'settings' && <AdminSettings state={state} dispatch={dispatch} />}
            </div>
        </div>
    )
}

function AnalyticsView({ analytics, completedDays }) {
    // Count events
    const eventCounts = analytics.reduce((acc, e) => {
        acc[e.event] = (acc[e.event] || 0) + 1
        return acc
    }, {})

    const totalLessonsStarted = analytics.filter(e => e.event === 'lesson_started').length
    const totalLessonsCompleted = analytics.filter(e => e.event === 'lesson_completed').length
    const sandboxSuccesses = analytics.filter(e => e.event === 'sandbox_success').length
    const helpClicks = analytics.filter(e => e.event === 'help_clicked').length
    const courseCompleted = analytics.some(e => e.event === 'course_completed')

    // Drop-off analysis
    const startedDays = [...new Set(analytics.filter(e => e.event === 'lesson_started').map(e => e.day))]
    const completedDaysUnique = [...new Set(analytics.filter(e => e.event === 'lesson_completed').map(e => e.day))]
    const droppedDays = startedDays.filter(d => !completedDaysUnique.includes(d))

    return (
        <div className="analytics-view">
            <h2 className="mb-lg">Overview</h2>

            <div className="analytics-grid">
                <div className="analytics-card">
                    <div className="analytics-number">{totalLessonsStarted}</div>
                    <div className="analytics-label">Lessons Started</div>
                </div>
                <div className="analytics-card">
                    <div className="analytics-number">{totalLessonsCompleted}</div>
                    <div className="analytics-label">Lessons Completed</div>
                </div>
                <div className="analytics-card">
                    <div className="analytics-number">{sandboxSuccesses}</div>
                    <div className="analytics-label">Sandbox Successes</div>
                </div>
                <div className="analytics-card">
                    <div className="analytics-number">{helpClicks}</div>
                    <div className="analytics-label">Help Clicks</div>
                </div>
            </div>

            <div className="card mt-lg">
                <h3 className="mb-md">Completion Rate</h3>
                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${(completedDays.length / 7) * 100}%` }}
                    />
                </div>
                <p className="mt-sm">{completedDays.length} of 7 days completed ({Math.round((completedDays.length / 7) * 100)}%)</p>
            </div>

            {droppedDays.length > 0 && (
                <div className="card mt-md" style={{ borderColor: 'var(--color-warning)' }}>
                    <h3 className="mb-sm">⚠️ Drop-off Points</h3>
                    <p>Lessons started but not completed: Day {droppedDays.join(', Day ')}</p>
                </div>
            )}

            <div className="card mt-md">
                <h3 className="mb-sm">Course Status</h3>
                <p>{courseCompleted ? '✅ Course completed!' : '⏳ Course in progress'}</p>
            </div>

            <div className="card mt-md">
                <h3 className="mb-md">Event Log (Last 20)</h3>
                <div className="event-log">
                    {analytics.slice(-20).reverse().map((e, i) => (
                        <div key={i} className="event-row">
                            <span className="event-name">{e.event}</span>
                            {e.day && <span className="event-detail">Day {e.day}</span>}
                            <span className="event-time">
                                {new Date(e.timestamp).toLocaleTimeString()}
                            </span>
                        </div>
                    ))}
                    {analytics.length === 0 && <p style={{ color: 'var(--color-text-muted)' }}>No events yet</p>}
                </div>
            </div>
        </div>
    )
}

function LessonsEditor({ editingDay, setEditingDay, overrides, dispatch }) {
    const [editData, setEditData] = useState({})

    const startEditing = (day) => {
        const lesson = lessons.find(l => l.day === day)
        const override = overrides[day] || {}
        setEditData({
            introGreeting: override.introGreeting || lesson.intro.greeting,
            introMessage: override.introMessage || lesson.intro.message,
            introVoice: override.introVoice || lesson.intro.voiceScript,
            actionTitle: override.actionTitle || lesson.realWorldAction.title,
            actionDesc: override.actionDesc || lesson.realWorldAction.description
        })
        setEditingDay(day)
    }

    const saveEdit = () => {
        dispatch({
            type: 'SAVE_ADMIN_OVERRIDE',
            payload: { dayId: editingDay, data: editData }
        })
        setEditingDay(null)
    }

    return (
        <div className="lessons-editor">
            <h2 className="mb-lg">Edit Lessons</h2>

            {editingDay === null ? (
                <div className="lesson-list">
                    {lessons.map(lesson => (
                        <div key={lesson.day} className="card mb-sm card-interactive" onClick={() => startEditing(lesson.day)}>
                            <div className="flex items-center gap-md">
                                <span style={{ fontSize: '28px' }}>{lesson.emoji}</span>
                                <div>
                                    <strong>Day {lesson.day}: {lesson.title}</strong>
                                    <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>{lesson.subtitle}</p>
                                </div>
                                <span style={{ marginLeft: 'auto' }}>✏️</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="lesson-edit-form">
                    <button className="btn btn-ghost mb-md" onClick={() => setEditingDay(null)}>
                        ← Back to list
                    </button>

                    <h3>Editing Day {editingDay}</h3>

                    <div className="form-group">
                        <label>Intro Greeting</label>
                        <input
                            className="settings-input"
                            value={editData.introGreeting}
                            onChange={e => setEditData({ ...editData, introGreeting: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Intro Message</label>
                        <textarea
                            className="settings-input"
                            rows={3}
                            value={editData.introMessage}
                            onChange={e => setEditData({ ...editData, introMessage: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Voice Script</label>
                        <textarea
                            className="settings-input"
                            rows={4}
                            value={editData.introVoice}
                            onChange={e => setEditData({ ...editData, introVoice: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Action Title</label>
                        <input
                            className="settings-input"
                            value={editData.actionTitle}
                            onChange={e => setEditData({ ...editData, actionTitle: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Action Description</label>
                        <textarea
                            className="settings-input"
                            rows={2}
                            value={editData.actionDesc}
                            onChange={e => setEditData({ ...editData, actionDesc: e.target.value })}
                        />
                    </div>

                    <button className="btn btn-primary btn-full mt-lg" onClick={saveEdit}>
                        ✓ Save Changes
                    </button>
                </div>
            )}
        </div>
    )
}

function AdminSettings({ state, dispatch }) {
    return (
        <div>
            <h2 className="mb-lg">Admin Settings</h2>

            <div className="card mb-md">
                <h3 className="mb-md">Help Phone Number</h3>
                <p className="mb-sm">The number users call when they tap "Call for Help"</p>
                <input
                    type="tel"
                    className="settings-input"
                    value={state.settings.helpPhone}
                    onChange={e => dispatch({ type: 'UPDATE_SETTINGS', payload: { helpPhone: e.target.value } })}
                />
            </div>

            <div className="card mb-md">
                <h3 className="mb-md">Reset All User Data</h3>
                <p className="mb-sm">Clears all progress and analytics for this user.</p>
                <button
                    className="btn btn-danger btn-full"
                    onClick={() => {
                        if (window.confirm('Delete all user data? This cannot be undone.')) {
                            dispatch({ type: 'DELETE_ALL_DATA' })
                        }
                    }}
                >
                    🗑️ Reset Everything
                </button>
            </div>
        </div>
    )
}
