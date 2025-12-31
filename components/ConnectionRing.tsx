import React from 'react';
import { ConnectionState } from '../types';
import { Shield, ShieldCheck, RefreshCw, Power } from 'lucide-react';

interface ConnectionRingProps {
  status: ConnectionState;
  duration: number;
  onToggle: () => void;
}

const ConnectionRing: React.FC<ConnectionRingProps> = ({ status, duration, onToggle }) => {
  const getRingColor = () => {
    switch (status) {
      case 'connected': return 'stroke-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.4)]';
      case 'connecting': return 'stroke-amber-400';
      case 'disconnecting': return 'stroke-red-400';
      default: return 'stroke-slate-600';
    }
  };

  const getButtonGradient = () => {
    switch (status) {
      case 'connected': return 'bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 shadow-emerald-500/30';
      case 'connecting': return 'bg-gradient-to-b from-amber-400 to-amber-600 cursor-wait';
      case 'disconnecting': return 'bg-gradient-to-b from-red-400 to-red-600 cursor-wait';
      default: return 'bg-gradient-to-b from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700';
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center my-8">
      {/* Outer Glow Ring */}
      <div className={`absolute w-64 h-64 rounded-full transition-all duration-700 opacity-20 ${
        status === 'connected' ? 'bg-emerald-500 blur-3xl scale-110' : 
        status === 'connecting' ? 'bg-amber-500 blur-2xl scale-100 animate-pulse' : 'bg-transparent'
      }`} />

      {/* SVG Ring */}
      <div className="relative w-64 h-64">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-slate-800"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={753}
            strokeDashoffset={status === 'connected' ? 0 : 753}
            className={`transition-all duration-1000 ease-in-out ${getRingColor()}`}
          />
        </svg>

        {/* Center Power Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={onToggle}
            disabled={status === 'connecting' || status === 'disconnecting'}
            className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl border-4 border-slate-900 ${getButtonGradient()}`}
          >
            <div className="text-white drop-shadow-md">
              {status === 'connecting' || status === 'disconnecting' ? (
                <RefreshCw size={64} className="animate-spin" />
              ) : status === 'connected' ? (
                <Power size={64} className="text-white" />
              ) : (
                <Power size={64} className="text-slate-300" />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Status Text */}
      <div className="mt-8 text-center z-10">
        <h2 className={`text-2xl font-bold tracking-wider mb-1 transition-colors duration-300 ${
          status === 'connected' ? 'text-emerald-400' : 
          status === 'connecting' ? 'text-amber-400' : 'text-slate-400'
        }`}>
          {status === 'connected' ? 'CONNECTED' : 
           status === 'connecting' ? 'ESTABLISHING...' : 
           status === 'disconnecting' ? 'DISCONNECTING...' : 'DISCONNECTED'}
        </h2>
        <div className="text-slate-500 font-mono text-lg">
           {duration > 0 ? new Date(duration * 1000).toISOString().substr(11, 8) : '00:00:00'}
        </div>
        <div className="text-xs text-slate-600 mt-2 font-medium">
          PROTOCOL: <span className="text-slate-400">WEBSOCKET OVPN</span>
        </div>
      </div>
    </div>
  );
};

export default ConnectionRing;