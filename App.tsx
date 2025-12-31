
import React, { useState, useEffect, useRef } from 'react';
import { ServerLocation, NetworkPayload, ConnectionState, TrafficStats, AppSettings, AdminConfig } from './types';
import ConnectionRing from './components/ConnectionRing';
import Selectors from './components/Selectors';
import StatsStrip from './components/StatsStrip';
import StatsGraph from './components/StatsGraph';
import CredentialsInput from './components/CredentialsInput';
import SettingsView from './components/SettingsView';
import WifiTetheringView from './components/WifiTetheringView';
import Sidebar from './components/Sidebar';
import AutoPingDialog from './components/AutoPingDialog';
import IpHunterDialog from './components/IpHunterDialog';
import AdminPanelDialog from './components/AdminPanelDialog';
import SelectionModal, { SelectionItem } from './components/SelectionModal';
import { Menu, Signal, AlertCircle } from 'lucide-react';

const MOCK_SERVERS: ServerLocation[] = [
  { id: 'us-vip', name: 'United States VIP', flag: '🇺🇸', protocol: 'Websocket Ovpn', ping: 45 },
  { id: 'sg-gaming', name: 'Singapore Gaming', flag: '🇸🇬', protocol: 'SSH / SSL', ping: 12 },
  { id: 'jp-private', name: 'Japan Private', flag: '🇯🇵', protocol: 'V2Ray', ping: 89 },
  { id: 'ph-local', name: 'Philippines DITO', flag: '🇵🇭', protocol: 'Websocket Ovpn', ping: 5 },
  { id: 'uk-server', name: 'UK London', flag: '🇬🇧', protocol: 'OpenVPN', ping: 120 },
  { id: 'de-frankfurt', name: 'DE Frankfurt', flag: '🇩🇪', protocol: 'SSH', ping: 140 },
];

const MOCK_PAYLOADS: NetworkPayload[] = [
  { id: 'tiktok-promo', name: 'TIKTOK FREEBIES UNLIMITED', icon: '🎵', tags: ['TcpV4', 'Http', 'Proxy'] },
  { id: 'ml-gaming', name: 'MLBB GAMING LOW PING', icon: '🎮', tags: ['UDP', 'Direct'] },
  { id: 'fb-bypass', name: 'FB/IG STORY BYPASS', icon: '📱', tags: ['SSL', 'Sni'] },
  { id: 'giga-stories', name: 'GIGA STORIES FIRST CONSUME', icon: '⚡', tags: ['OpenVPN', 'TCP'] },
  { id: 'fun-aliw', name: 'FUN ALIW UNLI DATA', icon: '📺', tags: ['SSH', 'Direct'] },
];

const DEFAULT_SETTINGS: AppSettings = {
  batterySaver: false,
  seamlessTunnel: false,
  reconnectOnReboot: false,
  autoReconnect: true,
  proxyAddress: '127.0.0.1:8989',
  vpnProtocol: 'adaptive',
  ipv6: 'no-preference',
  connectionTimeout: '15 seconds',
  compression: 'full',
  forceAesCbc: false,
  useInsecureAlgorithms: false
};

const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  adminUrl: '',
  apiKey: '',
  lastSync: null
};

const App: React.FC = () => {
  const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected');
  const [duration, setDuration] = useState(0);
  const [selectedServer, setSelectedServer] = useState(MOCK_SERVERS[3]);
  const [selectedPayload, setSelectedPayload] = useState(MOCK_PAYLOADS[0]);
  const [isAutoReconnecting, setIsAutoReconnecting] = useState(false);
  
  // Navigation State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'settings' | 'tethering'>('dashboard');
  const [activeDialog, setActiveDialog] = useState<null | 'autoping' | 'iphunter' | 'adminpanel'>(null);
  
  // Modal State
  const [showServerModal, setShowServerModal] = useState(false);
  const [showPayloadModal, setShowPayloadModal] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [adminConfig, setAdminConfig] = useState<AdminConfig>(DEFAULT_ADMIN_CONFIG);
  
  const [stats, setStats] = useState<TrafficStats>({
    upload: 0,
    download: 0,
    totalUpload: 0,
    totalDownload: 0,
    history: Array(20).fill({ time: 0, upload: 0, download: 0 })
  });

  const connectionAttemptRef = useRef<boolean>(false);

  // Settings Update Handler
  const handleSettingUpdate = (key: keyof AppSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Connection Toggle Logic
  const handleToggle = () => {
    if (connectionState === 'disconnected') {
      startConnection();
    } else if (connectionState === 'connected') {
      stopConnection();
    }
  };

  const startConnection = () => {
    connectionAttemptRef.current = true;
    setConnectionState('connecting');
    setTimeout(() => {
      if (connectionAttemptRef.current) {
        setConnectionState('connected');
        setIsAutoReconnecting(false);
      }
    }, 2000);
  };

  const stopConnection = () => {
    connectionAttemptRef.current = false;
    setConnectionState('disconnecting');
    setTimeout(() => {
      setConnectionState('disconnected');
      setDuration(0);
      setStats(prev => ({ ...prev, upload: 0, download: 0, totalUpload: 0, totalDownload: 0 }));
    }, 1000);
  };

  // Simulated "Drop" for Auto-Reconnect Demonstration
  // This logic automatically tries to reconnect if state is 'disconnected' but autoReconnect is on
  // and it wasn't a manual stop.
  useEffect(() => {
    if (connectionState === 'disconnected' && settings.autoReconnect && connectionAttemptRef.current) {
      setIsAutoReconnecting(true);
      const timer = setTimeout(() => {
        startConnection();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [connectionState, settings.autoReconnect]);

  // Timer Effect
  useEffect(() => {
    let interval: number;
    if (connectionState === 'connected') {
      interval = window.setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [connectionState]);

  // Traffic Simulation Effect
  useEffect(() => {
    let interval: number;
    if (connectionState === 'connected') {
      interval = window.setInterval(() => {
        setStats(prev => {
          // Simulate somewhat realistic fluctuation
          const newDownload = Math.random() * 5000 + 500; // 500KB - 5.5MB
          const newUpload = Math.random() * 1000 + 100; // 100KB - 1.1MB
          
          const newHistory = [...prev.history.slice(1), {
            time: Date.now(),
            upload: newUpload,
            download: newDownload
          }];

          return {
            upload: newUpload,
            download: newDownload,
            totalUpload: prev.totalUpload + newUpload,
            totalDownload: prev.totalDownload + newDownload,
            history: newHistory
          };
        });

        // Occasional Random Drop to test auto-reconnect (1% chance per second)
        if (Math.random() < 0.01) {
          console.warn("Simulated connection drop!");
          setConnectionState('disconnected');
        }

      }, 1000);
    } else {
        // Flatline graph if disconnected
        setStats(prev => ({
             ...prev, 
             upload: 0,
             download: 0,
             history: [...prev.history.slice(1), { time: Date.now(), upload: 0, download: 0 }]
        }));
    }
    return () => clearInterval(interval);
  }, [connectionState]);

  // Transform Data for Selection Modal
  const serverItems: SelectionItem[] = MOCK_SERVERS.map(s => ({
    id: s.id,
    title: s.name,
    subtitle: s.protocol,
    icon: <span className="text-2xl">{s.flag}</span>,
    rightElement: <span className="text-emerald-500 font-bold text-xs">{s.ping}ms</span>,
    tags: [s.protocol]
  }));

  const payloadItems: SelectionItem[] = MOCK_PAYLOADS.map(p => ({
    id: p.id,
    title: p.name,
    subtitle: 'Unlimited',
    icon: <span className="text-xl">{p.icon}</span>,
    tags: p.tags
  }));

  return (
    <div className="min-h-screen w-full bg-[#0f172a] text-slate-200 relative overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={(view) => setCurrentView(view as any)}
        onOpenTool={(tool) => setActiveDialog(tool as any)}
        activeView={currentView}
      />

      {/* Dialogs */}
      {activeDialog === 'autoping' && <AutoPingDialog onClose={() => setActiveDialog(null)} />}
      {activeDialog === 'iphunter' && <IpHunterDialog onClose={() => setActiveDialog(null)} />}
      {activeDialog === 'adminpanel' && (
        <AdminPanelDialog 
            config={adminConfig} 
            onSave={setAdminConfig} 
            onClose={() => setActiveDialog(null)} 
        />
      )}

      {/* Selection Modals */}
      {showServerModal && (
        <SelectionModal
            title="Choice A Server Location"
            items={serverItems}
            selectedId={selectedServer.id}
            onSelect={(id) => {
                const s = MOCK_SERVERS.find(server => server.id === id);
                if (s) setSelectedServer(s);
            }}
            onClose={() => setShowServerModal(false)}
        />
      )}
      
      {showPayloadModal && (
        <SelectionModal
            title="Choice Payload Tweaks"
            items={payloadItems}
            selectedId={selectedPayload.id}
            onSelect={(id) => {
                const p = MOCK_PAYLOADS.find(payload => payload.id === id);
                if (p) setSelectedPayload(p);
            }}
            onClose={() => setShowPayloadModal(false)}
        />
      )}

      {/* Main Container */}
      <main className="w-full max-w-md h-full min-h-screen flex flex-col p-6 relative z-10 glass-panel border-y-0 md:border-x md:my-0 md:rounded-none shadow-2xl transition-all">
        
        {/* Render View Based on State */}
        {currentView === 'settings' ? (
          <SettingsView 
            settings={settings}
            onUpdate={handleSettingUpdate}
            onClose={() => setCurrentView('dashboard')}
          />
        ) : currentView === 'tethering' ? (
           <WifiTetheringView onClose={() => setCurrentView('dashboard')} />
        ) : (
          <>
            {/* Dashboard View */}
            
            {/* Header */}
            <header className="flex justify-between items-center mb-6">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="p-2 -ml-2 hover:bg-slate-800 rounded-full transition-colors text-white"
              >
                <Menu size={24} />
              </button>

              <div className="text-center">
                  <h1 className="font-bold text-lg leading-none tracking-tight">NOX VPN <span className="text-violet-400">PRO</span></h1>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest">Cvcreation</p>
              </div>

              <div className="w-10"></div> {/* Spacer for alignment */}
            </header>

            {/* Auto-Reconnect Status Banner */}
            {isAutoReconnecting && (
              <div className="mb-4 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2.5 flex items-center justify-between animate-pulse">
                <div className="flex items-center gap-2 text-amber-400">
                  <AlertCircle size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">Auto-Reconnecting...</span>
                </div>
                <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {/* Credentials Bar (Compact) */}
            <CredentialsInput />

            {/* Selectors */}
            <Selectors 
              selectedServer={selectedServer}
              selectedPayload={selectedPayload}
              onOpenServerSelector={() => setShowServerModal(true)}
              onOpenPayloadSelector={() => setShowPayloadModal(true)}
              disabled={connectionState !== 'disconnected'}
            />

            {/* Main Connection Status */}
            <div className="flex-1 flex flex-col justify-center">
               <ConnectionRing 
                 status={connectionState} 
                 duration={duration} 
                 onToggle={handleToggle}
               />
            </div>

            {/* Stats */}
            <div className="mt-auto">
                <StatsStrip 
                    upload={stats.upload} 
                    download={stats.download} 
                    totalUpload={stats.totalUpload}
                    totalDownload={stats.totalDownload}
                    isConnected={connectionState === 'connected'}
                />
                
                <StatsGraph data={stats.history} />
                
                <div className="flex justify-between items-center mt-4 text-[10px] text-slate-500 font-mono">
                    <span>ID: 192.168.254.102</span>
                    <span className="flex items-center gap-1">
                        <Signal size={10} className={connectionState === 'connected' ? "text-emerald-500" : "text-slate-600"} />
                        {connectionState === 'connected' ? 'AES-256 ENCRYPTED' : 'NO ENCRYPTION'}
                    </span>
                </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
