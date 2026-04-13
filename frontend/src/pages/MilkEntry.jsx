import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { IndianRupee, Save } from 'lucide-react';

const MilkEntry = () => {
    const [clients, setClients] = useState([]);
    const [formData, setFormData] = useState({
        client: '',
        clientId: '',
        date: new Date().toISOString().split('T')[0],
        session: 'AM',
        weight: '',
        snf: '',
        fat: '',
        rate: '',
    });

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/clients');
                setClients(res.data);
            } catch(e) {}
        };
        fetchClients();
    }, []);

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleClientChange = async (e) => {
        const selected = clients.find(c => c._id === e.target.value);
        let updates = { client: selected?._id || '', clientId: selected?.clientId || '' };
        
        // Smart feature: Auto-fill latest SNF, Fat, Rate
        if(selected) {
            try {
                const res = await axios.get('http://localhost:5000/api/milk', {
                    params: { clientId: selected.clientId }
                });
                if(res.data && res.data.length > 0) {
                    const lastEntry = res.data[res.data.length - 1]; // Assuming sorted by date ascending in controller
                    updates.snf = lastEntry.snf;
                    updates.fat = lastEntry.fat;
                    updates.rate = lastEntry.rate;
                    toast.success("Auto-filled from previous entry");
                }
            } catch(e) {}
        }
        setFormData({ ...formData, ...updates });
    };

    const total = (parseFloat(formData.weight) || 0) * (parseFloat(formData.rate) || 0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/milk', {
                ...formData,
                weight: parseFloat(formData.weight),
                snf: parseFloat(formData.snf),
                fat: parseFloat(formData.fat),
                rate: parseFloat(formData.rate),
                total
            });
            toast.success('Milk entry saved successfully!');
            setFormData({ ...formData, weight: '' }); // keep snf, fat, rate for fast consecutive entries
        } catch (error) {
            toast.error('Error saving entry');
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-10 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Daily Milk Entry</h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-soft border border-slate-100 p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Select Client</label>
                        <select required className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" onChange={handleClientChange} value={formData.client}>
                            <option value="">-- Choose Client --</option>
                            {clients.map(c => (
                                <option key={c._id} value={c._id}>{c.clientId} - {c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Entry Date</label>
                        <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" />
                    </div>
                </div>

                <div className="flex space-x-4 border-b border-slate-100 pb-6">
                    <label className={`flex-1 flex items-center justify-center space-x-2 p-3 rounded-xl border-2 cursor-pointer transition-colors ${formData.session === 'AM' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-100 bg-white text-slate-500 hover:bg-slate-50'}`}>
                        <input type="radio" name="session" value="AM" checked={formData.session === 'AM'} onChange={handleChange} className="sr-only" />
                        <span className="font-bold">☀️ Morning (AM)</span>
                    </label>
                    <label className={`flex-1 flex items-center justify-center space-x-2 p-3 rounded-xl border-2 cursor-pointer transition-colors ${formData.session === 'PM' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-100 bg-white text-slate-500 hover:bg-slate-50'}`}>
                        <input type="radio" name="session" value="PM" checked={formData.session === 'PM'} onChange={handleChange} className="sr-only" />
                        <span className="font-bold">🌙 Evening (PM)</span>
                    </label>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Weight (L/Kg)</label>
                        <input required type="number" step="0.01" name="weight" value={formData.weight} onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors text-lg font-bold text-slate-800" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">SNF %</label>
                        <input required type="number" step="0.01" name="snf" value={formData.snf} onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors text-lg font-bold text-slate-800" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Fat %</label>
                        <input required type="number" step="0.01" name="fat" value={formData.fat} onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors text-lg font-bold text-slate-800" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Rate (₹)</label>
                        <input required type="number" step="0.01" name="rate" value={formData.rate} onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors text-lg font-bold text-slate-800 text-brand-600" />
                    </div>
                </div>

                <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center mt-8 shadow-xl shadow-slate-900/10 text-white">
                    <div className="flex items-center mb-4 sm:mb-0">
                        <div className="p-3 bg-white/10 rounded-xl mr-4"><IndianRupee /></div>
                        <div>
                            <span className="text-slate-400 font-medium text-sm block">Auto-Calculated Total</span>
                            <span className="text-3xl font-black tracking-tight text-brand-400">₹{total.toFixed(2)}</span>
                        </div>
                    </div>
                    
                    <button type="submit" className="w-full sm:w-auto flex items-center justify-center bg-brand-500 text-white font-bold py-3 px-8 rounded-xl hover:bg-brand-400 transition-colors shadow-lg">
                        <Save className="w-5 h-5 mr-2" /> Save Entry
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MilkEntry;
