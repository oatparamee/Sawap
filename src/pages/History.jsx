import React, { useState } from 'react';
import { Clock, BookOpen, ArrowRightLeft, Trophy } from 'lucide-react';
import Layout from '../components/Layout';

const mockHistory = [
  { id: 1, type: 'course', title: 'UX Designer in 3 Months', description: 'Completed all modules', date: '2025-01-10', duration: '10h 26m', instructor: 'Brad Frost' },
  { id: 2, type: 'swap', title: 'Python Basics Session', description: 'Learned Python fundamentals with Sarah', date: '2025-01-08', duration: '1h 30m', with: 'Sarah Chen' },
  { id: 3, type: 'achievement', title: 'First Skill Swap', description: 'Completed your first skill swap!', date: '2025-01-05', badge: '🎯' },
  { id: 4, type: 'course', title: 'Digital Marketing Essentials', description: 'Completed 75% of the course', date: '2025-01-02', duration: '6h 30m', instructor: 'Mike Johnson', progress: 75 }
];

const History = () => {
  const [filter, setFilter] = useState('all');
  const filteredHistory = filter === 'all' ? mockHistory : mockHistory.filter(item => item.type === filter);
  const typeIcons = { course: BookOpen, swap: ArrowRightLeft, achievement: Trophy };
  const typeColors = { course: 'bg-blue-50 text-blue-600', swap: 'bg-green-50 text-green-600', achievement: 'bg-primary-orange/10 text-primary-orange' };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-brand-dark-text">History</h1>
            <p className="text-brand-muted-text mt-1">Your learning journey so far</p>
          </div>
          <div className="flex gap-2">
            {['all', 'course', 'swap', 'achievement'].map(type => (
              <button key={type} onClick={() => setFilter(type)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === type ? 'bg-brand-brown text-white' : 'bg-white text-brand-muted-text hover:bg-brand-light-cream'}`}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <div className="card bg-white text-center py-16">
            <Clock className="w-16 h-16 text-brand-muted-text mx-auto mb-4" />
            <h3 className="font-semibold text-xl text-brand-dark-text mb-2">No history yet</h3>
            <p className="text-brand-muted-text mb-6">Start learning to see your history here</p>
            <button className="btn-primary">Explore Courses</button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item, index) => {
              const Icon = typeIcons[item.type];
              const colorClass = typeColors[item.type];
              return (
                <div key={item.id} className="card bg-white flex gap-4 animate-fade-in" style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    {item.type === 'achievement' ? <span className="text-2xl">{item.badge}</span> : <Icon className="w-6 h-6" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-brand-dark-text">{item.title}</h3>
                        <p className="text-sm text-brand-muted-text mt-0.5">{item.description}</p>
                      </div>
                      <div className="text-right text-sm flex-shrink-0">
                        <div className="text-brand-muted-text">{formatDate(item.date)}</div>
                        {item.duration && <div className="flex items-center gap-1 text-brand-muted-text mt-1 justify-end"><Clock className="w-3.5 h-3.5" /><span>{item.duration}</span></div>}
                      </div>
                    </div>
                    {item.progress && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-brand-muted-text mb-1"><span>Progress</span><span>{item.progress}%</span></div>
                        <div className="h-2 bg-brand-light-cream rounded-full overflow-hidden">
                          <div className="h-full bg-brand-gradient rounded-full transition-all" style={{ width: `${item.progress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default History;

