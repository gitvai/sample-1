import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
            <div className="px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="bg-indigo-600 p-1.5 sm:p-2 rounded-lg shadow-lg shadow-indigo-500/20">
                        <GraduationCap className="text-white" size={20} />
                    </div>
                    <h1 className="text-base sm:text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent italic">
                        EduPredict<span className="text-indigo-500">.AI</span>
                    </h1>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-6 lg:gap-8">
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

                <div className="flex items-center gap-3">
                    <div className="hidden lg:block">
                        <span className="text-xs text-slate-500 font-mono tracking-widest uppercase border border-slate-800 px-3 py-1 rounded-full bg-slate-950/50">
                            System v1.0.4
                        </span>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl">
                    <div className="px-4 py-4 space-y-2">
                        <Link
                            to="/"
                            onClick={closeMobileMenu}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive('/')
                                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                                }`}
                        >
                            <LayoutDashboard size={20} />
                            <span>Predictor</span>
                        </Link>
                        <Link
                            to="/analytics"
                            onClick={closeMobileMenu}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive('/analytics')
                                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                                }`}
                        >
                            <BarChart3 size={20} />
                            <span>Analytics</span>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
