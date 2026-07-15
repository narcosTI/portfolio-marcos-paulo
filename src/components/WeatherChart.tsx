import { useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

interface WeatherChartProps {
  temp: number;
  feelsLike: number;
  windSpeed: number;
}

export default function WeatherChart({ temp, feelsLike, windSpeed }: WeatherChartProps) {
  const chartData = useMemo(() => {
    const data = [];
    const now = new Date();

    for (let i = 0; i < 24; i++) {
      const h = new Date(now);
      h.setHours(h.getHours() + i);
      const hourStr = `${h.getHours().toString().padStart(2, '0')}:00`;

      // Deterministic, elegant temperature simulation wave mimicking day/night cycle
      const hourEffect = Math.sin(((h.getHours() - 6) * Math.PI) / 12);
      const variation = hourEffect * 4;

      const forecastedTemp = Math.round((temp + variation) * 10) / 10;
      const forecastedFeels = Math.round((feelsLike + variation * 1.2 - windSpeed * 0.05) * 10) / 10;

      data.push({
        time: hourStr,
        'Temperatura (°C)': forecastedTemp,
        'Sensação (°C)': forecastedFeels,
      });
    }
    return data;
  }, [temp, feelsLike, windSpeed]);

  const stats = useMemo(() => {
    const temps = chartData.map((d) => d['Temperatura (°C)']);
    const max = Math.max(...temps);
    const min = Math.min(...temps);
    const avg = Math.round((temps.reduce((sum, t) => sum + t, 0) / temps.length) * 10) / 10;
    const variation = Math.round((max - min) * 10) / 10;

    return { max, min, avg, variation };
  }, [chartData]);

  return (
    <div className="w-full space-y-6">
      {/* Chart container */}
      <div className="h-60 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="feelsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.4)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={3}
            />
            <YAxis
              stroke="rgba(255,255,255,0.4)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}°`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '12px',
                color: '#fff',
              }}
              labelStyle={{ color: '#ffd200', fontWeight: 'bold' }}
            />
            <Area
              type="monotone"
              dataKey="Temperatura (°C)"
              stroke="#FF6B6B"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#tempGradient)"
            />
            <Area
              type="monotone"
              dataKey="Sensação (°C)"
              stroke="#4ECDC4"
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#feelsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Mini Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-gray-900/40 border border-gray-800/60 p-3 rounded-xl text-center">
          <div className="text-xl font-bold text-white font-mono">{stats.avgTemp ?? stats.avg}°C</div>
          <div className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">Média</div>
        </div>
        <div className="bg-gray-900/40 border border-gray-800/60 p-3 rounded-xl text-center">
          <div className="text-xl font-bold text-[#FF6B6B] font-mono">{stats.max}°C</div>
          <div className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">Máxima</div>
        </div>
        <div className="bg-gray-900/40 border border-gray-800/60 p-3 rounded-xl text-center">
          <div className="text-xl font-bold text-[#4ECDC4] font-mono">{stats.min}°C</div>
          <div className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">Mínima</div>
        </div>
        <div className="bg-gray-900/40 border border-gray-800/60 p-3 rounded-xl text-center">
          <div className="text-xl font-bold text-[#ffd200] font-mono">{stats.variation}°C</div>
          <div className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">Variação</div>
        </div>
      </div>
    </div>
  );
}
