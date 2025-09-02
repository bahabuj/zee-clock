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

interface ExchangeRate {
  pair: string;
  rate: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}

const MARKETAUX_API_KEY = 'uGUKmsPn7cwQMmahhObtkmXvnCcUnWNlPHzIlFtI';
const NEWS_API_ENDPOINT = `https://api.marketaux.com/v1/news/all?api_token=${MARKETAUX_API_KEY}&languages=en&filter_entities=true&entity_types=currency&sentiment_gte=-1&sentiment_lte=1`;
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes in milliseconds
const RETRY_DELAY = 5000; // 5 seconds in milliseconds
const MAX_RETRIES = 3;

const currencies = [
  { code: 'GBP', name: 'British Pound', rate: '₦1,450.00', trend: 'up' },
  { code: 'USD', name: 'US Dollar', rate: '₦1,160.00', trend: 'down' },
  { code: 'CAD', name: 'Canadian Dollar', rate: '₦860.00', trend: 'up' },
  { code: 'ZAR', name: 'South African Rand', rate: '₦61.50', trend: 'neutral' },
  { code: 'JPY', name: 'Japanese Yen', rate: '₦7.75', trend: 'up' },
  { code: 'EUR', name: 'Euro', rate: '₦1,250.00', trend: 'down' },
  { code: 'GHS', name: 'Ghanaian Cedi', rate: '₦95.00', trend: 'neutral' },
  { code: 'XOF', name: 'CFA Franc', rate: '₦1.90', trend: 'down' },
  { code: 'TND', name: 'Tunisian Dinar', rate: '₦370.00', trend: 'up' }
];

function FXNews() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchTime, setLastFetchTime] = useState<number>(0);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        const updatedCurrencies = currencies.map(currency => {
          const currentRate = data.rates[currency.code];
          const previousRate = parseFloat(currency.rate.replace('₦', '').replace(',', ''));
          const newRate = (data.rates.NGN / currentRate).toFixed(2);
          
          return {
            ...currency,
            rate: `₦${newRate}`,
            trend: currentRate > previousRate ? 'up' : currentRate < previousRate ? 'down' : 'neutral'
          };
        });
        
        setExchangeRates(updatedCurrencies);
      } catch (error) {
        console.error('Error fetching exchange rates:', error);
      }
    };

    fetchRates();
    const ratesInterval = setInterval(fetchRates, 60000); // Update every minute

    return () => clearInterval(ratesInterval);
  }, []);

  const categories = ['All', 'African Markets', 'Global Markets', 'Analysis', 'Breaking'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchNews = async (retryAttempt = 0) => {
      try {
        const now = Date.now();
        if (now - lastFetchTime < CACHE_DURATION && news.length > 0) {
          setLoading(false);
          return;
        }

        setLoading(true);
        console.log('Fetching forex news from Marketaux...');

        const response = await fetch(NEWS_API_ENDPOINT, {
          mode: 'cors',
          headers: {
            'User-Agent': 'Mozilla/5.0',
            'Accept': 'application/json',
            'Origin': window.location.origin
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('News API Response:', data);

        if (!data.data || !Array.isArray(data.data)) {
          throw new Error('Invalid API response structure');
        }

        const formattedNews = data.data
          .filter((item: any) => item && item.title && item.published_at)
          .map((item: any) => ({
            id: item.uuid || String(Math.random()),
            title: item.title,
            summary: item.description || 'No summary available',
            timestamp: new Date(item.published_at).toLocaleString(),
            trend: determineTrend(item.entities?.[0]?.sentiment_score || 0),
            source: item.source || 'Unknown Source',
            currency: 'FOREX',
            impact: determineImpact(item.relevance_score || 0)
          }));

        if (formattedNews.length === 0) {
          throw new Error('No news items found in the API response');
        }

        console.log('Formatted news items:', formattedNews);
        setNews(formattedNews);
        setLastFetchTime(now);
        setError(null);
        setRetryCount(0);
      } catch (err) {
        console.error('Error fetching news:', err);
        let errorMessage = 'Failed to fetch news. Please try again later.';

        if (err instanceof Error) {
          if (err.message.includes('HTTP error')) {
            errorMessage = 'Network error. Please check your internet connection.';
          } else if (err.message.includes('Failed to fetch')) {
            errorMessage = 'Unable to connect to the API. Please check your internet connection and try again.';
          } else {
            errorMessage = err.message;
          }
        }

        setError(errorMessage);
        
        if (retryAttempt < MAX_RETRIES && news.length === 0) {
          console.log(`Retrying in ${RETRY_DELAY/1000} seconds... (Attempt ${retryAttempt + 1}/${MAX_RETRIES})`);
          setTimeout(() => fetchNews(retryAttempt + 1), RETRY_DELAY);
          return;
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
    const newsInterval = setInterval(() => fetchNews(), CACHE_DURATION);
    return () => clearInterval(newsInterval);
  }, [lastFetchTime, news.length]);

  const determineTrend = (sentimentScore: number): 'up' | 'down' | 'neutral' => {
    if (sentimentScore > 0.2) return 'up';
    if (sentimentScore < -0.2) return 'down';
    return 'neutral';
  };

  const extractCurrency = (topics: string[]): string => {
    const currencyTopic = topics.find(topic => topic.includes('forex'));
    return currencyTopic ? currencyTopic.toUpperCase() : 'FOREX';
  };

  const determineImpact = (relevanceScore: number): 'high' | 'medium' | 'low' => {
    if (relevanceScore > 0.8) return 'high';
    if (relevanceScore > 0.5) return 'medium';
    return 'low';
  };

  const nextSlide = () => {
    if (news.length === 0) return;
    setCurrentSlide(prev => (prev + 1) % news.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    if (news.length === 0) return;
    setCurrentSlide(prev => (prev - 1 + news.length) % news.length);
    setIsAutoPlaying(false);
  };

  // Auto-slide for news carousel
  useEffect(() => {
    if (!isAutoPlaying || news.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % news.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, news.length]);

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

  if (loading && news.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error && news.length === 0) {
    return (
      <div className="text-center p-8">
        <p className={`text-lg ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>{error}</p>
        <button
          onClick={() => {
            setLastFetchTime(0);
            setRetryCount(0);
          }}
          className={`mt-4 px-4 py-2 rounded-md ${theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white transition-colors`}
        >
          Try Again
        </button>
      </div>
    );
  }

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

      {/* Currency Ticker */}
      <div className={`relative overflow-hidden h-16 rounded-xl shadow-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
        <div className="absolute inset-0 flex items-center whitespace-nowrap">
          <div className="animate-marquee inline-flex">
            {[...currencies, ...currencies].map((currency, index) => (
              <div
                key={`${currency.code}-${index}`}
                className={`flex items-center space-x-4 px-8 py-2 border-r ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'} min-w-max`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-lg">{currency.code}</span>
                  <span className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>/NGN</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    {currency.rate}
                  </span>
                  {currency.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {currency.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                  {currency.trend === 'neutral' && <div className="w-4 h-4 rounded-full bg-slate-400" />}
                </div>
              </div>
            ))}
          </div>
          <div className="animate-marquee inline-flex">
            {[...currencies, ...currencies].map((currency, index) => (
              <div
                key={`${currency.code}-${index}-duplicate`}
                className={`flex items-center space-x-4 px-8 py-2 border-r ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'} min-w-max`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-lg">{currency.code}</span>
                  <span className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>/NGN</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    {currency.rate}
                  </span>
                  {currency.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {currency.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                  {currency.trend === 'neutral' && <div className="w-4 h-4 rounded-full bg-slate-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured News Slider */}
      {news.length > 0 && (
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
              {news.map((newsItem, index) => (
                <div key={newsItem.id} className="w-full flex-shrink-0 p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getTrendColor(newsItem.trend)}`}>
                        {getTrendIcon(newsItem.trend)}
                        <span className="ml-1">{newsItem.currency}</span>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(newsItem.impact)}`}>
                        {newsItem.impact.toUpperCase()} IMPACT
                      </div>
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Clock className="w-3 h-3" />
                      <span>{newsItem.timestamp}</span>
                    </div>
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-3 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                    {newsItem.title}
                  </h3>
                  
                  <p className={`leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                    {newsItem.summary}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {newsItem.source}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className={`absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full ${theme === 'dark' ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-white text-slate-800 hover:bg-slate-100'} shadow-lg transition-colors`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full ${theme === 'dark' ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-white text-slate-800 hover:bg-slate-100'} shadow-lg transition-colors`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FXNews;