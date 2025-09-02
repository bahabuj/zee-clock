import React, { useState, useEffect } from 'react';
import { Search, ArrowRightLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface Currency {
  code: string;
  name: string;
  country: string;
  flag: string;
  symbol: string;
}

const africanCurrencies: Currency[] = [
  { code: 'NGN', name: 'Nigerian Naira', country: 'Nigeria', flag: '🇳🇬', symbol: '₦' },
  { code: 'GHS', name: 'Ghanaian Cedi', country: 'Ghana', flag: '🇬🇭', symbol: '₵' },
  { code: 'ZAR', name: 'South African Rand', country: 'South Africa', flag: '🇿🇦', symbol: 'R' },
  { code: 'EGP', name: 'Egyptian Pound', country: 'Egypt', flag: '🇪🇬', symbol: '£' },
  { code: 'KES', name: 'Kenyan Shilling', country: 'Kenya', flag: '🇰🇪', symbol: 'KSh' },
  { code: 'MAD', name: 'Moroccan Dirham', country: 'Morocco', flag: '🇲🇦', symbol: 'DH' },
  { code: 'TND', name: 'Tunisian Dinar', country: 'Tunisia', flag: '🇹🇳', symbol: 'د.ت' },
  { code: 'DZD', name: 'Algerian Dinar', country: 'Algeria', flag: '🇩🇿', symbol: 'د.ج' },
  { code: 'UGX', name: 'Ugandan Shilling', country: 'Uganda', flag: '🇺🇬', symbol: 'USh' },
  { code: 'TZS', name: 'Tanzanian Shilling', country: 'Tanzania', flag: '🇹🇿', symbol: 'TSh' },
  { code: 'ETB', name: 'Ethiopian Birr', country: 'Ethiopia', flag: '🇪🇹', symbol: 'Br' },
  { code: 'XOF', name: 'West African Franc', country: 'Senegal', flag: '🇸🇳', symbol: 'CFA' },
  { code: 'XAF', name: 'Central African Franc', country: 'Cameroon', flag: '🇨🇲', symbol: 'FCFA' },
  { code: 'RWF', name: 'Rwandan Franc', country: 'Rwanda', flag: '🇷🇼', symbol: 'FRw' },
  { code: 'MUR', name: 'Mauritian Rupee', country: 'Mauritius', flag: '🇲🇺', symbol: '₨' },
  { code: 'BWP', name: 'Botswana Pula', country: 'Botswana', flag: '🇧🇼', symbol: 'P' },
  { code: 'NAD', name: 'Namibian Dollar', country: 'Namibia', flag: '🇳🇦', symbol: 'N$' },
  { code: 'MZN', name: 'Mozambican Metical', country: 'Mozambique', flag: '🇲🇿', symbol: 'MT' },
  { code: 'ZMW', name: 'Zambian Kwacha', country: 'Zambia', flag: '🇿🇲', symbol: 'ZK' },
  { code: 'LYD', name: 'Libyan Dinar', country: 'Libya', flag: '🇱🇾', symbol: 'ل.د' },
  { code: 'AOA', name: 'Angolan Kwanza', country: 'Angola', flag: '🇦🇴', symbol: 'Kz' },
  { code: 'SZL', name: 'Swazi Lilangeni', country: 'Eswatini', flag: '🇸🇿', symbol: 'L' },
  { code: 'LSL', name: 'Lesotho Loti', country: 'Lesotho', flag: '🇱🇸', symbol: 'L' },
  { code: 'MWK', name: 'Malawian Kwacha', country: 'Malawi', flag: '🇲🇼', symbol: 'MK' },
  { code: 'GMD', name: 'Gambian Dalasi', country: 'Gambia', flag: '🇬🇲', symbol: 'D' },
];

const majorCurrencies: Currency[] = [
  { code: 'USD', name: 'US Dollar', country: 'United States', flag: '🇺🇸', symbol: '$' },
  { code: 'EUR', name: 'Euro', country: 'European Union', flag: '🇪🇺', symbol: '€' },
  { code: 'GBP', name: 'British Pound', country: 'United Kingdom', flag: '🇬🇧', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', country: 'Japan', flag: '🇯🇵', symbol: '¥' },
  { code: 'CNY', name: 'Chinese Yuan', country: 'China', flag: '🇨🇳', symbol: '¥' },
  { code: 'CAD', name: 'Canadian Dollar', country: 'Canada', flag: '🇨🇦', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', country: 'Australia', flag: '🇦🇺', symbol: 'A$' },
  { code: 'CHF', name: 'Swiss Franc', country: 'Switzerland', flag: '🇨🇭', symbol: 'CHF' },
];

const allCurrencies = [...africanCurrencies, ...majorCurrencies];

function CurrencyConverter() {
  const { theme } = useTheme();
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('NGN');
  const [amount, setAmount] = useState(1);
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  useEffect(() => {
    fetchExchangeRates();
    const interval = setInterval(fetchExchangeRates, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const fetchExchangeRates = async () => {
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await response.json();
      setExchangeRates(data.rates);
    } catch (error) {
      console.error('Failed to fetch exchange rates:', error);
      // Fallback rates for demo
      setExchangeRates({
        NGN: 850, GHS: 12, ZAR: 18, EGP: 31, KES: 150, MAD: 10,
        EUR: 0.85, GBP: 0.73, JPY: 150, CNY: 7.2, USD: 1,
        TND: 3.1, DZD: 134, UGX: 3700, TZS: 2300, ETB: 55,
        XOF: 590, XAF: 590, RWF: 1100, MUR: 45, BWP: 13,
        NAD: 18, MZN: 64, ZMW: 18, LYD: 4.8, AOA: 830,
        CAD: 1.35, AUD: 1.5, CHF: 0.9
      });
    } finally {
      setLoading(false);
    }
  };

  const convertCurrency = (amount: number, from: string, to: string): number => {
    if (!exchangeRates[from] || !exchangeRates[to]) return 0;
    const usdAmount = amount / exchangeRates[from];
    return usdAmount * exchangeRates[to];
  };

  const filteredCurrencies = allCurrencies.filter(currency =>
    currency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertedAmount = convertCurrency(amount, fromCurrency, toCurrency);
  const fromCurrencyData = allCurrencies.find(c => c.code === fromCurrency);
  const toCurrencyData = allCurrencies.find(c => c.code === toCurrency);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          Currency Converter
        </h2>
        <p className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
          Convert between African and world currencies
        </p>
      </div>

      {/* Converter Card */}
      <div className="max-w-2xl mx-auto">
        <div className={`rounded-xl shadow-lg border p-6 transition-colors duration-300 ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white border-slate-100'
        }`}>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
              <p className={`mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                Loading exchange rates...
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Amount Input */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                  Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className={`w-full px-4 py-3 text-2xl font-semibold border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors duration-200 ${
                    theme === 'dark'
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-500'
                  }`}
                  placeholder="Enter amount"
                />
              </div>

              {/* Currency Selectors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                {/* From Currency */}
                <div className="relative">
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    From
                  </label>
                  <button
                    onClick={() => setShowFromDropdown(!showFromDropdown)}
                    className={`w-full flex items-center justify-between px-4 py-3 border rounded-lg hover:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{fromCurrencyData?.flag}</span>
                      <div className="text-left">
                        <div className="font-semibold">{fromCurrency}</div>
                        <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          {fromCurrencyData?.symbol}
                        </div>
                      </div>
                    </div>
                  </button>
                  
                  {showFromDropdown && (
                    <div className={`absolute top-full left-0 right-0 z-10 mt-1 border rounded-lg shadow-lg max-h-60 overflow-y-auto transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-white border-slate-200'
                    }`}>
                      <div className="p-2">
                        <input
                          type="text"
                          placeholder="Search currencies..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-500'
                          }`}
                        />
                      </div>
                      {filteredCurrencies.map((currency) => (
                        <button
                          key={currency.code}
                          onClick={() => {
                            setFromCurrency(currency.code);
                            setShowFromDropdown(false);
                            setSearchTerm('');
                          }}
                          className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'hover:bg-slate-700 text-white'
                              : 'hover:bg-slate-50 text-slate-900'
                          }`}
                        >
                          <span className="text-xl">{currency.flag}</span>
                          <div>
                            <div className="font-medium">{currency.code}</div>
                            <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                              {currency.name}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <button
                    onClick={swapCurrencies}
                    className={`p-3 rounded-full transition-all duration-200 ${
                      theme === 'dark'
                        ? 'bg-emerald-900 hover:bg-emerald-800 text-emerald-400'
                        : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-600'
                    }`}
                  >
                    <ArrowRightLeft className="w-5 h-5" />
                  </button>
                </div>

                {/* To Currency */}
                <div className="relative">
                  <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    To
                  </label>
                  <button
                    onClick={() => setShowToDropdown(!showToDropdown)}
                    className={`w-full flex items-center justify-between px-4 py-3 border rounded-lg hover:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'bg-slate-700 border-slate-600 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{toCurrencyData?.flag}</span>
                      <div className="text-left">
                        <div className="font-semibold">{toCurrency}</div>
                        <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          {toCurrencyData?.symbol}
                        </div>
                      </div>
                    </div>
                  </button>
                  
                  {showToDropdown && (
                    <div className={`absolute top-full left-0 right-0 z-10 mt-1 border rounded-lg shadow-lg max-h-60 overflow-y-auto transition-colors duration-200 ${
                      theme === 'dark'
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-white border-slate-200'
                    }`}>
                      <div className="p-2">
                        <input
                          type="text"
                          placeholder="Search currencies..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400'
                              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-500'
                          }`}
                        />
                      </div>
                      {filteredCurrencies.map((currency) => (
                        <button
                          key={currency.code}
                          onClick={() => {
                            setToCurrency(currency.code);
                            setShowToDropdown(false);
                            setSearchTerm('');
                          }}
                          className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors duration-200 ${
                            theme === 'dark'
                              ? 'hover:bg-slate-700 text-white'
                              : 'hover:bg-slate-50 text-slate-900'
                          }`}
                        >
                          <span className="text-xl">{currency.flag}</span>
                          <div>
                            <div className="font-medium">{currency.code}</div>
                            <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                              {currency.name}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Result */}
              <div className={`rounded-lg p-6 text-center transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-emerald-900/50 to-blue-900/50'
                  : 'bg-gradient-to-r from-emerald-50 to-blue-50'
              }`}>
                <div className={`text-sm mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                  Converted Amount
                </div>
                <div className="text-3xl font-bold text-emerald-600">
                  {toCurrencyData?.symbol}{convertedAmount.toLocaleString(undefined, { 
                    minimumFractionDigits: 2, 
                    maximumFractionDigits: 2 
                  })} {toCurrency}
                </div>
                <div className={`text-sm mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  1 {fromCurrency} = {toCurrencyData?.symbol}{(convertedAmount / amount).toFixed(4)} {toCurrency}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* African Currencies Quick Access */}
      <div>
        <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          African Currencies
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {africanCurrencies.map((currency) => {
            const rate = exchangeRates[currency.code] || 0;
            return (
              <div
                key={currency.code}
                className={`rounded-lg border p-4 hover:shadow-md transition-all duration-200 cursor-pointer hover:scale-105 ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-700 hover:bg-slate-750'
                    : 'bg-white border-slate-100'
                }`}
                onClick={() => setToCurrency(currency.code)}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl">{currency.flag}</span>
                  <div>
                    <div className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      {currency.code}
                    </div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {currency.country}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-emerald-600">
                    {currency.symbol}{rate.toFixed(2)}
                  </div>
                  <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    per 1 USD
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CurrencyConverter;