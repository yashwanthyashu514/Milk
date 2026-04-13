import { Link, useLocation } from 'react-router-dom';
import { Home, Users, UserPlus, Droplets, ReceiptText, PieChart, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const location = useLocation();
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: Home },
        { name: 'Add Client', path: '/add-client', icon: UserPlus },
        { name: 'Client List', path: '/clients', icon: Users },
        { name: 'Milk Entry', path: '/milk-entry', icon: Droplets },
        { name: 'Billing', path: '/billing', icon: ReceiptText },
        { name: 'Monthly Reports', path: '/reports', icon: PieChart },
        { name: 'Settings', path: '/settings', icon: Settings },
    ];

    return (
        <div className="w-72 bg-white border-r border-slate-100 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            <div className="h-20 flex items-center px-8 border-b border-slate-100 mb-4">
                <div className="w-8 h-8 bg-gradient-to-tr from-brand-600 to-emerald-400 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20 mr-3">
                    <Droplets className="text-white w-5 h-5" />
                </div>
                <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-slate-600 tracking-tight">
                    TejasDairy
                </h1>
            </div>
            
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 mt-2">Main Menu</p>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`group relative flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 overflow-hidden ${
                                isActive ? 'text-brand-700 bg-brand-50' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                            }`}
                        >
                            {isActive && (
                                <motion.div 
                                    layoutId="sidebar-active"
                                    className="absolute inset-0 bg-brand-50 rounded-xl"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-500 rounded-r-full" />
                            )}
                            <Icon className={`w-5 h-5 mr-3 relative z-10 transition-colors ${isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                            <span className="relative z-10">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 mx-4 mb-6 mt-auto bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl text-white relative overflow-hidden shadow-xl shadow-slate-900/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full filter blur-2xl -mr-10 -mt-10"></div>
                <div className="relative z-10">
                    <h4 className="font-bold mb-1">Tejas Dairy v2.0</h4>
                    <p className="text-xs text-slate-400 mb-3">Premium Management</p>
                    <button className="w-full py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg text-xs font-semibold backdrop-blur-sm">
                        Get Help
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
