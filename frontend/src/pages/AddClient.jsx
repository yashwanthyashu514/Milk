import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const AddClient = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '', phone: '', whatsapp: '', address: '', accNo: '', ifsc: ''
    });

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/clients', {
                ...formData,
                bank: { accNo: formData.accNo, ifsc: formData.ifsc }
            });
            toast.success('Client Added Successfully');
            navigate('/clients');
        } catch (error) {
            toast.error('Error adding client');
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add New Client</h2>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-soft border border-slate-100 p-8 space-y-8">
                
                {/* Personal Info Section */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">1. Personal Info</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Full Name</label>
                            <input required type="text" name="name" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="e.g. Ramesh Kumar" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Address</label>
                            <input type="text" name="address" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="e.g. #123, Mysore" />
                        </div>
                    </div>
                </div>

                {/* Contact Section */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">2. Contact Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Phone Number</label>
                            <input required type="text" name="phone" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="10-digit mobile number" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">WhatsApp Number</label>
                            <input required type="text" name="whatsapp" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="Used for sending bills" />
                        </div>
                    </div>
                </div>
                
                {/* Bank Details Section */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">3. Bank Details (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Account Number</label>
                            <input type="text" name="accNo" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="Bank account number" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">IFSC Code</label>
                            <input type="text" name="ifsc" onChange={handleChange} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-colors" placeholder="e.g. SBIN000123" />
                        </div>
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <button type="submit" className="w-full md:w-auto bg-brand-600 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-brand-500/30 hover:bg-brand-700 transition">
                        Save Client Profile
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddClient;
