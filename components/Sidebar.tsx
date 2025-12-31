
import React from 'react';
import { Settings, Wifi, Activity, Shield, X, Smartphone, Globe, Link } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: string) => void;
  onOpenTool: (tool: string) => void;
  activeView: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, onOpenTool, activeView }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 left-0 w-72 bg-[#1e293b] z-50 shadow-2xl transform transition-transform duration-300 ease-out border-r border-slate-700/50 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="h-40 bg-gradient-to-br from-violet-600 to-indigo-700 p-6 flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
                <Shield size={96} />
            </div>
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            >
                <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-1">NOX VPN PRO</h2>
            <p className="text-violet-200 text-xs font-mono tracking-wider">Cvcreation</p>
        </div>

        {/* Menu Items */}
        <div className="py-4 overflow-y-auto max-h-[calc(100vh-160px)] custom-scrollbar">
            <div className="px-4 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">General</div>
            <nav className="space-y-1">
                <button 
                    onClick={() => { onNavigate('dashboard'); onClose(); }}
                    className={`w-full flex items-center gap-4 px-6 py-3 transition-colors ${
                        activeView === 'dashboard' ? 'bg-violet-500/10 text-violet-400 border-r-4 border-violet-500' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                >
                    <Shield size={20} />
                    <span className="font-medium">Home</span>
                </button>
                
                <button 
                    onClick={() => { onNavigate('settings'); onClose(); }}
                    className={`w-full flex items-center gap-4 px-6 py-3 transition-colors ${
                        activeView === 'settings' ? 'bg-violet-500/10 text-violet-400 border-r-4 border-violet-500' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                >
                    <Settings size={20} />
                    <span className="font-medium">Settings</span>
                </button>
                
                <button 
                    onClick={() => { onNavigate('tethering'); onClose(); }}
                    className={`w-full flex items-center gap-4 px-6 py-3 transition-colors ${
                        activeView === 'tethering' ? 'bg-violet-500/10 text-violet-400 border-r-4 border-violet-500' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                >
                    <Wifi size={20} />
                    <span className="font-medium">Wi-Fi Tethering</span>
                </button>
            </nav>

            <div className="px-4 mt-6 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Tools</div>
            <nav className="space-y-1">
                <button 
                    onClick={() => { onOpenTool('autoping'); onClose(); }}
                    className="w-full flex items-center gap-4 px-6 py-3 text-slate-300 hover:bg-slate-800 transition-colors"
                >
                    <Activity size={20} />
                    <span className="font-medium">Auto Ping</span>
                </button>

                 <button 
                    onClick={() => { onOpenTool('iphunter'); onClose(); }}
                    className="w-full flex items-center gap-4 px-6 py-3 text-slate-300 hover:bg-slate-800 transition-colors"
                >
                    <Globe size={20} />
                    <span className="font-medium">IP Hunter</span>
                </button>
                
                <button 
                    onClick={() => { onOpenTool('adminpanel'); onClose(); }}
                    className="w-full flex items-center gap-4 px-6 py-3 text-slate-300 hover:bg-slate-800 transition-colors"
                >
                    <Link size={20} />
                    <span className="font-medium">Admin Panel</span>
                </button>
            </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
