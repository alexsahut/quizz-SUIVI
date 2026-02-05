import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import SuiviQuiz from './suivi-quiz.jsx'
import AdminDashboard from './AdminDashboard.jsx'
import './index.css'

const App = () => {
    const [isAdmin, setIsAdmin] = useState(false);

    // Simple hack to access admin: check for ?admin=true in URL
    const queryParams = new URLSearchParams(window.location.search);
    const showAdmin = queryParams.get('admin') === 'true';

    if (showAdmin || isAdmin) {
        return <AdminDashboard onBack={() => {
            // Remove ?admin=true from URL
            window.history.replaceState({}, document.title, window.location.pathname);
            setIsAdmin(false);
        }} />;
    }

    return (
        <>
            <SuiviQuiz />
            {/* Discreet button for admin (optional) */}
            <button
                onClick={() => setIsAdmin(true)}
                style={{
                    position: 'fixed', bottom: 10, right: 10,
                    background: 'none', border: 'none', color: '#ccc',
                    fontSize: 10, cursor: 'pointer', opacity: 0.3
                }}
            >
                Admin
            </button>
        </>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
