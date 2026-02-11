import { useState } from "react";
import StudentForm from "../components/StudentForm";
import ResultCard from "../components/ResultCard";
import Analytics from "../components/Analytics";
import { BrainCircuit, ChevronDown, Sparkles } from "lucide-react";

export default function Dashboard() {
    const [result, setResult] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const scrollToAnalytics = () => {
        document.getElementById('analytics-section').scrollIntoView({ behavior: 'smooth' });
    };

    const handleNewPrediction = (newResult) => {
        setResult(newResult);
        // Trigger Analytics refresh
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            {/* Hero Section */}
            <section className="relative pt-12 sm:pt-16 md:pt-20 pb-10 sm:pb-12 md:pb-16 px-4 sm:px-6 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] sm:h-[500px] bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl pointer-events-none -z-10"></div>

                <div className="max-w-6xl mx-auto text-center space-y-4 sm:space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                        <Sparkles size={12} className="animate-pulse" />
                        Empowering Modern Classrooms
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter leading-none px-4">
                        Predictive <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 italic">Academic</span> <br className="hidden sm:block" />
                        Intelligence Engine
                    </h1>

                    <p className="text-slate-500 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto font-medium leading-relaxed px-4">
                        Harnessing supervised learning to forecast student performance,
                        detect at-risk patterns, and deliver data-driven intervention reports with extreme precision.
                    </p>

                    <div className="pt-6 sm:pt-8 flex justify-center gap-4 no-print">
                        <button
                            onClick={scrollToAnalytics}
                            className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-900 border border-slate-800 rounded-2xl font-bold text-xs sm:text-sm text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all flex items-center gap-2 group"
                        >
                            Discover Insights
                            <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Main Analysis Engine */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start relative">
                <div className="space-y-4 w-full">
                    <div className="flex items-center gap-3 mb-2 px-2">
                        <BrainCircuit className="text-indigo-500" size={20} />
                        <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">Forecasting Unit</h2>
                    </div>
                    <StudentForm setResult={handleNewPrediction} />
                </div>

                <div className="lg:sticky lg:top-24 space-y-6 sm:space-y-8 w-full">
                    <div className="flex items-center gap-3 mb-2 px-2">
                        <Sparkles className="text-emerald-500" size={20} />
                        <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter">Real-time Report</h2>
                    </div>
                    <ResultCard result={result} />
                </div>
            </section>

            {/* Full Analytics Section */}
            <section id="analytics-section" className="border-t border-slate-900 bg-slate-950/50 py-16 sm:py-20 md:py-24 px-4 sm:px-6 no-print">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12 sm:mb-16 text-center space-y-3 sm:space-y-4">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight uppercase">Cohort Analytics</h2>
                        <p className="text-slate-500 text-xs sm:text-sm font-medium max-w-xl mx-auto italic px-4">
                            "Visualizing global performance metrics across the 300-student historical baseline."
                        </p>
                    </div>
                    <Analytics key={refreshKey} />
                </div>
            </section>
        </div>
    );
}
