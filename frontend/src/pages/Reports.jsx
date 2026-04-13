import { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee } from 'lucide-react';

const Reports = () => {
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState('');
    const [month, setMonth] = useState(new Date().toISOString().slice(5, 7));
    const [year, setYear] = useState(new Date().getFullYear().toString());
    const [summary, setSummary] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        const fetchClients = async () => {
            const res = await axios.get('http://localhost:5000/api/clients');
            setClients(res.data);
        };
        fetchClients();
    }, []);

    const fetchSummary = async () => {
        if (!selectedClient) return alert('Select client');
        try {
            const res = await axios.get('http://localhost:5000/api/payments/summary', {
                params: { clientId: selectedClient, month, year }
            });
            setSummary(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddPayment = async (e) => {
        e.preventDefault();
        try {
            const client = clients.find(c => c.clientId === selectedClient);
            await axios.post('http://localhost:5000/api/payments', {
                client: client._id,
                clientId: selectedClient,
                date: paymentDate,
                amount: parseFloat(paymentAmount)
            });
            alert('Payment added successfully');
            setPaymentAmount('');
            fetchSummary(); // reload summary
        } catch (error) {
            alert('Error adding payment');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Monthly Reports & Payments</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Client</label>
                        <select className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand-500" value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                            <option value="">-- Choose Client --</option>
                            {clients.map(c => (
                                <option key={c.clientId} value={c.clientId}>{c.clientId} - {c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                        <input type="number" min="1" max="12" value={month} onChange={e => setMonth(e.target.value.padStart(2, '0'))} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                        <input type="number" value={year} onChange={e => setYear(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand-500" />
                    </div>
                </div>
                <button onClick={fetchSummary} className="mt-4 bg-gray-900 text-white font-medium py-2.5 px-6 rounded-lg hover:bg-gray-800 transition">
                    Fetch Summary
                </button>
            </div>

            {summary && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 items-center justify-between">
                            <h3 className="text-gray-500 font-medium text-sm">Total Milk Sent</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{summary.totalWeight.toFixed(2)} Ltr</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <h3 className="text-gray-500 font-medium text-sm">Total Bill Amount</h3>
                                <p className="text-3xl font-bold text-brand-600 mt-2">₹{summary.totalAmount.toFixed(2)}</p>
                            </div>
                            <div className="p-4 bg-brand-50 text-brand-600 rounded-full"><IndianRupee /></div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <h3 className="text-gray-500 font-medium text-sm">Amount Paid</h3>
                                <p className="text-3xl font-bold text-green-600 mt-2">₹{summary.totalPaid.toFixed(2)}</p>
                            </div>
                            <div className="p-4 bg-green-50 text-green-600 rounded-full"><IndianRupee /></div>
                        </div>
                        <div className="col-span-1 md:col-span-3 bg-red-50 p-6 rounded-xl shadow-sm border border-red-100 flex items-center justify-between">
                            <div>
                                <h3 className="text-red-600 font-bold text-lg">Pending Balance</h3>
                                <p className="text-sm text-red-500">Amount yet to be paid by client</p>
                            </div>
                            <p className="text-4xl font-black text-red-600">₹{summary.balance.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Record Payment</h3>
                        <form onSubmit={handleAddPayment} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <input required type="date" value={paymentDate} onChange={e => setPaymentDate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
                                <input required type="number" step="0.01" value={paymentAmount} onChange={e => setPaymentAmount(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand-500" />
                            </div>
                            <button type="submit" className="w-full bg-green-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-green-700 transition">
                                Save Payment
                            </button>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
};

export default Reports;
