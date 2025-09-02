import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  timezone: string;
  type: 'market' | 'economic' | 'holiday';
  importance: 'high' | 'medium' | 'low';
}

const marketEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'US Federal Reserve Meeting',
    time: '14:00',
    timezone: 'America/New_York',
    type: 'market',
    importance: 'high'
  },
  {
    id: '2',
    title: 'European Central Bank Announcement',
    time: '13:45',
    timezone: 'Europe/Frankfurt',
    type: 'market',
    importance: 'high'
  },
  {
    id: '3',
    title: 'Nigerian GDP Release',
    time: '10:00',
    timezone: 'Africa/Lagos',
    type: 'economic',
    importance: 'medium'
  },
  {
    id: '4',
    title: 'South African Interest Rate Decision',
    time: '14:00',
    timezone: 'Africa/Johannesburg',
    type: 'market',
    importance: 'high'
  },
  {
    id: '5',
    title: 'Ghana Independence Day',
    time: '00:00',
    timezone: 'Africa/Accra',
    type: 'holiday',
    importance: 'low'
  }
];

function CalendarSection() {
  const { theme } = useTheme();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTimezone, setSelectedTimezone] = useState('UTC');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setSelectedDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const formatTimeInTimezone = (time: string, timezone: string) => {
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  };

  const getEventTypeColor = (type: string, importance: string) => {
    if (theme === 'dark') {
      switch (type) {
        case 'market':
          return importance === 'high' ? 'bg-red-900/50 text-red-400 border-red-700' : 'bg-blue-900/50 text-blue-400 border-blue-700';
        case 'economic':
          return 'bg-emerald-900/50 text-emerald-400 border-emerald-700';
        case 'holiday':
          return 'bg-purple-900/50 text-purple-400 border-purple-700';
        default:
          return 'bg-slate-700 text-slate-300 border-slate-600';
      }
    } else {
      switch (type) {
        case 'market':
          return importance === 'high' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-blue-50 text-blue-600 border-blue-200';
        case 'economic':
          return 'bg-emerald-50 text-emerald-600 border-emerald-200';
        case 'holiday':
          return 'bg-purple-50 text-purple-600 border-purple-200';
        default:
          return 'bg-slate-50 text-slate-600 border-slate-200';
      }
    }
  };

  const daysInMonth = getDaysInMonth(selectedDate);
  const firstDay = getFirstDayOfMonth(selectedDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          Financial Calendar
        </h2>
        <p className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
          Important market events and economic announcements
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className={`lg:col-span-2 rounded-xl shadow-sm border p-6 transition-colors duration-300 ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white border-slate-100'
        }`}>
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
              {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigateMonth('prev')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'hover:bg-slate-700 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateMonth('next')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'hover:bg-slate-700 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day Headers */}
            {dayNames.map(day => (
              <div
                key={day}
                className={`p-3 text-center text-sm font-medium ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {day}
              </div>
            ))}

            {/* Empty Days */}
            {emptyDays.map(day => (
              <div key={`empty-${day}`} className="p-3"></div>
            ))}

            {/* Calendar Days */}
            {days.map(day => {
              const isToday = day === currentDate.getDate() && 
                            selectedDate.getMonth() === currentDate.getMonth() && 
                            selectedDate.getFullYear() === currentDate.getFullYear();
              const hasEvents = day <= 15; // Mock: first 15 days have events

              return (
                <button
                  key={day}
                  className={`p-3 text-center rounded-lg transition-all duration-200 relative ${
                    isToday
                      ? 'bg-blue-600 text-white font-bold'
                      : theme === 'dark'
                        ? 'text-slate-300 hover:bg-slate-700'
                        : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {day}
                  {hasEvents && (
                    <div className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                      isToday ? 'bg-white' : 'bg-blue-500'
                    }`}></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Today's Events */}
        <div className={`rounded-xl shadow-sm border p-6 transition-colors duration-300 ${
          theme === 'dark'
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white border-slate-100'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
            <Calendar className="w-5 h-5 mr-2" />
            Today's Events
          </h3>

          {/* Timezone Selector */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
              Display times in:
            </label>
            <select
              value={selectedTimezone}
              onChange={(e) => setSelectedTimezone(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${
                theme === 'dark'
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">New York</option>
              <option value="Europe/London">London</option>
              <option value="Africa/Lagos">Lagos</option>
              <option value="Africa/Accra">Accra</option>
              <option value="Asia/Tokyo">Tokyo</option>
            </select>
          </div>

          <div className="space-y-3">
            {marketEvents.map((event) => (
              <div
                key={event.id}
                className={`p-3 rounded-lg border transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'bg-slate-700 border-slate-600'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(event.type, event.importance)}`}>
                    {event.type.toUpperCase()}
                  </div>
                  <div className={`flex items-center space-x-1 text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Clock className="w-3 h-3" />
                    <span>{formatTimeInTimezone(event.time, selectedTimezone)}</span>
                  </div>
                </div>
                <h4 className={`font-medium text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                  {event.title}
                </h4>
                <div className={`flex items-center space-x-1 text-xs mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Globe className="w-3 h-3" />
                  <span>{event.timezone}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Current Time Display */}
          <div className={`mt-6 p-4 rounded-lg border-2 border-dashed transition-colors duration-300 ${
            theme === 'dark'
              ? 'border-slate-600 bg-slate-700/50'
              : 'border-slate-300 bg-slate-50'
          }`}>
            <div className={`text-center ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              <div className="text-sm mb-1">Current Time ({selectedTimezone})</div>
              <div className="text-2xl font-mono font-bold text-blue-600">
                {new Intl.DateTimeFormat('en-US', {
                  timeZone: selectedTimezone,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: false,
                }).format(currentDate)}
              </div>
              <div className="text-sm">
                {new Intl.DateTimeFormat('en-US', {
                  timeZone: selectedTimezone,
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }).format(currentDate)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className={`rounded-xl shadow-sm border p-6 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-slate-100'
      }`}>
        <h3 className={`text-xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
          This Week's Key Events
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {marketEvents.map((event) => (
            <div
              key={event.id}
              className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
                theme === 'dark'
                  ? 'bg-slate-700 border-slate-600'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(event.type, event.importance)}`}>
                  {event.type.toUpperCase()}
                </div>
                <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {event.importance.toUpperCase()}
                </div>
              </div>
              <h4 className={`font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                {event.title}
              </h4>
              <div className={`flex items-center space-x-2 text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                <Clock className="w-4 h-4" />
                <span>{formatTimeInTimezone(event.time, selectedTimezone)}</span>
              </div>
              <div className={`flex items-center space-x-2 text-xs mt-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                <Globe className="w-3 h-3" />
                <span>{event.timezone}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CalendarSection;