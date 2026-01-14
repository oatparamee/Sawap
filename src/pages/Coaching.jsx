import React, { useState } from 'react';
import { Target, Star, Clock, Calendar, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';

const coaches = [
  { id: 1, name: 'Brad Frost', expertise: ['UX Design', 'UI Design'], rating: 5.0, reviews: 142, hourlyRate: 75, availability: 'Mon-Fri', bio: 'Former design lead at Google with 10+ years of experience.', sessions: 320 },
  { id: 2, name: 'Sarah Chen', expertise: ['Python', 'Data Science'], rating: 4.9, reviews: 98, hourlyRate: 80, availability: 'Tue-Sat', bio: 'Data scientist at Fortune 500. Love breaking down complex concepts.', sessions: 245 },
  { id: 3, name: 'James Lee', expertise: ['Public Speaking', 'Leadership'], rating: 4.9, reviews: 156, hourlyRate: 65, availability: 'Mon-Thu', bio: 'TEDx speaker and executive coach. I help introverts become confident.', sessions: 412 }
];

const packages = [
  { name: 'Single Session', description: '1-on-1 coaching session', sessions: 1, duration: '60 min', discount: 0 },
  { name: 'Starter Pack', description: 'Great for beginners', sessions: 4, duration: '60 min each', discount: 10, popular: true },
  { name: 'Growth Pack', description: 'For serious learners', sessions: 8, duration: '60 min each', discount: 20 }
];

const Coaching = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-gradient px-4 py-2 rounded-full mb-6">
            <Target className="w-5 h-5 text-brand-brown" />
            <span className="font-medium text-brand-brown">1-on-1 Coaching</span>
          </div>
          <h1 className="font-playfair text-4xl font-bold text-brand-dark-text mb-4">Personalized Coaching</h1>
          <p className="text-lg text-brand-muted-text max-w-2xl mx-auto">Get dedicated mentorship from industry experts.</p>
        </div>

        <div className="mb-12">
          <h2 className="font-playfair text-2xl font-bold text-brand-dark-text mb-6 text-center">Choose Your Package</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {packages.map((pkg) => (
              <button key={pkg.name} onClick={() => setSelectedPackage(pkg.name)} className={`card bg-white text-left transition-all ${selectedPackage === pkg.name ? 'ring-2 ring-primary-orange' : ''} ${pkg.popular ? 'relative' : ''}`}>
                {pkg.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-orange text-white px-3 py-1 rounded-full text-xs font-medium">Most Popular</div>}
                <h3 className="font-semibold text-lg text-brand-dark-text mb-1">{pkg.name}</h3>
                <p className="text-sm text-brand-muted-text mb-4">{pkg.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /><span>{pkg.sessions} session{pkg.sessions > 1 ? 's' : ''}</span></div>
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary-orange" /><span>{pkg.duration}</span></div>
                  {pkg.discount > 0 && <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary-yellow" /><span className="text-green-600 font-medium">Save {pkg.discount}%</span></div>}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-playfair text-2xl font-bold text-brand-dark-text mb-6">Available Coaches</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {coaches.map((coach, index) => (
              <div key={coach.id} className="card bg-white animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-2xl text-brand-brown">{coach.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg text-brand-dark-text">{coach.name}</h3>
                        <div className="flex items-center gap-2 text-sm">
                          <Star className="w-4 h-4 text-primary-yellow fill-primary-yellow" />
                          <span className="text-brand-dark-text font-medium">{coach.rating}</span>
                          <span className="text-brand-muted-text">({coach.reviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-xl text-brand-dark-text">${coach.hourlyRate}</div>
                        <div className="text-xs text-brand-muted-text">per hour</div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-brand-muted-text my-4">{coach.bio}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {coach.expertise.map((skill, i) => <span key={i} className="px-3 py-1 bg-brand-light-cream rounded-full text-sm text-brand-dark-text">{skill}</span>)}
                </div>
                <div className="flex gap-6 text-sm text-brand-muted-text mb-4 pt-4 border-t border-brand-brown/10">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /><span>{coach.availability}</span></div>
                  <div className="flex items-center gap-2"><Target className="w-4 h-4" /><span>{coach.sessions} sessions</span></div>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 btn-primary flex items-center justify-center gap-2">Book Session<ArrowRight className="w-4 h-4" /></button>
                  <button className="p-3 bg-brand-light-cream rounded-xl hover:bg-brand-cream transition-colors"><MessageSquare className="w-5 h-5 text-brand-muted-text" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Coaching;

