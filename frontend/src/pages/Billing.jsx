import { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Download, MessageCircle } from 'lucide-react';

const Billing = () => {
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState('');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [records, setRecords] = useState([]);
    const [summary, setSummary] = useState({ totalWeight: 0, totalAmount: 0 });
    const [clientDetails, setClientDetails] = useState(null);

    useEffect(() => {
        const fetchClients = async () => {
            const res = await axios.get('http://localhost:5000/api/clients');
            setClients(res.data);
        };
        fetchClients();
    }, []);

    const fetchRecords = async () => {
        if (!selectedClient || !fromDate || !toDate) return alert('Select client and dates');
        try {
            const client = clients.find(c => c.clientId === selectedClient);
            setClientDetails(client);
            
            const res = await axios.get('http://localhost:5000/api/milk', {
                params: { clientId: selectedClient, fromDate, toDate }
            });
            setRecords(res.data);
            
            const tWeight = res.data.reduce((acc, curr) => acc + curr.weight, 0);
            const tAmount = res.data.reduce((acc, curr) => acc + curr.total, 0);
            setSummary({ totalWeight: tWeight, totalAmount: tAmount });
            
        } catch (error) {
            console.error(error);
        }
    };

    const generatePDF = () => {
        const doc = new jsPDF();
        
        doc.setFontSize(20);
        doc.setTextColor(13, 148, 136); // Brand color
        doc.text('TEJAS DAIRY', 105, 15, null, null, 'center');
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text('Bill Invoice', 105, 22, null, null, 'center');
        
        doc.setFontSize(10);
        doc.text(`Client ID: ${clientDetails.clientId}      Name: ${clientDetails.name}`, 14, 35);
        doc.text(`Contact: ${clientDetails.phone} (WA: ${clientDetails.whatsapp})`, 14, 40);
        doc.text(`Address: ${clientDetails.address || '-'}`, 14, 45);
        doc.text(`Bank A/c: ${clientDetails.bank?.accNo || '-'}   IFSC: ${clientDetails.bank?.ifsc || '-'}`, 14, 50);
        doc.text(`Period: ${fromDate} to ${toDate}`, 120, 35);

        const tableColumn = ["Date", "Session", "Weight", "SNF", "Fat", "Rate", "Total"];
        const tableRows = records.map(r => [
            r.date, r.session, r.weight, r.snf, r.fat, r.rate, r.total
        ]);

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 55,
            theme: 'grid',
            headStyles: { fillColor: [13, 148, 136] }
        });

        const finalY = doc.lastAutoTable.finalY || 55;
        doc.setFontSize(12);
        doc.text(`Total Milk: ${summary.totalWeight.toFixed(2)} Ltr`, 14, finalY + 10);
        doc.text(`Total Amount: Rs. ${summary.totalAmount.toFixed(2)}`, 14, finalY + 15);
        
        doc.save(`Bill_${clientDetails.clientId}_${fromDate}_to_${toDate}.pdf`);
    };

    const shareWhatsApp = () => {
        const text = `Tejas Dairy - Bill Summary\n\nClient Name: ${clientDetails.name}\nPeriod: ${fromDate} to ${toDate}\nTotal Milk: ${summary.totalWeight.toFixed(2)} Ltr\nTotal Amount: Rs. ${summary.totalAmount.toFixed(2)}\n\nPlease collect your payment.`;
        const url = `https://wa.me/91${clientDetails.whatsapp}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Generate Bill</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Client</label>
                        <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand-500 outline-none" value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                            <option value="">-- Choose Client --</option>
                            {clients.map(c => (
                                <option key={c.clientId} value={c.clientId}>{c.clientId} - {c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                        <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                        <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand-500 outline-none" />
                    </div>
                </div>
                <button onClick={fetchRecords} className="mt-4 bg-gray-900 text-white font-medium py-2.5 px-6 rounded-lg hover:bg-gray-800 transition">
                    Fetch Records
                </button>
            </div>

            {records.length > 0 && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Billing Report</h3>
                        <div className="space-x-3">
                            <button onClick={generatePDF} className="inline-flex items-center bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100">
                                <Download className="w-4 h-4 mr-2" /> Download PDF
                            </button>
                            <button onClick={shareWhatsApp} className="inline-flex items-center bg-green-50 text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-100">
                                <MessageCircle className="w-4 h-4 mr-2" /> Share WhatsApp
                            </button>
                        </div>
                    </div>

                    <div className="overflow-hidden border border-gray-200 rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">Date</th>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">Session</th>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">Weight</th>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">SNF</th>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">Fat</th>
                                    <th className="px-4 py-3 text-left font-medium text-gray-500">Rate</th>
                                    <th className="px-4 py-3 text-right font-medium text-gray-500">Total</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {records.map(record => (
                                    <tr key={record._id}>
                                        <td className="px-4 py-3 text-gray-900">{record.date}</td>
                                        <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs font-semibold ${record.session === 'AM' ? 'bg-orange-50 text-orange-600' : 'bg-indigo-50 text-indigo-600'}`}>{record.session}</span></td>
                                        <td className="px-4 py-3 text-gray-700">{record.weight}</td>
                                        <td className="px-4 py-3 text-gray-700">{record.snf}</td>
                                        <td className="px-4 py-3 text-gray-700">{record.fat}</td>
                                        <td className="px-4 py-3 text-gray-700 text-right">₹{record.rate}</td>
                                        <td className="px-4 py-3 font-semibold text-gray-900 text-right">₹{record.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50">
                                <tr>
                                    <th colSpan="2" className="px-4 py-3 text-left text-gray-800">Total</th>
                                    <th className="px-4 py-3 text-left text-brand-600 font-bold">{summary.totalWeight.toFixed(2)} L</th>
                                    <th colSpan="3"></th>
                                    <th className="px-4 py-3 text-right text-brand-600 font-bold text-lg">₹{summary.totalAmount.toFixed(2)}</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Billing;
