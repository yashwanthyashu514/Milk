import { Link } from 'react-router-dom';
import { Bell, Search, Settings } from 'lucide-react';

const Navbar = () => {
    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-100 h-20 flex items-center justify-between px-8">
            <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-96 border border-slate-200 focus-within:ring-2 ring-brand-500 ring-opacity-20 transition-shadow">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input 
                    type="text" 
                    placeholder="Search clients, bills..." 
                    className="bg-transparent border-none outline-none w-full text-sm text-slate-700 placeholder-slate-400"
                />
            </div>

            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-4">
                    <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100 rounded-full">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100 rounded-full">
                        <Settings className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="h-8 w-px bg-slate-200"></div>

                <div className="flex items-center space-x-3 cursor-pointer group">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-bold text-slate-700 group-hover:text-brand-600 transition-colors">Admin User</p>
                        <p className="text-xs text-slate-400 font-medium tracking-wide">Owner</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-emerald-400 text-white flex items-center justify-center font-bold shadow-md shadow-brand-500/20 ring-2 ring-white">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
