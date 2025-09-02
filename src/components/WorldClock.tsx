import React, { useState, useEffect } from 'react';
import { Globe, Search, Heart, Plus, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface TimeZone {
  city: string;
  country: string;
  timezone: string;
  flag: string;
  continent: string;
}

const timeZones: TimeZone[] = [
  // United States
  { city: 'Austin', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸', continent: 'North America' },
  { city: 'New York', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸', continent: 'North America' },
  { city: 'Los Angeles', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸', continent: 'North America' },
  { city: 'Chicago', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸', continent: 'North America' },
  { city: 'Houston', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸', continent: 'North America' },
  { city: 'Phoenix', country: 'United States', timezone: 'America/Phoenix', flag: '🇺🇸', continent: 'North America' },
  { city: 'Philadelphia', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸', continent: 'North America' },
  { city: 'San Antonio', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸', continent: 'North America' },
  { city: 'San Diego', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸', continent: 'North America' },
  { city: 'Dallas', country: 'United States', timezone: 'America/Chicago', flag: '🇺🇸', continent: 'North America' },
  { city: 'San Jose', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸', continent: 'North America' },
  { city: 'Denver', country: 'United States', timezone: 'America/Denver', flag: '🇺🇸', continent: 'North America' },
  { city: 'Seattle', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸', continent: 'North America' },
  { city: 'Boston', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸', continent: 'North America' },
  { city: 'Las Vegas', country: 'United States', timezone: 'America/Los_Angeles', flag: '🇺🇸', continent: 'North America' },
  { city: 'Miami', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸', continent: 'North America' },
  { city: 'Atlanta', country: 'United States', timezone: 'America/New_York', flag: '🇺🇸', continent: 'North America' },
  { city: 'Anchorage', country: 'United States', timezone: 'America/Anchorage', flag: '🇺🇸', continent: 'North America' },
  { city: 'Honolulu', country: 'United States', timezone: 'Pacific/Honolulu', flag: '🇺🇸', continent: 'North America' },
  
  // Africa
  { city: 'Lagos', country: 'Nigeria', timezone: 'Africa/Lagos', flag: '🇳🇬', continent: 'Africa' },
  { city: 'Cairo', country: 'Egypt', timezone: 'Africa/Cairo', flag: '🇪🇬', continent: 'Africa' },
  { city: 'Accra', country: 'Ghana', timezone: 'Africa/Accra', flag: '🇬🇭', continent: 'Africa' },
  { city: 'Johannesburg', country: 'South Africa', timezone: 'Africa/Johannesburg', flag: '🇿🇦', continent: 'Africa' },
  { city: 'Nairobi', country: 'Kenya', timezone: 'Africa/Nairobi', flag: '🇰🇪', continent: 'Africa' },
  { city: 'Casablanca', country: 'Morocco', timezone: 'Africa/Casablanca', flag: '🇲🇦', continent: 'Africa' },
  { city: 'Tunis', country: 'Tunisia', timezone: 'Africa/Tunis', flag: '🇹🇳', continent: 'Africa' },
  { city: 'Algiers', country: 'Algeria', timezone: 'Africa/Algiers', flag: '🇩🇿', continent: 'Africa' },
  { city: 'Kampala', country: 'Uganda', timezone: 'Africa/Kampala', flag: '🇺🇬', continent: 'Africa' },
  { city: 'Dar es Salaam', country: 'Tanzania', timezone: 'Africa/Dar_es_Salaam', flag: '🇹🇿', continent: 'Africa' },
  { city: 'Addis Ababa', country: 'Ethiopia', timezone: 'Africa/Addis_Ababa', flag: '🇪🇹', continent: 'Africa' },
  { city: 'Dakar', country: 'Senegal', timezone: 'Africa/Dakar', flag: '🇸🇳', continent: 'Africa' },
  { city: 'Douala', country: 'Cameroon', timezone: 'Africa/Douala', flag: '🇨🇲', continent: 'Africa' },
  { city: 'Kigali', country: 'Rwanda', timezone: 'Africa/Kigali', flag: '🇷🇼', continent: 'Africa' },
  { city: 'Port Louis', country: 'Mauritius', timezone: 'Indian/Mauritius', flag: '🇲🇺', continent: 'Africa' },
  { city: 'Gaborone', country: 'Botswana', timezone: 'Africa/Gaborone', flag: '🇧🇼', continent: 'Africa' },
  { city: 'Windhoek', country: 'Namibia', timezone: 'Africa/Windhoek', flag: '🇳🇦', continent: 'Africa' },
  { city: 'Maputo', country: 'Mozambique', timezone: 'Africa/Maputo', flag: '🇲🇿', continent: 'Africa' },
  { city: 'Lusaka', country: 'Zambia', timezone: 'Africa/Lusaka', flag: '🇿🇲', continent: 'Africa' },
  { city: 'Tripoli', country: 'Libya', timezone: 'Africa/Tripoli', flag: '🇱🇾', continent: 'Africa' },
  
  // Europe
  { city: 'London', country: 'United Kingdom', timezone: 'Europe/London', flag: '🇬🇧', continent: 'Europe' },
  { city: 'Paris', country: 'France', timezone: 'Europe/Paris', flag: '🇫🇷', continent: 'Europe' },
  { city: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', flag: '🇩🇪', continent: 'Europe' },
  { city: 'Rome', country: 'Italy', timezone: 'Europe/Rome', flag: '🇮🇹', continent: 'Europe' },
  { city: 'Madrid', country: 'Spain', timezone: 'Europe/Madrid', flag: '🇪🇸', continent: 'Europe' },
  { city: 'Moscow', country: 'Russia', timezone: 'Europe/Moscow', flag: '🇷🇺', continent: 'Europe' },
  { city: 'Amsterdam', country: 'Netherlands', timezone: 'Europe/Amsterdam', flag: '🇳🇱', continent: 'Europe' },
  { city: 'Stockholm', country: 'Sweden', timezone: 'Europe/Stockholm', flag: '🇸🇪', continent: 'Europe' },
  { city: 'Oslo', country: 'Norway', timezone: 'Europe/Oslo', flag: '🇳🇴', continent: 'Europe' },
  { city: 'Copenhagen', country: 'Denmark', timezone: 'Europe/Copenhagen', flag: '🇩🇰', continent: 'Europe' },
  { city: 'Helsinki', country: 'Finland', timezone: 'Europe/Helsinki', flag: '🇫🇮', continent: 'Europe' },
  { city: 'Warsaw', country: 'Poland', timezone: 'Europe/Warsaw', flag: '🇵🇱', continent: 'Europe' },
  { city: 'Prague', country: 'Czech Republic', timezone: 'Europe/Prague', flag: '🇨🇿', continent: 'Europe' },
  { city: 'Vienna', country: 'Austria', timezone: 'Europe/Vienna', flag: '🇦🇹', continent: 'Europe' },
  { city: 'Zurich', country: 'Switzerland', timezone: 'Europe/Zurich', flag: '🇨🇭', continent: 'Europe' },
  
  // Asia
  { city: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', flag: '🇯🇵', continent: 'Asia' },
  { city: 'Shanghai', country: 'China', timezone: 'Asia/Shanghai', flag: '🇨🇳', continent: 'Asia' },
  { city: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', flag: '🇮🇳', continent: 'Asia' },
  { city: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', flag: '🇦🇪', continent: 'Asia' },
  { city: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', flag: '🇸🇬', continent: 'Asia' },
  { city: 'Seoul', country: 'South Korea', timezone: 'Asia/Seoul', flag: '🇰🇷', continent: 'Asia' },
  { city: 'Bangkok', country: 'Thailand', timezone: 'Asia/Bangkok', flag: '🇹🇭', continent: 'Asia' },
  { city: 'Jakarta', country: 'Indonesia', timezone: 'Asia/Jakarta', flag: '🇮🇩', continent: 'Asia' },
  { city: 'Manila', country: 'Philippines', timezone: 'Asia/Manila', flag: '🇵🇭', continent: 'Asia' },
  { city: 'Kuala Lumpur', country: 'Malaysia', timezone: 'Asia/Kuala_Lumpur', flag: '🇲🇾', continent: 'Asia' },
  { city: 'Hong Kong', country: 'Hong Kong', timezone: 'Asia/Hong_Kong', flag: '🇭🇰', continent: 'Asia' },
  { city: 'Taipei', country: 'Taiwan', timezone: 'Asia/Taipei', flag: '🇹🇼', continent: 'Asia' },
  { city: 'Riyadh', country: 'Saudi Arabia', timezone: 'Asia/Riyadh', flag: '🇸🇦', continent: 'Asia' },
  { city: 'Tel Aviv', country: 'Israel', timezone: 'Asia/Jerusalem', flag: '🇮🇱', continent: 'Asia' },
  { city: 'Istanbul', country: 'Turkey', timezone: 'Europe/Istanbul', flag: '🇹🇷', continent: 'Asia' },
  
  // Americas
  { city: 'Toronto', country: 'Canada', timezone: 'America/Toronto', flag: '🇨🇦', continent: 'North America' },
  { city: 'Vancouver', country: 'Canada', timezone: 'America/Vancouver', flag: '🇨🇦', continent: 'North America' },
  { city: 'Mexico City', country: 'Mexico', timezone: 'America/Mexico_City', flag: '🇲🇽', continent: 'North America' },
  { city: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', flag: '🇧🇷', continent: 'South America' },
  { city: 'Buenos Aires', country: 'Argentina', timezone: 'America/Argentina/Buenos_Aires', flag: '🇦🇷', continent: 'South America' },
  { city: 'Lima', country: 'Peru', timezone: 'America/Lima', flag: '🇵🇪', continent: 'South America' },
  { city: 'Bogotá', country: 'Colombia', timezone: 'America/Bogota', flag: '🇨🇴', continent: 'South America' },
  { city: 'Santiago', country: 'Chile', timezone: 'America/Santiago', flag: '🇨🇱', continent: 'South America' },
  { city: 'Caracas', country: 'Venezuela', timezone: 'America/Caracas', flag: '🇻🇪', continent: 'South America' },
  
  // Oceania
  { city: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', flag: '🇦🇺', continent: 'Oceania' },
  { city: 'Melbourne', country: 'Australia', timezone: 'Australia/Melbourne', flag: '🇦🇺', continent: 'Oceania' },
  { city: 'Perth', country: 'Australia', timezone: 'Australia/Perth', flag: '🇦🇺', continent: 'Oceania' },
  { city: 'Auckland', country: 'New Zealand', timezone: 'Pacific/Auckland', flag: '🇳🇿', continent: 'Oceania' },
  { city: 'Fiji', country: 'Fiji', timezone: 'Pacific/Fiji', flag: '🇫🇯', continent: 'Oceania' },
];

function WorldClock() {
  const { theme } = useTheme();
  const [currentTimes, setCurrentTimes] = useState<Record<string, Date>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('zee-clock-favorites');
    return saved ? JSON.parse(saved) : ['America/New_York', 'Europe/London', 'Asia/Tokyo'];
  });

  const continents = ['All', ...Array.from(new Set(timeZones.map(tz => tz.continent)))];

  useEffect(() => {
    const updateTimes = () => {
      const times: Record<string, Date> = {};
      timeZones.forEach(tz => {
        times[tz.timezone] = new Date();
      });
      setCurrentTimes(times);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('zee-clock-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (timezone: string) => {
    setFavorites(prev => 
      prev.includes(timezone) 
        ? prev.filter(tz => tz !== timezone)
        : [...prev, timezone]
    );
  };

  const filteredTimeZones = timeZones.filter(tz => {
    const matchesSearch = tz.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tz.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContinent = selectedContinent === 'All' || tz.continent === selectedContinent;
    return matchesSearch && matchesContinent;
  });

  const favoriteTimeZones = timeZones.filter(tz => favorites.includes(tz.timezone));

  const formatTime = (timezone: string) => {
    const date = currentTimes[timezone];
    if (!date) return { time: '--:--:--', date: '--', day: '--' };

    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const dayFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'long',
    });

    return {
      time: timeFormatter.format(date),
      date: dateFormatter.format(date),
      day: dayFormatter.format(date),
    };
  };

  const TimeZoneCard = ({ tz, isFavorite = false }: { tz: TimeZone; isFavorite?: boolean }) => {
    const { time, date, day } = formatTime(tz.timezone);
    const isInFavorites = favorites.includes(tz.timezone);

    return (
      <div
        key={`${tz.timezone}-${tz.city}`}
        className={`rounded-xl shadow-sm border p-6 hover:shadow-md transition-all duration-200 hover:scale-105 ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white border-slate-100'
        } ${isFavorite ? 'ring-2 ring-blue-500' : ''}`}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl">{tz.flag}</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => toggleFavorite(tz.timezone)}
              className={`p-1 rounded-full transition-colors duration-200 ${
                isInFavorites
                  ? 'text-red-500 hover:text-red-600'
                  : theme === 'dark'
                    ? 'text-slate-400 hover:text-red-400'
                    : 'text-slate-400 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isInFavorites ? 'fill-current' : ''}`} />
            </button>
            <Globe className={`w-5 h-5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-400'}`} />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
            {tz.city}
          </h3>
          <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
            {tz.country}
          </p>
          <div className={`border-t pt-3 mt-3 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-100'}`}>
            <div className="text-2xl font-mono font-bold text-blue-600 mb-1">
              {time}
            </div>
            <div className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              <div>{day}</div>
              <div>{date}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          World Clock
        </h2>
        <p className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
          Real-time clocks from around the world
        </p>
      </div>

      {/* Favorites Section */}
      {favoriteTimeZones.length > 0 && (
        <div>
          <h3 className={`text-xl font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
            <Heart className="w-5 h-5 mr-2 text-red-500 fill-current" />
            Favorite Time Zones
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteTimeZones.map((tz) => (
              <TimeZoneCard key={`${tz.timezone}-${tz.city}`} tz={tz} isFavorite={true} />
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className={`w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Search cities or countries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
              theme === 'dark'
                ? 'bg-slate-800 border-slate-600 text-white placeholder-slate-400'
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-500'
            }`}
          />
        </div>
        <select
          value={selectedContinent}
          onChange={(e) => setSelectedContinent(e.target.value)}
          className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
            theme === 'dark'
              ? 'bg-slate-800 border-slate-600 text-white'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {continents.map(continent => (
            <option key={continent} value={continent}>{continent}</option>
          ))}
        </select>
      </div>

      {/* Clock Grid */}
      <div>
        <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          All Time Zones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTimeZones.map((tz) => (
            <TimeZoneCard key={`${tz.timezone}-${tz.city}`} tz={tz} />
          ))}
        </div>
      </div>

      {filteredTimeZones.length === 0 && (
        <div className="text-center py-12">
          <Globe className={`w-12 h-12 mx-auto mb-4 ${theme === 'dark' ? 'text-slate-600' : 'text-slate-300'}`} />
          <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
            No time zones found matching your search.
          </p>
        </div>
      )}
    </div>
  );
}

export default WorldClock;