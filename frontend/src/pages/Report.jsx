import { useNavigate } from 'react-router-dom';
import Analytics from '../components/Analytics';
import { BarChart3, ChevronLeft } from 'lucide-react';

const Report = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 md:space-y-12 pb-16 sm:pb-20 md:pb-24">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                        Institutional Audit System
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight">
                        Performance <span className="text-emerald-400">Intelligence</span>
                    </h1>
                    <p className="text-slate-500 text-xs sm:text-sm font-medium">
                        Analysis based on the generated baseline dataset of 300 student records.
                    </p>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-indigo-400 font-bold text-xs sm:text-sm bg-indigo-400/5 hover:bg-indigo-400/10 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-indigo-400/10 transition-all active:scale-95 w-fit"
                >
                    <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
                    Back to Predictor
                </button>
            </header>

            <Analytics />

            {/* Audit Log / Table Placeholder */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8">
                <h3 className="text-base sm:text-lg font-bold text-slate-300 mb-4 sm:mb-6 flex items-center gap-2">
                    <BarChart3 size={16} className="sm:w-[18px] sm:h-[18px] text-indigo-400" />
                    Data Integrity Baseline
                </h3>
                <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center justify-between p-4 sm:p-6 bg-slate-950 rounded-xl sm:rounded-2xl border border-slate-800/50">
                    <div className="space-y-1 text-center md:text-left">
                        <p className="text-white font-bold text-sm sm:text-base">300 Record Trace</p>
                        <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-tighter">Phase 1 Dataset Generation Verified</p>
                    </div>
                    <div className="flex gap-3 sm:gap-4">
                        <div className="text-center px-3 sm:px-4 border-r border-slate-800">
                            <p className="text-xl sm:text-2xl font-black text-white">10.0</p>
                            <p className="text-[9px] sm:text-[10px] text-slate-500 uppercase">Max Study</p>
                        </div>
                        <div className="text-center px-3 sm:px-4 border-r border-slate-800">
                            <p className="text-xl sm:text-2xl font-black text-white">100</p>
                            <p className="text-[9px] sm:text-[10px] text-slate-500 uppercase">Max Atten.</p>
                        </div>
                        <div className="text-center px-3 sm:px-4">
                            <p className="text-xl sm:text-2xl font-black text-white">30</p>
                            <p className="text-[9px] sm:text-[10px] text-slate-500 uppercase">Max Int.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Report;
