import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navigation() {
    const location = useLocation();
    const { user, signOut } = useAuth();

    const navItems = [
        { path: '/', label: 'War Room', icon: '📊' },
        { path: '/campaigns', label: 'Campaigns', icon: '🎯' },
        { path: '/chat', label: 'Grok AI', icon: '💬' },
    ];

    return (
        <nav className="bg-cyber-dark border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyber-cyan to-cyber-blue rounded-lg flex items-center justify-center shadow-neon-cyan">
                            <span className="text-cyber-black font-bold text-xl">G</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-cyber-cyan">Grok AdMaster</h1>
                            <p className="text-xs text-gray-500">AI War Room</p>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex gap-2">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`px-4 py-2 rounded-lg font-medium transition-all ${isActive
                                            ? 'bg-cyber-cyan text-cyber-black shadow-neon-cyan'
                                            : 'text-gray-400 hover:text-gray-100 hover:bg-cyber-darker'
                                        }`}
                                >
                                    <span className="mr-2">{item.icon}</span>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Info & Logout */}
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-cyber-lime rounded-full animate-pulse" />
                            <span className="text-sm text-gray-400">Live</span>
                        </div>
                        {user && (
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-400 hidden md:inline">
                                    {user.email}
                                </span>
                                <button
                                    onClick={signOut}
                                    className="px-3 py-1 text-sm text-gray-400 border border-gray-700 rounded-lg hover:text-gray-100 hover:border-gray-500 transition-all"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
