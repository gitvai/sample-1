import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Report from "./pages/Report";
import Navbar from "./components/Navbar";

function App() {
    return (
        <div className="min-h-screen bg-slate-950">
            <Navbar />
            <div className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/analytics" element={<Report />} />
                </Routes>
            </div>


            <footer className="py-8 sm:py-10 md:py-12 border-t border-slate-900 bg-slate-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
                    <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">EduPredict.AI &copy; 2026</p>
                    <div className="flex gap-3 sm:gap-4 items-center">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-[10px] text-slate-500 font-mono uppercase">System Online</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
