import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AuthGuard from './components/AuthGuard';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import AiChat from './pages/AiChat';
import Login from './pages/Login';
import './index.css';

function AppLayout() {
    return (
        <div className="min-h-screen bg-cyber-black">
            <Navigation />
            <Outlet />
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route element={<AuthGuard />}>
                        <Route element={<AppLayout />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/campaigns" element={<Campaigns />} />
                            <Route path="/chat" element={<AiChat />} />
                        </Route>
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
