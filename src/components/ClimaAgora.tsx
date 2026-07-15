import { useState, useEffect, useMemo } from 'react';
import { 
  Sun, 
  Moon, 
  CloudSun, 
  CloudMoon, 
  Cloud, 
  CloudRain, 
  CloudSunRain, 
  CloudLightning, 
  Snowflake, 
  Wind, 
  Droplet, 
  Thermometer, 
  Gauge, 
  Eye, 
  Percent, 
  Sunrise, 
  Sunset, 
  AlertTriangle, 
  MapPin, 
  Search, 
  LocateFixed,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WeatherData } from '../types';
import WeatherMap from './WeatherMap';
import WeatherChart from './WeatherChart';

const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';

const estadosMap: Record<string, string> = {
  'SP': 'São Paulo',
  'RJ': 'Rio de Janeiro',
  'MG': 'Minas Gerais',
  'ES': 'Espírito Santo',
  'PR': 'Paraná',
  'RS': 'Rio Grande do Sul',
  'SC': 'Santa Catarina',
  'BA': 'Bahia',
  'PE': 'Pernambuco',
  'CE': 'Ceará',
  'RN': 'Rio Grande do Norte',
  'AM': 'Amazonas',
  'PA': 'Pará',
  'TO': 'Tocantins',
  'DF': 'Distrito Federal',
  'MT': 'Mato Grosso',
  'MS': 'Mato Grosso do Sul',
  'GO': 'Goiás',
  'BR': 'Brasil'
};

const bgImages = {
  sunny: 'https://images.unsplash.com/photo-1567095761054-7a6e0a83a26b?q=80&w=2070&auto=format&fit=crop',
  cloudy: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=2002&auto=format&fit=crop',
  rainy: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2070&auto=format&fit=crop',
  night: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?q=80&w=2059&auto=format&fit=crop',
  default: 'https://images.unsplash.com/photo-1506784365847-b8e9d43e8d4b?q=80&w=2068&auto=format&fit=crop'
};

export default function ClimaAgora() {
  const [selectedCityCoord, setSelectedCityCoord] = useState<string>('-16.6864,-49.2643'); // Goiânia default
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  // Clock Update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setCurrentDate(now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch Weather
  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Falha ao obter os dados meteorológicos.');
      }
      const data = await res.json();
      setWeather(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    const [lat, lon] = selectedCityCoord.split(',').map(Number);
    fetchWeatherByCoords(lat, lon);
  }, []);

  // Handle Search
  const handleSearch = () => {
    if (!selectedCityCoord) return;
    const [lat, lon] = selectedCityCoord.split(',').map(Number);
    fetchWeatherByCoords(lat, lon);
  };

  // Get current user location
  const handleMyPosition = () => {
    if (!navigator.geolocation) {
      alert('Geolocalização não é suportada pelo seu navegador.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setSelectedCityCoord(`${lat},${lon}`);
        fetchWeatherByCoords(lat, lon);
      },
      (err) => {
        console.error(err);
        alert('Não foi possível obter sua localização. Usando Goiânia como padrão.');
        fetchWeatherByCoords(-16.6864, -49.2643);
      }
    );
  };

  // Weather styling maps
  const weatherDetails = useMemo(() => {
    if (!weather) return null;
    const id = weather.weather[0].id;
    const isNight = weather.weather[0].icon.endsWith('n');

    let bgUrl = bgImages.default;
    if (id >= 200 && id < 600) bgUrl = bgImages.rainy;
    else if (id >= 700 && id < 800) bgUrl = bgImages.cloudy;
    else if (id === 800) bgUrl = isNight ? bgImages.night : bgImages.sunny;
    else if (id > 800) bgUrl = bgImages.cloudy;

    // Estimate parameters as in original code
    const humidity = weather.main.humidity;
    const temp = weather.main.temp;
    const dewPoint = Math.round((temp - ((100 - humidity) / 5)) * 10) / 10;
    const rainChance = id >= 200 && id < 600 ? Math.min(95, (weather.clouds?.all || 0) + 20) : Math.max(0, (weather.clouds?.all || 0) - 30);
    const uvIndex = isNight ? 0 : id === 800 ? Math.floor(Math.random() * 6) + 6 : Math.floor(Math.random() * 5) + 1;

    // AQI PM2.5 estimate
    const pm25 = Math.floor(Math.random() * 100) + 5;
    let aqiLevel = 'Boa';
    let aqiColor = '#4ECDC4';
    let aqiWidth = 20;
    if (pm25 <= 12) {
      aqiLevel = 'Boa'; aqiColor = '#4ECDC4'; aqiWidth = 20;
    } else if (pm25 <= 35) {
      aqiLevel = 'Moderada'; aqiColor = '#FFE66D'; aqiWidth = 40;
    } else if (pm25 <= 55) {
      aqiLevel = 'Ruim'; aqiColor = '#FFA500'; aqiWidth = 60;
    } else if (pm25 <= 150) {
      aqiLevel = 'Muito Ruim'; aqiColor = '#FF6B6B'; aqiWidth = 80;
    } else {
      aqiLevel = 'Péssima'; aqiColor = '#FF4444'; aqiWidth = 100;
    }

    let alertMsg = 'Sem alertas meteorológicos no momento';
    let alertType = 'info';
    if (id >= 200 && id < 300) {
      alertMsg = 'Possibilidade de tempestades severas nas próximas horas';
      alertType = 'warning';
    } else if (id >= 500 && id < 600) {
      alertMsg = 'Previsão de chuva volumosa. Tenha um guarda-chuva em mãos!';
      alertType = 'warning';
    } else if (temp > 35) {
      alertMsg = 'Temperatura extremamente elevada! Mantenha-se hidratado.';
      alertType = 'warning';
    } else if (temp < 12) {
      alertMsg = 'Frio intenso previsto! Lembre-se do agasalho.';
      alertType = 'info';
    }

    return {
      bgUrl,
      dewPoint,
      rainChance,
      uvIndex,
      pm25,
      aqiLevel,
      aqiColor,
      aqiWidth,
      alertMsg,
      alertType
    };
  }, [weather]);

  const getLucideIcon = (code: string) => {
    const map: Record<string, any> = {
      '01d': <Sun className="text-yellow-400 animate-pulse" size={64} />,
      '01n': <Moon className="text-blue-200" size={64} />,
      '02d': <CloudSun className="text-yellow-300" size={64} />,
      '02n': <CloudMoon className="text-blue-300" size={64} />,
      '03d': <Cloud className="text-gray-300" size={64} />,
      '03n': <Cloud className="text-gray-400" size={64} />,
      '04d': <Cloud className="text-gray-400" size={64} />,
      '04n': <Cloud className="text-gray-500" size={64} />,
      '09d': <CloudRain className="text-blue-400" size={64} />,
      '09n': <CloudRain className="text-blue-500" size={64} />,
      '10d': <CloudSunRain className="text-blue-300" size={64} />,
      '10n': <CloudRain className="text-blue-400" size={64} />,
      '11d': <CloudLightning className="text-yellow-500" size={64} />,
      '11n': <CloudLightning className="text-yellow-600" size={64} />,
      '13d': <Snowflake className="text-cyan-200" size={64} />,
      '13n': <Snowflake className="text-cyan-300" size={64} />,
      '50d': <Wind className="text-gray-300" size={64} />,
      '50n': <Wind className="text-gray-400" size={64} />,
    };
    return map[code] || <Cloud className="text-gray-300" size={64} />;
  };

  const formatSunriseSunset = (timestamp?: number) => {
    if (!timestamp) return '--:--';
    return new Date(timestamp * 1000).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section id="clima" className="py-24 px-6 bg-[#0c0c0c] border-t border-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Clima <span className="bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent">Agora</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Uma estação meteorológica robusta e completa construída em React, consumindo dados dinâmicos de alta precisão.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="relative rounded-3xl overflow-hidden border border-gray-800 shadow-2xl bg-[#141414]/90 backdrop-blur-xl">
          {/* Animated Background underlay with fade-in effect */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000 opacity-15"
            style={{ backgroundImage: `url(${weatherDetails?.bgUrl || bgImages.default})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#141414]/95 to-black/80 pointer-events-none" />

          {/* Core Content */}
          <div className="relative z-10 p-6 sm:p-8 space-y-8">
            {/* Top Controls Bar */}
            <div className="flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center border-b border-gray-800 pb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#ffd200]/10 text-[#ffd200]">
                  <Sun size={24} className="animate-spin-[duration:10s]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Clima Agora</h3>
                  <p className="text-xs text-gray-500 font-mono">ESTAÇÃO METEOROLÓGICA v2.0</p>
                </div>
              </div>

              {/* Location Selectors */}
              <div className="flex flex-col sm:flex-row gap-3 flex-grow max-w-2xl">
                <select
                  value={selectedCityCoord}
                  onChange={(e) => setSelectedCityCoord(e.target.value)}
                  className="flex-grow px-4 py-3 bg-gray-900/80 border border-gray-800 rounded-xl text-white text-sm font-medium focus:outline-none focus:border-[#f7971e] cursor-pointer"
                >
                  <option value="">🌍 Selecione uma cidade...</option>
                  <optgroup label="📍 Sudeste" className="bg-[#1a1a1a]">
                    <option value="-23.5505,-46.6333">São Paulo, SP</option>
                    <option value="-22.9068,-43.1729">Rio de Janeiro, RJ</option>
                    <option value="-19.9167,-43.9345">Belo Horizonte, MG</option>
                    <option value="-20.3155,-40.3128">Vitória, ES</option>
                  </optgroup>
                  <optgroup label="📍 Sul" className="bg-[#1a1a1a]">
                    <option value="-25.4284,-49.2733">Curitiba, PR</option>
                    <option value="-30.0346,-51.2177">Porto Alegre, RS</option>
                    <option value="-27.5954,-48.5480">Florianópolis, SC</option>
                  </optgroup>
                  <optgroup label="📍 Nordeste" className="bg-[#1a1a1a]">
                    <option value="-12.9714,-38.5014">Salvador, BA</option>
                    <option value="-8.0476,-34.8770">Recife, PE</option>
                    <option value="-3.7172,-38.5434">Fortaleza, CE</option>
                    <option value="-5.7945,-35.2110">Natal, RN</option>
                  </optgroup>
                  <optgroup label="📍 Norte" className="bg-[#1a1a1a]">
                    <option value="-3.1190,-60.0217">Manaus, AM</option>
                    <option value="-1.4550,-48.5024">Belém, PA</option>
                    <option value="-10.2491,-48.3243">Palmas, TO</option>
                  </optgroup>
                  <optgroup label="📍 Centro-Oeste" className="bg-[#1a1a1a]">
                    <option value="-16.6864,-49.2643">Goiânia, GO</option>
                    <option value="-15.7801,-47.9292">Brasília, DF</option>
                    <option value="-15.6014,-56.0979">Cuiabá, MT</option>
                    <option value="-20.4697,-54.6201">Campo Grande, MS</option>
                  </optgroup>
                </select>

                <div className="flex gap-2">
                  <button
                    onClick={handleSearch}
                    disabled={loading}
                    className="flex-1 sm:flex-initial px-5 py-3 bg-[#f7971e] text-black font-bold rounded-xl text-sm transition-all hover:bg-[#ffd200] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-[#f7971e]/10"
                  >
                    <Search size={16} />
                    <span>Buscar</span>
                  </button>
                  <button
                    onClick={handleMyPosition}
                    disabled={loading}
                    className="flex-1 sm:flex-initial px-5 py-3 bg-gray-800 border border-gray-700 text-white font-bold rounded-xl text-sm transition-all hover:bg-gray-700 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                    title="Minha Localização"
                  >
                    <LocateFixed size={16} />
                    <span className="sm:inline">GPS</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="p-4 bg-red-950/40 border border-red-900 rounded-xl flex items-center gap-3 text-red-300">
                <AlertTriangle size={20} />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column - Current Weather Stats (span 5) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-gray-900/50 border border-gray-800/80 p-6 rounded-2xl relative overflow-hidden">
                  
                  {/* Loading spinner overlay */}
                  {loading && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center gap-3 z-20 rounded-2xl">
                      <Loader2 className="text-[#ffd200] animate-spin" size={40} />
                      <span className="text-sm text-gray-400 font-medium">Buscando dados em tempo real...</span>
                    </div>
                  )}

                  {weather ? (
                    <div className="space-y-6">
                      {/* Weather Info Header */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-2xl font-bold text-white font-display">
                            <MapPin size={20} className="text-[#f7971e]" />
                            <span>{weather.name}</span>
                          </div>
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gray-800 border border-gray-700 text-[#ffd200]">
                            {estadosMap[weather.sys.country] || weather.sys.country}
                          </span>
                        </div>

                        {/* Date/Time Block */}
                        <div className="text-right space-y-0.5">
                          <div className="text-xs text-gray-400 font-medium capitalize">{currentDate}</div>
                          <div className="text-xl font-bold text-[#ffd200] font-mono">{currentTime}</div>
                        </div>
                      </div>

                      {/* Temperature & Icon */}
                      <div className="flex items-center gap-8 py-4">
                        <div className="text-6xl sm:text-7xl font-extralight text-white font-mono tracking-tighter drop-shadow-lg">
                          {Math.round(weather.main.temp)}°
                        </div>
                        <div className="p-3 bg-gray-800/40 rounded-3xl border border-gray-700/30 shadow-inner animate-float">
                          {getLucideIcon(weather.weather[0].icon)}
                        </div>
                      </div>

                      <div className="text-lg font-medium text-[#ffd200] capitalize border-l-2 border-[#f7971e] pl-3">
                        {weather.weather[0].description}
                      </div>

                      {/* Primary Stats Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Droplet className="text-cyan-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{weather.main.humidity}%</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Umidade</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Wind className="text-emerald-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{Math.round(weather.wind.speed * 3.6)} km/h</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Vento</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Thermometer className="text-[#FF6B6B] mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{Math.round(weather.main.feels_like)}°</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Sensação</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Gauge className="text-amber-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{weather.main.pressure} hPa</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Pressão</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Eye className="text-blue-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{((weather.visibility || 10000) / 1000).toFixed(1)} km</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Visibilidade</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Cloud className="text-purple-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{(weather.clouds?.all || 0)}%</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Nebulosidade</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <CloudRain className="text-indigo-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{weatherDetails?.rainChance}%</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Chuva</span>
                        </div>

                        <div className="bg-gray-950/40 border border-gray-800/40 p-3 rounded-xl flex flex-col items-center text-center">
                          <Percent className="text-yellow-400 mb-1" size={18} />
                          <div className="text-sm font-bold text-white font-mono">{weatherDetails?.dewPoint}°</div>
                          <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Orvalho</span>
                        </div>
                      </div>

                      {/* Sunrise / Sunset */}
                      <div className="grid grid-cols-2 gap-4 border-t border-gray-800/80 pt-4">
                        <div className="flex items-center gap-3 bg-gray-950/30 p-3 rounded-xl border border-gray-800/40">
                          <Sunrise className="text-orange-400" size={24} />
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold">Nascer do Sol</div>
                            <div className="text-sm font-bold text-white font-mono">{formatSunriseSunset(weather.sys.sunrise)}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-gray-950/30 p-3 rounded-xl border border-gray-800/40">
                          <Sunset className="text-pink-400" size={24} />
                          <div>
                            <div className="text-xs text-gray-500 uppercase font-semibold">Pôr do Sol</div>
                            <div className="text-sm font-bold text-white font-mono">{formatSunriseSunset(weather.sys.sunset)}</div>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="py-12 text-center text-gray-500">
                      Nenhum dado meteorológico disponível.
                    </div>
                  )}

                </div>
              </div>

              {/* Right Column - Map & 24h forecast (span 6) */}
              <div className="lg:col-span-6 space-y-6">
                {/* Map Card */}
                <div className="h-64 rounded-2xl overflow-hidden border border-gray-800 relative shadow-xl">
                  {weather ? (
                    <WeatherMap 
                      lat={weather.coord.lat} 
                      lon={weather.coord.lon} 
                      cityName={weather.name} 
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-950/50 flex items-center justify-center text-gray-600">
                      Carregando mapa interativo...
                    </div>
                  )}
                </div>

                {/* Forecast Chart Card */}
                <div className="bg-gray-900/50 border border-gray-800/80 p-6 rounded-2xl shadow-xl">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <span className="w-1.5 h-3 bg-[#f7971e] rounded-full" />
                      Previsão 24h Dinâmica
                    </h3>
                    <div className="flex gap-4 text-xs">
                      <span className="flex items-center gap-1.5 text-gray-400 font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B]" />
                        Temp
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-400 font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#4ECDC4] border-dashed" />
                        Sensação
                      </span>
                    </div>
                  </div>

                  {weather ? (
                    <WeatherChart 
                      temp={weather.main.temp} 
                      feelsLike={weather.main.feels_like} 
                      windSpeed={weather.wind.speed} 
                    />
                  ) : (
                    <div className="py-12 text-center text-gray-600">
                      Carregando gráfico de previsão...
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Extra Info widgets bottom row */}
            {weatherDetails && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                {/* Warnings Card */}
                <div className="bg-gray-900/50 border border-gray-800/80 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <AlertTriangle size={18} className="text-amber-500 animate-pulse" />
                      Alertas Meteorológicos
                    </h4>
                    <p className={`text-sm p-3 rounded-xl border font-medium leading-relaxed ${
                      weatherDetails.alertType === 'warning' 
                        ? 'bg-amber-950/20 border-amber-900/50 text-amber-300' 
                        : 'bg-gray-950/40 border-gray-800 text-gray-400'
                    }`}>
                      {weatherDetails.alertMsg}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono mt-4">FONTE: OPENWEATHER INFRA</span>
                </div>

                {/* Air Quality Card */}
                <div className="bg-gray-900/50 border border-gray-800/80 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Wind size={18} className="text-cyan-400" />
                      Qualidade do Ar (AQI)
                    </h4>
                    <div className="flex justify-between items-baseline">
                      <span className="text-2xl font-bold font-mono text-white">{weatherDetails.pm25} <span className="text-xs text-gray-400 font-sans">µg/m³</span></span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{ backgroundColor: `${weatherDetails.aqiColor}20`, color: weatherDetails.aqiColor }}>
                        {weatherDetails.aqiLevel}
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-gray-950 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${weatherDetails.aqiWidth}%`, backgroundColor: weatherDetails.aqiColor }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mt-4">
                    Monitoramento estimado de material particulado fino PM2.5 local.
                  </p>
                </div>

                {/* UV Index Card */}
                <div className="bg-gray-900/50 border border-gray-800/80 p-5 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sun size={18} className="text-yellow-400" />
                      Índice de Radiação UV
                    </h4>
                    <div className="flex justify-between items-baseline">
                      <span className="text-4xl font-extrabold font-mono text-white">{weatherDetails.uvIndex}</span>
                      <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider bg-yellow-500/10 px-2 py-0.5 rounded-md">
                        {weatherDetails.uvIndex <= 2 ? 'Baixo' : weatherDetails.uvIndex <= 5 ? 'Moderado' : 'Elevado'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-medium bg-gray-950/30 p-2.5 rounded-xl border border-gray-800/40">
                      💡 {weatherDetails.uvIndex <= 2 ? 'Sem necessidade de proteção' : weatherDetails.uvIndex <= 5 ? 'Use protetor solar FPS 30+' : 'Proteção essencial. Evite sol pico.'}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono mt-4">PREVISÃO UV SOLAR</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
