
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Activity, 
  Cpu, 
  ShieldCheck, 
  Wallet, 
  Play, 
  Square, 
  Settings, 
  ChevronRight,
  RefreshCw,
  TrendingUp,
  AlertCircle,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SUPPORTED_COINS, INITIAL_STATS } from './constants';
import { MiningStats, HistoryPoint, CoinData } from './types';
import StatsCard from './components/StatsCard';
import MiningConsole from './components/MiningConsole';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  const [selectedCoin, setSelectedCoin] = useState<CoinData>(SUPPORTED_COINS[0]);
  const [isMining, setIsMining] = useState(false);
  const [stats, setStats] = useState<MiningStats>(INITIAL_STATS);
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [intensity, setIntensity] = useState(50);
  const [walletAddress, setWalletAddress] = useState(() => localStorage.getItem('crypto_wallet') || '');
  const [isTransferring, setIsTransferring] = useState(false);

  // Persistir carteira no localStorage
  useEffect(() => {
    localStorage.setItem('crypto_wallet', walletAddress);
  }, [walletAddress]);

  // Simulação do loop de mineração
  useEffect(() => {
    let interval: number;
    if (isMining) {
      interval = window.setInterval(() => {
        const variation = (Math.random() - 0.5) * 10;
        const currentHashrate = Math.max(0, (intensity * 2.5) + variation);
        
        setStats(prev => ({
          ...prev,
          hashRate: currentHashrate,
          currentBalance: prev.currentBalance + (currentHashrate * 0.000000001 * selectedCoin.priceUsd),
          uptime: prev.uptime + 1
        }));

        if (Math.random() > 0.95) {
          const shareId = Math.floor(Math.random() * 10000);
          setStats(prev => ({ ...prev, acceptedShares: prev.acceptedShares + 1 }));
          setLogs(prev => [...prev.slice(-49), `[INFO] ACCEPTED share #${shareId} - Difficulty: ${selectedCoin.networkDifficulty}`]);
        }

        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setHistory(prev => [...prev.slice(-19), { time: now, hashrate: currentHashrate }]);

        if (Math.random() > 0.9) {
          setLogs(prev => [...prev.slice(-49), `[INFO] Speed: ${currentHashrate.toFixed(2)} MH/s | Temp: 65°C | Fan: 40%`]);
        }
      }, 1000);
    } else {
      setStats(prev => ({ ...prev, hashRate: 0 }));
    }
    return () => clearInterval(interval);
  }, [isMining, intensity, selectedCoin]);

  const processTransfer = async (balance: number, wallet: string) => {
    if (balance <= 0 || !wallet) return;

    setIsTransferring(true);
    setLogs(prev => [...prev, `[TRANSFER] Iniciando transferência automática de ${formatCurrency(balance)}...`]);
    setLogs(prev => [...prev, `[TRANSFER] Destino: ${wallet.substring(0, 10)}...${wallet.substring(wallet.length - 4)}`]);
    
    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLogs(prev => [...prev, `[TRANSFER] Transação enviada para a mempool. Hash: ${Math.random().toString(36).substring(2, 15)}...`]);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLogs(prev => [...prev, `[SUCCESS] Transferência concluída! Saldo resetado.`]);
    setStats(prev => ({ ...prev, currentBalance: 0 }));
    setIsTransferring(false);
  };

  const toggleMining = () => {
    if (!isMining) {
      setLogs(prev => [
        ...prev, 
        `[INFO] Starting miner for ${selectedCoin.name} (${selectedCoin.algorithm})...`,
        `[INFO] Target: stratum+tcp://${selectedCoin.id}.pool.cryptobest.com:4444`,
        `[INFO] Connected to primary stratum node.`
      ]);
      setIsMining(true);
    } else {
      setLogs(prev => [...prev, `[INFO] Stopping miner session...`]);
      setIsMining(false);
      
      // Gatilho de transferência automática
      if (stats.currentBalance > 0 && walletAddress) {
        processTransfer(stats.currentBalance, walletAddress);
      } else if (stats.currentBalance > 0 && !walletAddress) {
        setLogs(prev => [...prev, `[WARNING] Transferência automática falhou: Carteira não configurada.`]);
      }
    }
  };

  const handleCoinChange = (coin: CoinData) => {
    if (isMining) toggleMining();
    setSelectedCoin(coin);
    setHistory([]);
    setStats(INITIAL_STATS);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 6 }).format(val);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col max-w-7xl mx-auto p-4 md:p-6 lg:p-8 gap-6">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1.5 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">CryptoBest Miner</h1>
          </div>
          <p className="text-zinc-500 text-sm">Plataforma profissional de simulação de ativos</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 shadow-inner">
            <div className={`w-2 h-2 rounded-full ${isMining ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}></div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              {isMining ? 'Minerando' : 'Inativo'}
            </span>
          </div>
          <button 
            onClick={toggleMining}
            disabled={isTransferring}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
              isMining 
                ? 'bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white' 
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/20'
            }`}
          >
            {isMining ? (
              <><Square className="w-4 h-4 fill-current" /> Parar e Sacar</>
            ) : (
              <><Play className="w-4 h-4 fill-current" /> Iniciar Mineração</>
            )}
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Configurações */}
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-zinc-400 mb-4 uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-4 h-4" /> Configurações
            </h2>
            
            <div className="space-y-5">
              {/* Carteira */}
              <div>
                <label className="text-xs text-zinc-500 mb-2 block flex items-center gap-1.5">
                  <CreditCard className="w-3 h-3" /> Carteira de Destino
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    placeholder="Endereço da sua carteira"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-3 pr-8 py-2.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all text-zinc-200"
                  />
                  {walletAddress && (
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-zinc-600 mt-1.5">O saldo será transferido automaticamente ao parar.</p>
              </div>

              {/* Moedas */}
              <div>
                <label className="text-xs text-zinc-500 mb-2 block">Algoritmo de Mineração</label>
                <div className="space-y-1.5">
                  {SUPPORTED_COINS.map(coin => (
                    <button
                      key={coin.id}
                      onClick={() => handleCoinChange(coin)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                        selectedCoin.id === coin.id 
                          ? 'bg-blue-600/10 border-blue-500/50 text-white' 
                          : 'bg-zinc-950/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: coin.color + '20', color: coin.color }}>
                          {coin.symbol[0]}
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-semibold">{coin.name}</p>
                          <p className="text-[9px] opacity-60 uppercase">{coin.algorithm}</p>
                        </div>
                      </div>
                      {selectedCoin.id === coin.id && <div className="w-1 h-1 rounded-full bg-blue-500"></div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intensidade */}
              <div className="pt-2">
                <div className="flex justify-between mb-2">
                  <label className="text-xs text-zinc-500">Uso de Hardware</label>
                  <span className="text-xs font-mono text-blue-400">{intensity}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  value={intensity}
                  onChange={(e) => setIntensity(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </section>

          <Assistant />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-9 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard 
              label="Taxa de Hash" 
              value={`${stats.hashRate.toFixed(2)} MH/s`} 
              subValue="Performance Atual"
              icon={<Activity className="w-5 h-5" />} 
              color="blue"
            />
            <StatsCard 
              label="Saldo Pendente" 
              value={formatCurrency(stats.currentBalance)} 
              subValue="Aguardando transferência"
              icon={<Wallet className="w-5 h-5" />} 
              color="green"
            />
            <StatsCard 
              label="Soluções Encontradas" 
              value={stats.acceptedShares} 
              subValue="Shares válidas"
              icon={<Cpu className="w-5 h-5" />} 
              color="purple"
            />
            <StatsCard 
              label="Sessão Ativa" 
              value={formatTime(stats.uptime)} 
              subValue="Tempo desde o início"
              icon={<RefreshCw className="w-5 h-5" />} 
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-400" /> Desempenho em Tempo Real
                  </h3>
                  <p className="text-xs text-zinc-500">Gráfico de MH/s vs Tempo</p>
                </div>
              </div>
              
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={history}>
                    <defs>
                      <linearGradient id="colorHash" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#52525b" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#52525b" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="hashrate" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorHash)" 
                      animationDuration={300}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="xl:col-span-1 min-h-[400px]">
              <MiningConsole logs={logs} />
            </div>
          </div>

          <footer className="bg-blue-950/10 border border-blue-900/20 p-4 rounded-xl flex items-start gap-3 shadow-inner">
            <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-400 leading-relaxed">
              <p className="font-bold text-blue-500 mb-1 uppercase tracking-wider">Lógica de Transferência</p>
              Ao clicar em "Parar", o sistema verifica se há um endereço de carteira preenchido. Se houver saldo acumulado, a transferência é simulada e processada automaticamente. O saldo é persistido localmente até que o saque seja concluído com sucesso.
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
