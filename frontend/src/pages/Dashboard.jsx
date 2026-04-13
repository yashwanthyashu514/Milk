import { Link } from 'react-router-dom';
import { Users, Droplets, ReceiptText, TrendingUp, IndianRupee, ArrowUpRight, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const defaultSpring = { type: "spring", stiffness: 200, damping: 20 };

    const StatCard = ({ title, value, icon: Icon, colorClass, link, delay }) => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...defaultSpring, delay }}
            className="group bg-white p-6 rounded-3xl shadow-soft border border-slate-100 hover:shadow-premium transition-shadow relative overflow-hidden"
        >
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-3xl opacity-20 -mr-10 -mt-10 ${colorClass.split(' ')[0].replace('text', 'bg')}`}></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-4 rounded-2xl ${colorClass.split(' ')[0].replace('text', 'bg').replace('500', '50')} ${colorClass.split(' ')[0]}`}>
                    <Icon className="w-8 h-8" />
                </div>
                <Link to={link || '#'} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
            </div>
            <div className="relative z-10">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{title}</p>
                <h3 className="text-3xl font-extrabold text-slate-800 mt-1">{value}</h3>
            </div>
        </motion.div>
    );

    return (
        <div className="space-y-8 pb-10">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, Admin 👋</h2>
                    <p className="text-slate-500 mt-1">Here's your dairy's overview for today.</p>
                </div>
                <button className="hidden md:flex items-center space-x-2 bg-white border border-slate-200 px-4 py-2 rounded-lg shadow-sm font-medium text-slate-600 hover:bg-slate-50">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>System Online</span>
                </button>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard delay={0.1} title="Total Clients" value="48" icon={Users} colorClass="text-blue-500" link="/clients" />
                <StatCard delay={0.2} title="Today's Milk" value="124 Ltr" icon={Droplets} colorClass="text-brand-500" link="/milk-entry" />
                <StatCard delay={0.3} title="Bills Generated" value="15" icon={ReceiptText} colorClass="text-purple-500" link="/billing" />
                <StatCard delay={0.4} title="Revenue (MTD)" value="₹84k" icon={IndianRupee} colorClass="text-emerald-500" link="/reports" />
            </div>
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...defaultSpring, delay: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-soft border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Quick Actions</h3>
                        <TrendingUp className="text-slate-400 w-5 h-5" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link to="/add-client" className="flex items-center p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-blue-100/50 hover:from-blue-100 hover:to-blue-200/50 transition-colors border border-blue-100 group">
                            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm mr-4 group-hover:scale-110 transition-transform">
                                <UserPlus className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">Add New Client</h4>
                                <p className="text-xs text-slate-500">Register farmers into system</p>
                            </div>
                        </Link>
                        <Link to="/milk-entry" className="flex items-center p-4 rounded-2xl bg-gradient-to-r from-brand-50 to-brand-100/50 hover:from-brand-100 hover:to-brand-200/50 transition-colors border border-brand-100 group">
                            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-600 shadow-sm mr-4 group-hover:scale-110 transition-transform">
                                <Droplets className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800">Log Milk Entry</h4>
                                <p className="text-xs text-slate-500">Add morning/evening loads</p>
                            </div>
                        </Link>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-premium p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 opacity-20 rounded-full filter blur-3xl -mr-20 -mt-20"></div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                        <p className="text-slate-300 text-sm mb-6 leading-relaxed">View the documentation or contact support for assistance with the platform.</p>
                        <button className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg">
                            Contact Support
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Dashboard;
