import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, BarChart3 } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
                    <GraduationCap className="text-white" size={24} />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent italic">
                    EduPredict<span className="text-indigo-500">.AI</span>
                </h1>
            </div>

            <div className="flex gap-8">
                <Link
                    to="/"
                    className={`flex items-center gap-2 font-medium transition-colors ${isActive('/') ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
                >
                    <LayoutDashboard size={18} />
                    <span>Predictor</span>
                </Link>
                <Link
                    to="/analytics"
                    className={`flex items-center gap-2 font-medium transition-colors ${isActive('/analytics') ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
                >
                    <BarChart3 size={18} />
                    <span>Analytics</span>
                </Link>
            </div>

            <div className="hidden md:block">
                <span className="text-xs text-slate-500 font-mono tracking-widest uppercase border border-slate-800 px-3 py-1 rounded-full bg-slate-950/50">
                    System v1.0.4
                </span>
            </div>
        </nav>
    );
};

export default Navbar;
