import { Trophy, Activity, BrainCircuit, AlertTriangle, Printer, CheckCircle2, XCircle } from 'lucide-react';

export default function ResultCard({ result }) {
    const handlePrint = () => {
        window.print();
    };

    if (!result) return (
        <div className="p-8 sm:p-10 md:p-12 bg-slate-900/30 border border-slate-800 border-dashed rounded-2xl sm:rounded-3xl text-center flex flex-col items-center justify-center animate-pulse">
            <BrainCircuit size={40} className="sm:w-12 sm:h-12 text-slate-800 mb-3 sm:mb-4" />
            <h3 className="text-sm sm:text-base font-bold text-slate-600 uppercase tracking-widest">Awaiting Input</h3>
            <p className="text-slate-700 text-[9px] sm:text-[10px] mt-2 font-medium">SUBMIT CREDENTIALS FOR NEURAL ANALYSIS</p>
        </div>
    );

    const getRiskColor = (level) => {
        switch (level) {
            case 'Low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'High': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
        }
    };

    return (
        <div className="p-4 sm:p-6 md:p-8 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl sm:rounded-3xl shadow-2xl animate-in zoom-in-95 duration-500 relative overflow-hidden group">
            {/* Print Overlay for browser print functionality */}
            <div className="absolute top-0 right-0 p-3 sm:p-4 md:p-6 no-print">
                <button
                    onClick={handlePrint}
                    className="p-1.5 sm:p-2 bg-slate-900 border border-slate-800 rounded-lg sm:rounded-xl text-slate-400 hover:text-white hover:border-slate-700 transition-all shadow-lg"
                    title="Download Report"
                >
                    <Printer size={16} className="sm:w-[18px] sm:h-[18px]" />
                </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                <div className="bg-indigo-600 p-1.5 sm:p-2 rounded-lg sm:rounded-xl shadow-lg shadow-indigo-500/20">
                    <Activity className="text-white" size={18} />
                </div>
                <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-black text-white italic tracking-tight leading-none">
                        Analysis <span className="text-indigo-500">Output</span>
                    </h3>
                    {result.student_name && (
                        <p className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1 sm:mt-2">
                            Report for: <span className="text-indigo-400">{result.student_name}</span>
                        </p>
                    )}
                </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-slate-950 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-slate-800 shadow-inner">
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1 sm:mb-2">Confidence Score</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white">{result.predicted_score.toFixed(1)}</span>
                            <span className="text-sm sm:text-base md:text-lg font-bold text-slate-600">pts</span>
                        </div>
                    </div>


                    <div className={`p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border flex flex-col justify-center items-center text-center ${result.result === 'Pass' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-rose-500/5 border-rose-500/20'}`}>
                        {result.result === 'Pass' ? (
                            <CheckCircle2 className="text-emerald-400 mb-1 sm:mb-2" size={20} />
                        ) : (
                            <XCircle className="text-rose-400 mb-1 sm:mb-2" size={20} />
                        )}
                        <span className={`text-base sm:text-lg md:text-xl font-black uppercase tracking-tighter ${result.result === 'Pass' ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {result.result}
                        </span>
                    </div>
                </div>

                <div className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border ${getRiskColor(result.risk_level)}`}>
                    <AlertTriangle size={18} className="sm:w-5 sm:h-5 flex-shrink-0" />
                    <div>
                        <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest">Risk Level: {result.risk_level}</h4>
                        <p className="text-[9px] sm:text-[10px] font-medium opacity-80 uppercase leading-tight mt-0.5">Statistical probability of academic failure</p>
                    </div>
                </div>

                <div className="p-4 sm:p-5 md:p-6 bg-slate-950/50 rounded-xl sm:rounded-2xl border border-slate-800 italic">
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-600 uppercase tracking-widest block mb-2 not-italic underline decoration-indigo-500 underline-offset-4">AI Observations</span>
                    <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
                        "{result.remarks}"
                    </p>
                </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 opacity-50">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase">Model Verified</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase italic">Ref: EDU-AI-{Math.floor(Math.random() * 10000)}</span>
            </div>
        </div>
    );
}
