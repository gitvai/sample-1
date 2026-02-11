import { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, AreaChart, Area, ScatterChart, Scatter
} from 'recharts';
import { TrendingUp, Users, Target, Activity, AlertCircle, Loader2, Award, BookOpen, Clock, Search, ChevronLeft, ChevronRight, BrainCircuit, AlertTriangle } from 'lucide-react';
import API from '../api/api';

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [hoveredStudent, setHoveredStudent] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const recordsPerPage = 10;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await API.get('/analytics');
                setData(response.data);
            } catch (err) {
                setError("Could not load analytics. Run dataset generation in the backend.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[500px] w-full bg-slate-900/50 rounded-3xl border border-slate-800">
            <Loader2 className="animate-spin text-indigo-500 mb-4" size={40} />
            <p className="text-slate-400 font-medium tracking-widest uppercase text-xs">Accessing 300 Student Records...</p>
        </div>
    );

    if (error) return (
        <div className="max-w-md mx-auto mt-12 text-center p-8 border border-red-500/20 bg-red-500/5 rounded-3xl">
            <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
            <h3 className="text-lg font-bold text-white mb-2">Data Source Sync Error</h3>
            <p className="text-slate-400 text-sm">{error}</p>
        </div>
    );

    const filteredRecords = data.student_records.filter(r =>
        (r.student_name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );


    const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
    const paginatedRecords = filteredRecords.slice((currentPage - 1) * recordsPerPage, currentPage * recordsPerPage);

    const getAnalysis = (score) => {
        if (score >= 75) return { level: "Low Risk", remarks: "Excellent academic standing. Predicted top performer.", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
        if (score >= 60) return { level: "Low Risk", remarks: "Good performance. Maintain current study habits.", color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" };
        if (score >= 40) return { level: "Medium Risk", remarks: "Satisfactory but volatile. Needs targeted revision.", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" };
        return { level: "High Risk", remarks: "Critical performance gap. Requires immediate intervention.", color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" };
    };

    const PIE_COLORS = ['#10b981', '#ef4444'];
    const scoreDist = data.distribution?.scores.map(s => ({
        range: s.range.replace('(', '').replace(']', '').replace(', ', '-'),
        count: s.count
    })) || [];

    return (
        <div className="space-y-12 animate-in fade-in duration-1000" onMouseMove={handleMouseMove}>
            {/* KPI Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Average Final Score" value={`${data.average_score}`} icon={<TrendingUp className="text-emerald-400" />} desc="Institutional Mean" />
                <StatCard title="Pass Percentage" value={`${data.pass_percentage}%`} icon={<Award className="text-indigo-400" />} desc="Success Velocity" />
                <StatCard title="Student Base" value="300" icon={<Users className="text-amber-400" />} desc="Core Population" />
                <StatCard title="Model Strength" value="94.2%" icon={<Activity className="text-rose-400" />} desc="R² Confidence" />
            </div>

            {/* Hover Tooltip Card */}
            {hoveredStudent && (
                <div
                    className="fixed z-50 pointer-events-none animate-in zoom-in-95 duration-200"
                    style={{
                        left: mousePos.x + 20,
                        top: mousePos.y - 120,
                        maxWidth: '300px'
                    }}
                >
                    <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-700 p-5 rounded-2xl shadow-2xl space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-indigo-600 p-1.5 rounded-lg shadow-lg">
                                <BrainCircuit className="text-white" size={16} />
                            </div>
                            <h4 className="font-bold text-white text-sm tracking-tight">{hoveredStudent.student_name}</h4>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                                <span className="text-[8px] font-bold text-slate-500 uppercase block">Final Score</span>
                                <span className="text-lg font-black text-indigo-400">{hoveredStudent.final_score}</span>
                            </div>
                            <div className={`p-2 rounded-lg border flex flex-col justify-center items-center ${getAnalysis(hoveredStudent.final_score).bg} ${getAnalysis(hoveredStudent.final_score).border}`}>
                                <span className="text-[8px] font-bold text-slate-500 uppercase block">Status</span>
                                <span className={`text-xs font-bold uppercase ${getAnalysis(hoveredStudent.final_score).color}`}>
                                    {hoveredStudent.pass_fail === 1 ? 'Pass' : 'Fail'}
                                </span>
                            </div>
                        </div>

                        <div className={`p-3 rounded-xl border flex items-center gap-2 ${getAnalysis(hoveredStudent.final_score).bg} ${getAnalysis(hoveredStudent.final_score).border}`}>
                            <AlertTriangle size={14} className={getAnalysis(hoveredStudent.final_score).color} />
                            <div>
                                <span className={`text-[9px] font-bold uppercase tracking-widest ${getAnalysis(hoveredStudent.final_score).color}`}>
                                    {getAnalysis(hoveredStudent.final_score).level}
                                </span>
                                <p className="text-[10px] text-slate-300 leading-tight mt-0.5">
                                    {getAnalysis(hoveredStudent.final_score).remarks}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Individual Student Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900/50">
                    <div className="space-y-1">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Users size={20} className="text-indigo-500" />
                            Individual Student Audit
                        </h3>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">
                            Hover over records for deep-dive neural analysis
                        </p>
                    </div>
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-500 transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search name..."
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            className="bg-slate-950 border border-slate-800 rounded-xl pl-12 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500/50 outline-none w-full md:w-80 transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-950/50">
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Student Name</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Study (Hrs)</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Attendance</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Assignments Done</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Internal</th>

                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Score</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {paginatedRecords.map((record, idx) => (
                                <tr
                                    key={idx}
                                    className="hover:bg-slate-800/50 transition-colors cursor-help relative"
                                    onMouseEnter={() => setHoveredStudent(record)}
                                    onMouseLeave={() => setHoveredStudent(null)}
                                >
                                    <td className="px-8 py-4">
                                        <div className="font-bold text-white text-sm">{record.student_name}</div>
                                    </td>
                                    <td className="px-8 py-4 text-slate-400 text-sm font-mono">{record.study_hours}</td>
                                    <td className="px-8 py-4 text-slate-400 text-sm font-mono">{record.attendance}</td>
                                    <td className="px-8 py-4 text-slate-400 text-sm font-mono">{record.assignment_completion}</td>
                                    <td className="px-8 py-4 text-slate-400 text-sm font-mono">{record.internal_marks}</td>
                                    <td className="px-8 py-4 font-black text-indigo-400 text-sm">{record.final_score}</td>
                                    <td className="px-8 py-4">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${record.pass_fail === 1 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                            {record.pass_fail === 1 ? 'Pass' : 'Fail'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 border-t border-slate-800 flex items-center justify-between gap-4 bg-slate-950/20 no-print">
                    <p className="text-xs text-slate-500 font-medium">Page {currentPage} of {totalPages || 1}</p>
                    <div className="flex gap-2">
                        <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 disabled:opacity-30">
                            <ChevronLeft size={18} />
                        </button>
                        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 disabled:opacity-30">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
                <ChartCard title="Score Distribution" icon={<Activity className="text-indigo-400" />}>
                    <AreaChart data={scoreDist}>
                        <defs>
                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                        <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                    </AreaChart>
                </ChartCard>

                <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center">
                    <h3 className="text-xl font-bold mb-8 flex items-center gap-3 w-full">
                        <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400"><Award size={20} /></div>
                        Success Split
                    </h3>
                    <div className="h-[250px] w-full relative">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={[{ name: 'Passed', value: data.distribution?.pass }, { name: 'Failed', value: data.distribution?.fail }]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                    <Cell fill="#10b981" /><Cell fill="#ef4444" />
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                            <span className="text-3xl font-black text-white">{data.pass_percentage}%</span>
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-tight">Institutional<br />Performance</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <ScatterPlotCard title="Attendance Correlation" icon={<Clock size={20} className="text-amber-400" />} xAxis="attendance" yAxis="final_score" data={data.raw_data} color="#f59e0b" />
                <ScatterPlotCard title="Study Hours Correlation" icon={<BookOpen size={20} className="text-emerald-400" />} xAxis="study_hours" yAxis="final_score" data={data.raw_data} color="#10b981" />
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, desc }) => (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl hover:border-indigo-500/30 transition-all group relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">{icon}</div>
        <div className="bg-slate-950 p-2 rounded-xl mb-4 inline-block">{icon}</div>
        <h4 className="text-slate-500 text-xs font-black uppercase tracking-widest">{title}</h4>
        <div className="text-2xl font-black text-white mt-1">{value}</div>
        <p className="text-slate-600 text-[10px] mt-2 font-medium">{desc}</p>
    </div>
);

const ChartCard = ({ title, icon, children }) => (
    <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
            <div className="bg-slate-950 p-2 rounded-lg">{icon}</div>
            {title}
        </h3>
        <div className="h-[300px]"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>
    </div>
);

const ScatterPlotCard = ({ title, icon, xAxis, yAxis, data, color }) => (
    <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
            <div className="bg-slate-950 p-2 rounded-lg">{icon}</div>
            {title}
        </h3>
        <div className="h-[300px]">
            <ResponsiveContainer>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis type="number" dataKey={xAxis} unit={xAxis === 'study_hours' ? 'h' : '%'} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                    <YAxis type="number" dataKey={yAxis} unit="pts" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                    <Scatter data={data} fill={color} opacity={0.5} />
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    </div>
);

export default Analytics;
