import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Clock, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  timestamp: string;
  trend: 'up' | 'down' | 'neutral';
  source: string;
  currency: string;
  impact: 'high' | 'medium' | 'low';
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'Nigerian Naira Shows Remarkable Strength Against Dollar',
    summary: 'The Nigerian Naira has gained 2.3% against the US Dollar following positive economic indicators, increased oil exports, and improved foreign investment confidence.',
    timestamp: '2 hours ago',
    trend: 'up',
    source: 'FX Today',
    currency: 'NGN',
    impact: 'high'
  },
  {
    id: '2',
    title: 'Ghanaian Cedi Faces Pressure from Rising Inflation',
    summary: 'The Ghanaian Cedi weakened slightly as inflation concerns continue to affect the currency market, with the central bank considering intervention measures.',
    timestamp: '4 hours ago',
    trend: 'down',
    source: 'African Markets',
    currency: 'GHS',
    impact: 'medium'
  },
  {
    id: '3',
    title: 'South African Rand Benefits from Gold Price Surge',
    summary: 'The South African Rand strengthened following a significant increase in gold prices, boosting investor confidence and commodity-linked currency performance.',
    timestamp: '6 hours ago',
    trend: 'up',
    source: 'Market Watch',
    currency: 'ZAR',
    impact: 'high'
  },
  {
    id: '4',
    title: 'Egyptian Pound Stabilizes After Central Bank Intervention',
    summary: 'The Egyptian Pound has stabilized following strategic intervention by the Central Bank of Egypt, with new monetary policies showing positive results.',
    timestamp: '8 hours ago',
    trend: 'neutral',
    source: 'Cairo Financial',
    currency: 'EGP',
    impact: 'medium'
  },
  {
    id: '5',
    title: 'Kenyan Shilling Gains on Tourism Recovery Momentum',
    summary: 'The Kenyan Shilling has strengthened as tourism numbers continue to recover post-pandemic, with foreign exchange inflows increasing significantly.',
    timestamp: '10 hours ago',
    trend: 'up',
    source: 'East Africa Finance',
    currency: 'KES',
    impact: 'medium'
  },
  {
    id: '6',
    title: 'Moroccan Dirham Remains Stable Amid Regional Uncertainty',
    summary: 'The Moroccan Dirham maintains stability despite regional economic challenges, supported by strong agricultural exports and tourism revenue.',
    timestamp: '12 hours ago',
    trend: 'neutral',
    source: 'Maghreb Economics',
    currency: 'MAD',
    impact: 'low'
  },
  {
    id: '7',
    title: 'West African Franc Shows Resilience in Global Markets',
    summary: 'The West African CFA Franc demonstrates stability across member nations, with coordinated monetary policy supporting regional economic growth.',
    timestamp: '14 hours ago',
    trend: 'up',
    source: 'WAEMU Report',
    currency: 'XOF',
    impact: 'medium'
  },
  {
    id: '8',
    title: 'Ethiopian Birr Strengthens on Coffee Export Boom',
    summary: 'Ethiopia\'s currency gains ground as coffee exports reach record highs, providing crucial foreign exchange earnings for the economy.',
    timestamp: '16 hours ago',
    trend: 'up',
    source: 'Horn of Africa Markets',
    currency: 'ETB',
    impact: 'high'
  }
];

const exchangeRateUpdates = [
  { pair: 'USD/NGN', rate: '850.45', change: '+2.3%', trend: 'up' },
  { pair: 'USD/GHS', rate: '12.15', change: '-0.8%', trend: 'down' },
  { pair: 'USD/ZAR', rate: '18.32', change: '+1.2%', trend: 'up' },
  { pair: 'USD/EGP', rate: '30.95', change: '+0.1%', trend: 'neutral' },
  { pair: 'USD/KES', rate: '149.80', change: '+0.5%', trend: 'up' },
  { pair: 'USD/MAD', rate: '10.05', change: '0.0%', trend: 'neutral' },
  { pair: 'EUR/NGN', rate: '920.15', change: '+1.8%', trend: 'up' },
  { pair: 'GBP/GHS', rate: '16.65', change: '-0.3%', trend: 'down' },
];

function FXNews() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const categories = ['All', 'African Markets', 'Global Markets', 'Analysis', 'Breaking'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-slide for news carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % mockNews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % mockNews.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + mockNews.length) % mockNews.length);
    setIsAutoPlaying(false);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-slate-400"></div>;
    }
  };

  const getTrendColor = (trend: string) => {
    if (theme === 'dark') {
      switch (trend) {
        case 'up':
          return 'text-green-400 bg-green-900/50 border-green-700';
        case 'down':
          return 'text-red-400 bg-red-900/50 border-red-700';
        default:
          return 'text-slate-300 bg-slate-800 border-slate-600';
      }
    } else {
      switch (trend) {
        case 'up':
          return 'text-green-600 bg-green-50 border-green-200';
        case 'down':
          return 'text-red-600 bg-red-50 border-red-200';
        default:
          return 'text-slate-600 bg-slate-50 border-slate-200';
      }
    }
  };

  const getImpactColor = (impact: string) => {
    if (theme === 'dark') {
      switch (impact) {
        case 'high':
          return 'bg-red-900/50 text-red-400 border-red-700';
        case 'medium':
          return 'bg-yellow-900/50 text-yellow-400 border-yellow-700';
        default:
          return 'bg-blue-900/50 text-blue-400 border-blue-700';
      }
    } else {
      switch (impact) {
        case 'high':
          return 'bg-red-50 text-red-600 border-red-200';
        case 'medium':
          return 'bg-yellow-50 text-yellow-600 border-yellow-200';
        default:
          return 'bg-blue-50 text-blue-600 border-blue-200';
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          FX Market News
        </h2>
        <p className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
          Latest foreign exchange rates and market updates
        </p>
        <div className={`flex items-center justify-center space-x-2 mt-4 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
          <Clock className="w-4 h-4" />
          <span>Last updated: {currentTime.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Featured News Slider */}
      <div className={`rounded-xl shadow-lg border overflow-hidden transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-slate-100'
      }`}>
        <div className="relative">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {mockNews.map((news, index) => (
              <div key={news.id} className="w-full flex-shrink-0 p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getTrendColor(news.trend)}`}>
                      {getTrendIcon(news.trend)}
                      <span className="ml-1">{news.currency}</span>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(news.impact)}`}>
                      {news.impact.toUpperCase()} IMPACT
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Clock className="w-3 h-3" />
                    <span>{news.timestamp}</span>
                  </div>
                </div>
                
                <h3 className={`text-2xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                  {news.title}
                </h3>
                
                <p className={`leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                  {news.summary}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    {news.source}
                  </span>
                  <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200">
                    <span>Read full article</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-700 hover:bg-slate-600 text-white'
                : 'bg-white hover:bg-slate-50 text-slate-600 shadow-md'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-700 hover:bg-slate-600 text-white'
                : 'bg-white hover:bg-slate-50 text-slate-600 shadow-md'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {mockNews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? 'bg-blue-600 w-6'
                    : theme === 'dark'
                      ? 'bg-slate-600 hover:bg-slate-500'
                      : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Live Rates Dashboard */}
      <div className={`rounded-xl shadow-sm border p-6 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-slate-100'
      }`}>
        <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          Live Exchange Rates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {exchangeRateUpdates.map((update, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 rounded-lg transition-colors duration-200 ${
                theme === 'dark'
                  ? 'bg-slate-700'
                  : 'bg-slate-50'
              }`}
            >
              <div>
                <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                  {update.pair}
                </div>
                <div className={`text-lg font-bold ${theme === 'dark' ? 'text-slate-100' : 'text-slate-900'}`}>
                  {update.rate}
                </div>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm font-medium border ${getTrendColor(update.trend)}`}>
                {getTrendIcon(update.trend)}
                <span>{update.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              selectedCategory === category
                ? theme === 'dark'
                  ? 'bg-amber-900 text-amber-300 shadow-sm'
                  : 'bg-amber-100 text-amber-700 shadow-sm'
                : theme === 'dark'
                  ? 'text-slate-300 hover:text-amber-400 hover:bg-slate-700'
                  : 'text-slate-600 hover:text-amber-600 hover:bg-slate-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* News Feed */}
      <div className="space-y-4">
        {mockNews.slice(0, 6).map((news) => (
          <article
            key={news.id}
            className={`rounded-xl shadow-sm border p-6 hover:shadow-md transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-slate-100'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getTrendColor(news.trend)}`}>
                  {getTrendIcon(news.trend)}
                  <span className="ml-1">{news.currency}</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(news.impact)}`}>
                  {news.impact.toUpperCase()}
                </div>
                <span className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {news.source}
                </span>
              </div>
              <div className={`flex items-center space-x-1 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                <Clock className="w-3 h-3" />
                <span>{news.timestamp}</span>
              </div>
            </div>
            
            <h3 className={`text-lg font-semibold mb-2 hover:text-blue-600 cursor-pointer transition-colors duration-200 ${
              theme === 'dark' ? 'text-white' : 'text-slate-800'
            }`}>
              {news.title}
            </h3>
            
            <p className={`leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              {news.summary}
            </p>
            
            <div className="flex items-center justify-between">
              <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200">
                <span>Read full article</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Market Summary */}
      <div className={`rounded-xl p-6 border transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-r from-blue-900/50 to-emerald-900/50 border-slate-700'
          : 'bg-gradient-to-r from-blue-50 to-emerald-50 border-slate-100'
      }`}>
        <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          Market Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">+15</div>
            <div className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              Currencies Up
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">-8</div>
            <div className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              Currencies Down
            </div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              6
            </div>
            <div className={`text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              Stable
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FXNews;