import { useState } from "react";
import { Send, Loader2, Sparkles } from "lucide-react";
import API from "../api/api";

export default function StudentForm({ setResult }) {
    const [form, setForm] = useState({
        student_name: "",
        study_hours: "",
        attendance: "",
        assignment_completion: "",
        internal_marks: "",
        internal_marks_total: "30",
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const submitData = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Normalize internal marks to a 30-point scale for the ML model
            const obtained = parseInt(form.internal_marks, 10) || 0;
            const total = parseInt(form.internal_marks_total, 10) || 30;
            const normalizedInternal = (obtained / total) * 30;

            const response = await API.post(`/student-report?student_name=${encodeURIComponent(form.student_name)}`, {
                study_hours: parseInt(form.study_hours, 10),
                attendance: parseInt(form.attendance, 10),
                assignment_completion: parseInt(form.assignment_completion, 10),
                internal_marks: normalizedInternal
            });

            setResult({ ...response.data, student_name: form.student_name });
        } catch (err) {
            console.error("Prediction failed", err);
        } finally {
            setLoading(false);
        }
    };

    const regularFields = ['study_hours', 'attendance', 'assignment_completion'];
    const limits = {
        study_hours: "(0-10 Hours/Day)",
        attendance: "(0-100 Score)",
        assignment_completion: "(0-10 Completed)",
    };

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden group max-w-xl mx-auto">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles size={120} />
            </div>

            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
                Student Credentials
            </h2>

            <form onSubmit={submitData} className="space-y-6">
                {/* Full Name */}
                <div>
                    <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
                        Student Full Name
                    </label>
                    <input
                        name="student_name"
                        type="text"
                        required
                        placeholder="Enter full name"
                        onChange={handleChange}
                        value={form.student_name}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    />
                </div>

                {/* Regular Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                    {regularFields.map((key) => (
                        <div key={key}>
                            <label className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    {key.replace("_", " ")}
                                </span>
                                <span className="text-[10px] font-mono text-indigo-400 opacity-60">
                                    {limits[key]}
                                </span>
                            </label>
                            <input
                                name={key}
                                type="number"
                                required
                                step="1"
                                placeholder={`Enter value`}
                                onChange={handleChange}
                                onKeyDown={(e) => (e.key === '.' || e.key === 'e') && e.preventDefault()}
                                value={form[key]}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                            />
                        </div>
                    ))}
                </div>

                {/* Internal Marks Section - Double Input */}
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 space-y-4">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest text-center">
                        Internal Assessment Performance
                    </label>
                    <div className="grid grid-cols-2 gap-6 relative">
                        <div>
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter mb-2 block">Obtained</span>
                            <input
                                name="internal_marks"
                                type="number"
                                required
                                step="1"
                                placeholder="Marks"
                                onChange={handleChange}
                                onKeyDown={(e) => (e.key === '.' || e.key === 'e') && e.preventDefault()}
                                value={form.internal_marks}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-4 text-white text-center text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter mb-2 block">Out Of</span>
                            <input
                                name="internal_marks_total"
                                type="number"
                                required
                                step="1"
                                placeholder="Total"
                                onChange={handleChange}
                                onKeyDown={(e) => (e.key === '.' || e.key === 'e') && e.preventDefault()}
                                value={form.internal_marks_total}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-4 text-slate-400 text-center text-lg font-bold focus:ring-2 focus:ring-slate-700 outline-none"
                            />
                        </div>
                        <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 text-2xl font-black text-slate-700 pointer-events-none">/</div>
                    </div>
                    <p className="text-[10px] text-slate-500 text-center font-medium italic">
                        "Model will automatically normalize your score to the standard 30-point baseline."
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-500/20 active:scale-95 mt-4"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                    {loading ? "Processing Analysis..." : "Run ML Engine"}
                </button>
            </form>
        </div>
    );
}
