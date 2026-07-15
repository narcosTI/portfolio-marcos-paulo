import { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  TrendingUp as TrendingNeutral,
  DollarSign, 
  Package, 
  Users, 
  Target, 
  RefreshCw, 
  Filter, 
  Clock,
  Sparkles,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Globe,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';

interface SaleRecord {
  date: string;
  category: string;
  region: string;
  product: string;
  customer: string;
  value: number;
  status: 'completed' | 'pending' | 'cancelled';
  avatarUrl: string;
  productImageUrl: string;
}

interface DashboardProps {
  onBackToPortfolio: () => void;
}

// Unsplash high quality verified assets
const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
];

const categoryImages: Record<string, string[]> = {
  'Eletrônicos': [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=300&h=200&fit=crop',
  ],
  'Vestuário': [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=300&h=200&fit=crop',
  ],
  'Alimentos': [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1516594915697-87eb3b1a558b?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&h=200&fit=crop',
  ],
  'Livros': [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',
  ]
};

const firstNames = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos', 'Beatriz', 'Roberto', 'Fernanda', 'Lucas', 'Julia'];
const lastNames = ['Silva', 'Santos', 'Costa', 'Oliveira', 'Souza', 'Lima', 'Alves', 'Pereira'];
const categories = ['Eletrônicos', 'Vestuário', 'Alimentos', 'Livros'];
const regions = ['Norte', 'Sul', 'Leste', 'Oeste'];
const statuses: Array<'completed' | 'pending' | 'cancelled'> = ['completed', 'pending', 'cancelled'];

const categoryProducts: Record<string, string[]> = {
  'Eletrônicos': ['Smartphone Galaxy', 'Notebook Pro', 'Fone Bluetooth', 'Tablet Ultra', 'Smartwatch Fit'],
  'Vestuário': ['Camiseta Básica', 'Calça Jeans', 'Jaqueta Corta-Vento', 'Tênis Esportivo', 'Vestido Floral'],
  'Alimentos': ['Café Gourmet', 'Chocolate Belga', 'Azeite Premium', 'Cesta de Frutas', 'Vinho Tinto'],
  'Livros': ['O Alquimista', '1984', 'Dom Casmurro', 'Sapiens', 'Mindset']
};

const colors = {
  blue: '#5b7f95',
  purple: '#8b7aa1',
  pink: '#c4818c',
  green: '#7d9b76',
  orange: '#c4956a',
  gray: '#6b6560'
};

const chartColors = [colors.blue, colors.purple, colors.pink, colors.green];

// Deterministic mock helper
const randomPick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomBetween = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;

const generateInitialSales = (totalDays: number): SaleRecord[] => {
  const data: SaleRecord[] = [];
  const now = new Date();
  
  for (let dayOffset = 0; dayOffset < totalDays; dayOffset++) {
    const date = new Date(now);
    date.setDate(date.getDate() - dayOffset);
    const dateStr = date.toISOString().split('T')[0];
    
    // Day decay factor to make closer dates have higher volume naturally
    const dayFactor = 1 + (totalDays - dayOffset) / totalDays * 0.6;
    const numSales = Math.max(3, Math.floor(randomBetween(4, 14) * dayFactor));
    
    for (let j = 0; j < numSales; j++) {
      const category = randomPick(categories);
      const region = randomPick(regions);
      const product = randomPick(categoryProducts[category]);
      const customer = `${randomPick(firstNames)} ${randomPick(lastNames)}`;
      const status = randomPick(statuses);
      
      let baseValue = 100;
      switch(category) {
        case 'Eletrônicos': baseValue = randomBetween(150, 4500); break;
        case 'Vestuário': baseValue = randomBetween(40, 350); break;
        case 'Alimentos': baseValue = randomBetween(15, 200); break;
        case 'Livros': baseValue = randomBetween(25, 120); break;
      }
      
      const avatarUrl = randomPick(avatars);
      const categoryImagesArray = categoryImages[category] || categoryImages['Eletrônicos'];
      const productImageUrl = randomPick(categoryImagesArray);

      data.push({
        date: dateStr,
        category,
        region,
        product,
        customer,
        value: baseValue,
        status,
        avatarUrl,
        productImageUrl
      });
    }
  }
  return data;
};

export default function Dashboard({ onBackToPortfolio }: DashboardProps) {
  const [salesData, setSalesData] = useState<SaleRecord[]>([]);
  const [periodDays, setPeriodDays] = useState<number>(30);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [updatedTime, setUpdatedTime] = useState<string>('');

  // Generate initial dataset
  useEffect(() => {
    setSalesData(generateInitialSales(90)); // Generate 90 days of transactions
    const now = new Date();
    setUpdatedTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
  }, []);

  // Filter current period data
  const filteredData = useMemo(() => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - periodDays);

    return salesData.filter(sale => {
      const saleDate = new Date(sale.date);
      if (saleDate < cutoffDate) return false;
      if (categoryFilter !== 'all' && sale.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      if (regionFilter !== 'all' && sale.region.toLowerCase() !== regionFilter.toLowerCase()) return false;
      return true;
    });
  }, [salesData, periodDays, categoryFilter, regionFilter]);

  // Filter previous period data for comparative analysis
  const previousPeriodData = useMemo(() => {
    const cutoffEnd = new Date();
    cutoffEnd.setDate(cutoffEnd.getDate() - periodDays);
    const cutoffStart = new Date(cutoffEnd);
    cutoffStart.setDate(cutoffStart.getDate() - periodDays);

    return salesData.filter(sale => {
      const saleDate = new Date(sale.date);
      if (saleDate < cutoffStart || saleDate >= cutoffEnd) return false;
      if (categoryFilter !== 'all' && sale.category.toLowerCase() !== categoryFilter.toLowerCase()) return false;
      if (regionFilter !== 'all' && sale.region.toLowerCase() !== regionFilter.toLowerCase()) return false;
      return true;
    });
  }, [salesData, periodDays, categoryFilter, regionFilter]);

  // Dynamic live calculations
  const stats = useMemo(() => {
    // Current period stats
    const currentRevenue = filteredData.reduce((sum, item) => sum + item.value, 0);
    const currentSales = filteredData.length;
    const currentCustomers = new Set(filteredData.map(s => s.customer)).size;
    const currentTicket = currentSales > 0 ? currentRevenue / currentSales : 0;

    // Previous period stats
    const prevRevenue = previousPeriodData.reduce((sum, item) => sum + item.value, 0);
    const prevSales = previousPeriodData.length;
    const prevCustomers = new Set(previousPeriodData.map(s => s.customer)).size;
    const prevTicket = prevSales > 0 ? prevRevenue / prevSales : 0;

    const calcPercentage = (curr: number, prev: number) => {
      if (prev === 0) return { val: curr > 0 ? 100 : 0, dir: 'up' };
      const pct = ((curr - prev) / prev) * 100;
      return {
        val: Math.abs(pct).toFixed(1),
        dir: pct >= 0 ? 'up' : 'down'
      };
    };

    return {
      revenue: currentRevenue,
      sales: currentSales,
      customers: currentCustomers,
      ticket: currentTicket,
      change: {
        revenue: calcPercentage(currentRevenue, prevRevenue),
        sales: calcPercentage(currentSales, prevSales),
        customers: calcPercentage(currentCustomers, prevCustomers),
        ticket: calcPercentage(currentTicket, prevTicket),
      }
    };
  }, [filteredData, previousPeriodData]);

  // Top products list
  const topProducts = useMemo(() => {
    const counts: Record<string, { name: string; category: string; count: number; revenue: number; image: string }> = {};
    
    filteredData.forEach(sale => {
      if (!counts[sale.product]) {
        counts[sale.product] = {
          name: sale.product,
          category: sale.category,
          count: 0,
          revenue: 0,
          image: sale.productImageUrl
        };
      }
      counts[sale.product].count++;
      counts[sale.product].revenue += sale.value;
    });

    return Object.values(counts)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);
  }, [filteredData]);

  // Line Chart 1 - Revenue over time
  const revenueChartData = useMemo(() => {
    const dailyMap: Record<string, number> = {};
    
    // Seed dates to avoid gaps
    const cutoffDate = new Date();
    for (let i = 0; i < periodDays; i++) {
      const d = new Date(cutoffDate);
      d.setDate(d.getDate() - i);
      const dStr = d.toISOString().split('T')[0];
      dailyMap[dStr] = 0;
    }

    // Accumulate
    filteredData.forEach(s => {
      if (dailyMap[s.date] !== undefined) {
        dailyMap[s.date] += s.value;
      }
    });

    // Format for Recharts
    return Object.keys(dailyMap)
      .sort()
      .map(date => {
        const parts = date.split('-');
        return {
          formattedDate: `${parts[2]}/${parts[1]}`,
          'Receita (R$)': Math.round(dailyMap[date])
        };
      });
  }, [filteredData, periodDays]);

  // Doughnut Chart 2 - Category share
  const categoryChartData = useMemo(() => {
    const share: Record<string, number> = {};
    filteredData.forEach(s => {
      share[s.category] = (share[s.category] || 0) + s.value;
    });

    return Object.keys(share).map(cat => ({
      name: cat,
      value: Math.round(share[cat])
    }));
  }, [filteredData]);

  // Bar Chart 3 - Desempenho por região
  const regionChartData = useMemo(() => {
    const regMap: Record<string, number> = {};
    regions.forEach(r => { regMap[r] = 0; });

    filteredData.forEach(s => {
      if (regMap[s.region] !== undefined) {
        regMap[s.region] += s.value;
      }
    });

    return Object.keys(regMap).map(region => ({
      name: region,
      'Faturamento (R$)': Math.round(regMap[region])
    }));
  }, [filteredData]);

  // Line/Area Chart 4 - Sales Volume Tendency
  const salesTrendChartData = useMemo(() => {
    const dailyMap: Record<string, number> = {};
    
    // Seed
    const cutoffDate = new Date();
    for (let i = 0; i < periodDays; i++) {
      const d = new Date(cutoffDate);
      d.setDate(d.getDate() - i);
      const dStr = d.toISOString().split('T')[0];
      dailyMap[dStr] = 0;
    }

    filteredData.forEach(s => {
      if (dailyMap[s.date] !== undefined) {
        dailyMap[s.date]++;
      }
    });

    return Object.keys(dailyMap)
      .sort()
      .map(date => {
        const parts = date.split('-');
        return {
          formattedDate: `${parts[2]}/${parts[1]}`,
          'Volume de Vendas': dailyMap[date]
        };
      });
  }, [filteredData, periodDays]);

  // Trigger refreshing simulated updates
  const handleRefresh = () => {
    setIsRefreshing(true);
    
    // Append 1 to 4 new real-time simulated transactions
    setTimeout(() => {
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const newRecords: SaleRecord[] = [];

      for (let i = 0; i < randomBetween(1, 4); i++) {
        const category = randomPick(categories);
        const region = randomPick(regions);
        const product = randomPick(categoryProducts[category]);
        const customer = `${randomPick(firstNames)} ${randomPick(lastNames)}`;
        
        let baseValue = 100;
        switch(category) {
          case 'Eletrônicos': baseValue = randomBetween(150, 4500); break;
          case 'Vestuário': baseValue = randomBetween(40, 350); break;
          case 'Alimentos': baseValue = randomBetween(15, 200); break;
          case 'Livros': baseValue = randomBetween(25, 120); break;
        }

        newRecords.push({
          date: todayStr,
          category,
          region,
          product,
          customer,
          value: baseValue,
          status: Math.random() > 0.15 ? 'completed' : 'pending',
          avatarUrl: randomPick(avatars),
          productImageUrl: randomPick(categoryImages[category])
        });
      }

      setSalesData(prev => [...prev, ...newRecords]);
      setUpdatedTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
      setIsRefreshing(false);
      triggerToast('Painel analítico sincronizado! 📊');
    }, 1200);
  };

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#2d2a26] font-sans antialiased selection:bg-[#5b7f95] selection:text-white pb-16">
      
      {/* Upper Brand strip */}
      <div className="bg-[#2d2a26] text-white py-2 px-6 text-xs font-semibold tracking-wide border-b border-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBackToPortfolio}
            className="text-white hover:text-[#c4956a] font-bold flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-[10px] transition-all transform hover:-translate-x-0.5 active:translate-x-0"
          >
            <ArrowLeft size={10} />
            Voltar ao Portfólio
          </button>
          <div className="flex items-center gap-4">
            <span className="opacity-75 flex items-center gap-1">
              <Clock size={12} className="text-[#c4956a]" />
              Sincronização em Tempo Real Ativa
            </span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="hidden sm:inline opacity-75">Goiânia - GO, BR</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 space-y-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 border-b border-gray-200 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-[#2d2a26] font-display">
              📊 Visão Geral do Negócio
            </h1>
            <p className="text-sm text-[#6b6560] font-medium">
              Acompanhe seus indicadores comerciais e financeiros consolidados
            </p>
          </div>

          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#e8e4df] shadow-xs text-xs font-semibold text-[#6b6560]">
            <span className="w-2 h-2 rounded-full bg-[#7d9b76] animate-ping" />
            <span>Atualizado às {updatedTime}</span>
          </div>
        </div>

        {/* Filter Navigation Bar */}
        <div className="bg-white border border-[#e8e4df] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-4 shadow-sm">
          <span className="text-xs font-bold text-[#6b6560] uppercase tracking-wider flex items-center gap-1.5">
            <Filter size={14} className="text-[#5b7f95]" />
            Período:
          </span>

          <div className="flex flex-wrap gap-2">
            {[
              { label: '7 dias', val: 7 },
              { label: '30 dias', val: 30 },
              { label: '90 dias', val: 90 },
            ].map((p) => (
              <button
                key={p.val}
                onClick={() => setPeriodDays(p.val)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  periodDays === p.val
                    ? 'bg-[#2d2a26] text-white shadow-sm'
                    : 'bg-[#f9f7f4] border border-[#e8e4df] text-[#6b6560] hover:bg-gray-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="h-6 w-px bg-[#e8e4df] hidden md:block" />

          {/* Select dropdowns */}
          <div className="flex flex-col sm:flex-row gap-3 flex-grow sm:flex-grow-0">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#f9f7f4] border border-[#e8e4df] text-[#2d2a26] focus:outline-none focus:border-[#5b7f95] cursor-pointer"
            >
              <option value="all">Todas as categorias</option>
              <option value="eletrônicos">Eletrônicos</option>
              <option value="vestuário">Vestuário</option>
              <option value="alimentos">Alimentos</option>
              <option value="livros">Livros</option>
            </select>

            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="px-4 py-2 rounded-full text-xs font-bold bg-[#f9f7f4] border border-[#e8e4df] text-[#2d2a26] focus:outline-none focus:border-[#5b7f95] cursor-pointer"
            >
              <option value="all">Todas as regiões</option>
              <option value="norte">Região Norte</option>
              <option value="sul">Região Sul</option>
              <option value="leste">Região Leste</option>
              <option value="oeste">Região Oeste</option>
            </select>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="ml-auto flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-transparent border border-[#e8e4df] hover:border-[#c4bdb4] text-[#6b6560] hover:text-[#2d2a26] rounded-full transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
            <span>{isRefreshing ? 'Atualizando...' : 'Atualizar'}</span>
          </button>
        </div>

        {/* 4 Cards Core Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Revenue */}
          <div className="bg-white border border-[#e8e4df] rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#5b7f95]" />
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-[10px] font-bold text-[#6b6560] uppercase tracking-wider">Receita Total</span>
                <DollarSign size={18} className="text-[#5b7f95]" />
              </div>
              <div className="text-2xl font-extrabold text-[#2d2a26] font-mono">
                R$ {stats.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </div>
              <div className={`text-xs font-semibold flex items-center gap-1 ${
                stats.change.revenue.dir === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stats.change.revenue.dir === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{stats.change.revenue.dir === 'up' ? '↑' : '↓'} {stats.change.revenue.val}% vs anterior</span>
              </div>
            </div>
          </div>

          {/* Sales Volume */}
          <div className="bg-white border border-[#e8e4df] rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#8b7aa1]" />
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-[10px] font-bold text-[#6b6560] uppercase tracking-wider">Vendas Realizadas</span>
                <Package size={18} className="text-[#8b7aa1]" />
              </div>
              <div className="text-2xl font-extrabold text-[#2d2a26] font-mono">
                {stats.sales.toLocaleString('pt-BR')}
              </div>
              <div className={`text-xs font-semibold flex items-center gap-1 ${
                stats.change.sales.dir === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stats.change.sales.dir === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{stats.change.sales.dir === 'up' ? '↑' : '↓'} {stats.change.sales.val}% vs anterior</span>
              </div>
            </div>
          </div>

          {/* Active Customers */}
          <div className="bg-white border border-[#e8e4df] rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#c4818c]" />
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-[10px] font-bold text-[#6b6560] uppercase tracking-wider">Clientes Ativos</span>
                <Users size={18} className="text-[#c4818c]" />
              </div>
              <div className="text-2xl font-extrabold text-[#2d2a26] font-mono">
                {stats.customers.toLocaleString('pt-BR')}
              </div>
              <div className={`text-xs font-semibold flex items-center gap-1 ${
                stats.change.customers.dir === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stats.change.customers.dir === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{stats.change.customers.dir === 'up' ? '↑' : '↓'} {stats.change.customers.val}% vs anterior</span>
              </div>
            </div>
          </div>

          {/* Average Ticket */}
          <div className="bg-white border border-[#e8e4df] rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#c4956a]" />
            <div className="space-y-3">
              <div className="flex justify-between items-center text-gray-400">
                <span className="text-[10px] font-bold text-[#6b6560] uppercase tracking-wider">Ticket Médio</span>
                <Target size={18} className="text-[#c4956a]" />
              </div>
              <div className="text-2xl font-extrabold text-[#2d2a26] font-mono">
                R$ {stats.ticket.toFixed(2).replace('.', ',')}
              </div>
              <div className={`text-xs font-semibold flex items-center gap-1 ${
                stats.change.ticket.dir === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stats.change.ticket.dir === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{stats.change.ticket.dir === 'up' ? '↑' : '↓'} {stats.change.ticket.val}% vs anterior</span>
              </div>
            </div>
          </div>

        </div>

        {/* Featured Top Products Showcase Grid (4 columns matching HTML design) */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#6b6560] uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-3 bg-[#c4818c] rounded-full" />
            Produtos em Destaque no Período
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topProducts.map((p, index) => (
              <div 
                key={index}
                className="bg-white border border-[#e8e4df] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer"
              >
                <div className="h-40 bg-gray-100 overflow-hidden relative">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#2d2a26]/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    #{index + 1} Best Seller
                  </span>
                </div>
                <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-[#2d2a26] text-sm truncate">{p.name}</h4>
                    <span className="text-[10px] text-[#6b6560] uppercase font-bold">{p.category}</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2 border-t border-gray-100">
                    <span className="text-base font-extrabold text-[#2d2a26] font-mono">
                      R$ {(p.revenue / p.count).toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-xs text-[#7d9b76] font-bold">
                      {p.count} vendas
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* First Row of Charts (Sales & Categories) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Chart 1 - Sales Line Area (span 7) */}
          <div className="lg:col-span-7 bg-white border border-[#e8e4df] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-baseline flex-wrap gap-2">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-[#2d2a26] flex items-center gap-1.5">
                  <LineChartIcon size={16} className="text-[#5b7f95]" />
                  Receita ao Longo do Tempo
                </h3>
                <p className="text-[11px] text-[#6b6560]">Faturamento acumulado diário no período selecionado</p>
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashboardRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5b7f95" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#5b7f95" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f0eb" vertical={false} />
                  <XAxis 
                    dataKey="formattedDate" 
                    stroke="#a09a93" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    interval={periodDays > 30 ? 6 : 2}
                  />
                  <YAxis 
                    stroke="#a09a93" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(v) => `R$ ${v}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#2d2a26', border: 'none', borderRadius: '10px', color: '#fff' }}
                    labelStyle={{ color: '#c4956a', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Receita (R$)" 
                    stroke="#5b7f95" 
                    strokeWidth={2} 
                    fillOpacity={1} 
                    fill="url(#dashboardRevenueGrad)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2 - Category Pie Share (span 5) */}
          <div className="lg:col-span-5 bg-white border border-[#e8e4df] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#2d2a26] flex items-center gap-1.5">
                <PieChartIcon size={16} className="text-[#8b7aa1]" />
                Distribuição por Categoria
              </h3>
              <p className="text-[11px] text-[#6b6560]">Percentual de participação de faturamento</p>
            </div>

            <div className="h-64 sm:h-72 w-full flex flex-col justify-between items-center">
              <div className="w-full h-48 sm:h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(v) => `R$ ${v.toLocaleString('pt-BR')}`}
                      contentStyle={{ backgroundColor: '#2d2a26', border: 'none', borderRadius: '10px', color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends list matching chart colors */}
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-[#2d2a26] font-semibold">
                {categoryChartData.map((cat, index) => (
                  <div key={cat.name} className="flex items-center gap-1.5">
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: chartColors[index % chartColors.length] }}
                    />
                    <span>{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Second Row of Charts (Regions Performance & Trend Line) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Chart 3 - Region Bar (span 6) */}
          <div className="lg:col-span-6 bg-white border border-[#e8e4df] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#2d2a26] flex items-center gap-1.5">
                <Globe size={16} className="text-[#7d9b76]" />
                Desempenho por Região
              </h3>
              <p className="text-[11px] text-[#6b6560]">Comparativo de vendas geográficas</p>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f0eb" vertical={false} />
                  <XAxis dataKey="name" stroke="#a09a93" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#a09a93" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(v) => `R$ ${v}`}
                  />
                  <Tooltip 
                    formatter={(v) => `R$ ${v}`}
                    contentStyle={{ backgroundColor: '#2d2a26', border: 'none', borderRadius: '10px', color: '#fff' }}
                  />
                  <Bar dataKey="Faturamento (R$)" fill="#7d9b76" radius={[6, 6, 0, 0]} maxBarSize={45}>
                    {regionChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4 - Trend Volume Line (span 6) */}
          <div className="lg:col-span-6 bg-white border border-[#e8e4df] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#2d2a26] flex items-center gap-1.5">
                <TrendingUp size={16} className="text-[#8b7aa1]" />
                Tendência de Vendas
              </h3>
              <p className="text-[11px] text-[#6b6560]">Volume total de transações confirmadas diariamente</p>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesTrendChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashboardTrendGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b7aa1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#8b7aa1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f0eb" vertical={false} />
                  <XAxis 
                    dataKey="formattedDate" 
                    stroke="#a09a93" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    interval={periodDays > 30 ? 6 : 2}
                  />
                  <YAxis stroke="#a09a93" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#2d2a26', border: 'none', borderRadius: '10px', color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Volume de Vendas" 
                    stroke="#8b7aa1" 
                    strokeWidth={2} 
                    fillOpacity={1} 
                    fill="url(#dashboardTrendGrad)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white border border-[#e8e4df] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div className="space-y-0.5">
              <h3 className="text-base font-bold text-[#2d2a26] flex items-center gap-1.5">
                📋 Transações Recentes
              </h3>
              <p className="text-xs text-[#6b6560]">Últimos registros operacionais de vendas do sistema</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#f9f7f4] border border-[#e8e4df] text-[#6b6560]">
              {filteredData.slice(0, 10).length} registros listados
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#e8e4df]">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#f9f7f4] border-b border-[#e8e4df] text-xs font-bold text-[#6b6560] uppercase tracking-wider">
                  <th className="py-3 px-4">Cliente</th>
                  <th className="py-3 px-4">Produto</th>
                  <th className="py-3 px-4">Categoria</th>
                  <th className="py-3 px-4">Valor</th>
                  <th className="py-3 px-4">Data</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3f0eb] font-medium text-[#2d2a26]">
                {filteredData.slice(0, 10).map((sale, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                    
                    {/* Customer */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={sale.avatarUrl} 
                          alt={sale.customer} 
                          className="w-8 h-8 rounded-full object-cover border border-gray-200"
                        />
                        <span className="font-semibold text-[#2d2a26]">{sale.customer}</span>
                      </div>
                    </td>

                    {/* Product */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={sale.productImageUrl} 
                          alt={sale.product} 
                          className="w-9 h-9 rounded-md object-cover border border-[#e8e4df]"
                        />
                        <span className="text-[#2d2a26] text-xs sm:text-sm">{sale.product}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 text-xs text-[#6b6560]">
                      {sale.category}
                    </td>

                    {/* Value */}
                    <td className="py-3 px-4 font-bold font-mono">
                      R$ {sale.value.toFixed(2).replace('.', ',')}
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 text-xs text-[#6b6560]">
                      {new Date(sale.date + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                    </td>

                    {/* Status badge */}
                    <td className="py-3 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                        sale.status === 'completed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : sale.status === 'pending'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {sale.status === 'completed' ? 'Concluído' : sale.status === 'pending' ? 'Pendente' : 'Cancelado'}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Persistent Toast Confirmation Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-4 bg-[#2d2a26] border border-[#c4956a] text-white rounded-xl shadow-xl flex items-center gap-2 text-sm font-semibold"
          >
            <CheckCircle2 size={16} className="text-[#7d9b76]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer copyright block */}
      <footer className="max-w-7xl mx-auto px-6 mt-16 border-t border-[#e8e4df] pt-8 text-center text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Dashboard Analítico. Todos os direitos reservados. Visão Geral do Negócio corporativo.</p>
      </footer>

    </div>
  );
}
