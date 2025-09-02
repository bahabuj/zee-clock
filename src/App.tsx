import React, { useState, useEffect } from 'react';
import { Clock, DollarSign, TrendingUp, Calendar, Moon, Sun } from 'lucide-react';
import WorldClock from './components/WorldClock';
import CurrencyConverter from './components/CurrencyConverter';
import FXNews from './components/FXNews';
import CalendarSection from './components/CalendarSection';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import logo from './assets/ChatGPT Image Aug 31, 2025, 06_30_58 AM.png';

function AppContent() {
  const [activeTab, setActiveTab] = useState('clock');
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
        : 'bg-gradient-to-br from-slate-50 to-blue-50'
    }`}>
      {/* Header */}
      <header className={`shadow-sm border-b transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-slate-800 border-slate-700' 
          : 'bg-white border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                <img src={logo} alt="Zee-Clock Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent`}>
                  Zee-Clock
                </h1>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  Professional Time & Currency
                </p>
              </div>
            </div>

            {/* Navigation & Theme Toggle */}
            <div className="flex items-center space-x-4">
              <nav className="flex space-x-1">
                <button
                  onClick={() => setActiveTab('clock')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'clock'
                      ? theme === 'dark'
                        ? 'bg-blue-900 text-blue-300 shadow-sm'
                        : 'bg-blue-100 text-blue-700 shadow-sm'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:text-blue-400 hover:bg-slate-700'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <Clock className="w-4 h-4 inline mr-2" />
                  World Clock
                </button>
                <button
                  onClick={() => setActiveTab('converter')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'converter'
                      ? theme === 'dark'
                        ? 'bg-emerald-900 text-emerald-300 shadow-sm'
                        : 'bg-emerald-100 text-emerald-700 shadow-sm'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:text-emerald-400 hover:bg-slate-700'
                        : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                  }`}
                >
                  <DollarSign className="w-4 h-4 inline mr-2" />
                  Currency
                </button>
                <button
                  onClick={() => setActiveTab('news')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'news'
                      ? theme === 'dark'
                        ? 'bg-amber-900 text-amber-300 shadow-sm'
                        : 'bg-amber-100 text-amber-700 shadow-sm'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:text-amber-400 hover:bg-slate-700'
                        : 'text-slate-600 hover:text-amber-600 hover:bg-slate-50'
                  }`}
                >
                  <TrendingUp className="w-4 h-4 inline mr-2" />
                  FX News
                </button>
                <button
                  onClick={() => setActiveTab('calendar')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === 'calendar'
                      ? theme === 'dark'
                        ? 'bg-purple-900 text-purple-300 shadow-sm'
                        : 'bg-purple-100 text-purple-700 shadow-sm'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:text-purple-400 hover:bg-slate-700'
                        : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
                  }`}
                >
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Calendar
                </button>
              </nav>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  theme === 'dark'
                    ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'clock' && <WorldClock />}
        {activeTab === 'converter' && <CurrencyConverter />}
        {activeTab === 'news' && <FXNews />}
        {activeTab === 'calendar' && <CalendarSection />}
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;