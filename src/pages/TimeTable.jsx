import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Video, User, Plus } from 'lucide-react';
import Layout from '../components/Layout';

const mockSessions = [
  { id: 1, title: 'Python Basics', with: 'Sarah Chen', type: 'learning', date: '2025-01-15', time: '10:00 AM', duration: '1 hour', location: 'Video Call' },
  { id: 2, title: 'UX Design Fundamentals', with: 'Brad Frost', type: 'teaching', date: '2025-01-15', time: '2:00 PM', duration: '1.5 hours', location: 'Video Call' }
];

const TimeTable = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const getDaySessionCount = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return mockSessions.filter(s => s.date === dateStr).length;
  };

  const getSelectedDateSessions = () => {
    if (!selectedDate) return [];
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
    return mockSessions.filter(s => s.date === dateStr);
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear();
  };

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="card bg-white">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-playfair text-2xl font-bold text-brand-dark-text">{monthName}</h2>
                <div className="flex items-center gap-2">
                  <button onClick={prevMonth} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors"><ChevronLeft className="w-5 h-5 text-brand-muted-text" /></button>
                  <button onClick={nextMonth} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors"><ChevronRight className="w-5 h-5 text-brand-muted-text" /></button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-brand-muted-text py-2">{day}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {[...Array(firstDayOfMonth)].map((_, i) => <div key={`empty-${i}`} className="aspect-square"></div>)}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const sessionCount = getDaySessionCount(day);
                  return (
                    <button key={day} onClick={() => setSelectedDate(day)} className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-all relative ${selectedDate === day ? 'bg-brand-brown text-white' : isToday(day) ? 'bg-brand-gradient text-brand-brown' : 'hover:bg-brand-light-cream text-brand-dark-text'}`}>
                      <span className="font-medium">{day}</span>
                      {sessionCount > 0 && (
                        <div className="absolute bottom-1 flex gap-0.5">
                          {[...Array(Math.min(sessionCount, 3))].map((_, i) => <div key={i} className={`w-1.5 h-1.5 rounded-full ${selectedDate === day ? 'bg-white' : 'bg-primary-orange'}`}></div>)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="card bg-white sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-brand-dark-text">{selectedDate ? `${monthName.split(' ')[0]} ${selectedDate}` : 'Select a date'}</h3>
                <button className="p-2 bg-brand-gradient rounded-lg hover:shadow-md transition-all"><Plus className="w-5 h-5 text-brand-brown" /></button>
              </div>

              {!selectedDate ? (
                <div className="text-center py-12">
                  <CalendarIcon className="w-12 h-12 text-brand-muted-text mx-auto mb-3" />
                  <p className="text-brand-muted-text">Click on a date to view sessions</p>
                </div>
              ) : getSelectedDateSessions().length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="w-12 h-12 text-brand-muted-text mx-auto mb-3" />
                  <p className="text-brand-muted-text">No sessions scheduled</p>
                  <button className="btn-primary mt-4 py-2">Schedule a Session</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {getSelectedDateSessions().map(session => (
                    <div key={session.id} className={`p-4 rounded-xl border-l-4 ${session.type === 'learning' ? 'bg-blue-50 border-blue-500' : 'bg-green-50 border-green-500'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-brand-dark-text">{session.title}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${session.type === 'learning' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                          {session.type === 'learning' ? 'Learning' : 'Teaching'}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-brand-muted-text">
                        <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>With {session.with}</span></div>
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{session.time} • {session.duration}</span></div>
                        <div className="flex items-center gap-2"><Video className="w-4 h-4" /><span>{session.location}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TimeTable;

