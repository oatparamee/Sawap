import React, { useState } from 'react';
import { Search, Filter, Star, ArrowRightLeft, MessageSquare, X, Calendar, Clock, Loader2, Check } from 'lucide-react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';

const Community = () => {
  const { communityMembers, searchMembers } = useApp();
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [localSearch, setLocalSearch] = useState('');
  
  // Request Swap Modal State
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [swapRequest, setSwapRequest] = useState({
    mySkill: '',
    wantToLearn: '',
    preferredDays: [],
    preferredTime: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const allSkills = [...new Set(communityMembers.flatMap(m => [...m.skills, ...m.wants]))].sort();
  let filteredMembers = localSearch ? searchMembers(localSearch) : communityMembers;
  if (selectedSkill) filteredMembers = filteredMembers.filter(m => m.skills.includes(selectedSkill) || m.wants.includes(selectedSkill));

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = ['Morning (8AM - 12PM)', 'Afternoon (12PM - 5PM)', 'Evening (5PM - 9PM)', 'Night (9PM - 12AM)'];

  const handleRequestSwap = (member) => {
    setSelectedMember(member);
    setSwapRequest({
      mySkill: '',
      wantToLearn: '',
      preferredDays: [],
      preferredTime: '',
      message: ''
    });
    setShowSwapModal(true);
  };

  const toggleDay = (day) => {
    setSwapRequest(prev => ({
      ...prev,
      preferredDays: prev.preferredDays.includes(day) 
        ? prev.preferredDays.filter(d => d !== day)
        : [...prev.preferredDays, day]
    }));
  };

  const handleSubmitSwap = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSwapModal(false);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const isFormValid = swapRequest.mySkill && swapRequest.wantToLearn && swapRequest.preferredDays.length > 0 && swapRequest.preferredTime;

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-brand-dark-text">Community</h1>
            <p className="text-brand-muted-text mt-1">Find people to swap skills with</p>
          </div>
          <div className="flex gap-3">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted-text" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search members..."
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-brand-brown/10 text-brand-dark-text placeholder:text-brand-muted-text focus:outline-none focus:ring-2 focus:ring-primary-orange/30"
              />
            </div>
            <button onClick={() => setFilterOpen(!filterOpen)} className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-brand-brown/10 hover:bg-brand-light-cream transition-colors">
              <Filter className="w-5 h-5 text-brand-muted-text" />
              <span className="font-medium text-brand-dark-text hidden md:inline">Filter</span>
            </button>
          </div>
        </div>

        {filterOpen && (
          <div className="mb-6 bg-white rounded-xl p-4 shadow-card animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-brand-dark-text">Filter by Skill</h3>
              {selectedSkill && <button onClick={() => setSelectedSkill('')} className="text-sm text-primary-orange hover:underline">Clear filter</button>}
            </div>
            <div className="flex flex-wrap gap-2">
              {allSkills.map((skill) => (
                <button key={skill} onClick={() => setSelectedSkill(skill === selectedSkill ? '' : skill)} className={`px-3 py-1.5 rounded-full text-sm transition-all ${selectedSkill === skill ? 'bg-brand-brown text-white' : 'bg-brand-light-cream text-brand-dark-text hover:bg-brand-cream'}`}>
                  {skill}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-sm text-brand-muted-text mb-6">Showing {filteredMembers.length} members{selectedSkill && ` matching "${selectedSkill}"`}</p>

        {filteredMembers.length === 0 ? (
          <div className="card bg-white text-center py-16">
            <Search className="w-10 h-10 text-brand-muted-text mx-auto mb-3" />
            <h3 className="font-semibold text-brand-dark-text mb-2">No members found</h3>
            <p className="text-brand-muted-text">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member, index) => (
              <div key={member.id} className="card bg-white animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-lg text-brand-brown">{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-brand-dark-text truncate">{member.name}</h3>
                    <div className="flex items-center gap-2 text-sm">
                      <Star className="w-4 h-4 text-primary-yellow fill-primary-yellow" />
                      <span className="text-brand-muted-text">{member.rating}</span>
                      <span className="text-brand-brown/30">•</span>
                      <span className="text-brand-muted-text">{member.swaps} swaps</span>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="text-xs font-medium text-brand-muted-text uppercase tracking-wide mb-2">Can Teach</div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.map((skill, i) => <span key={i} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">{skill}</span>)}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-xs font-medium text-brand-muted-text uppercase tracking-wide mb-2">Wants to Learn</div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.wants.map((skill, i) => <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">{skill}</span>)}
                  </div>
                </div>
                <div className="flex gap-3 pt-4 border-t border-brand-brown/10">
                  <button 
                    onClick={() => handleRequestSwap(member)}
                    className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2"
                  >
                    <ArrowRightLeft className="w-4 h-4" /><span>Request Swap</span>
                  </button>
                  <button className="p-2.5 bg-brand-light-cream rounded-xl hover:bg-brand-cream transition-colors">
                    <MessageSquare className="w-5 h-5 text-brand-muted-text" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Request Swap Modal */}
      {showSwapModal && selectedMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-brand-brown/10 sticky top-0 bg-white">
              <div>
                <h2 className="font-semibold text-xl text-brand-dark-text">Request Skill Swap</h2>
                <p className="text-sm text-brand-muted-text">with {selectedMember.name}</p>
              </div>
              <button onClick={() => setShowSwapModal(false)} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors">
                <X className="w-5 h-5 text-brand-muted-text" />
              </button>
            </div>

            <form onSubmit={handleSubmitSwap} className="p-6 space-y-5">
              {/* My Skill */}
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">What skill can you teach?</label>
                <input
                  type="text"
                  value={swapRequest.mySkill}
                  onChange={(e) => setSwapRequest(prev => ({ ...prev, mySkill: e.target.value }))}
                  placeholder="e.g., Python, Photography, Public Speaking"
                  className="input-field"
                  required
                />
              </div>

              {/* Want to Learn */}
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">What skill do you want to learn?</label>
                <select
                  value={swapRequest.wantToLearn}
                  onChange={(e) => setSwapRequest(prev => ({ ...prev, wantToLearn: e.target.value }))}
                  className="input-field"
                  required
                >
                  <option value="">Select a skill from {selectedMember.name}</option>
                  {selectedMember.skills.map((skill, i) => (
                    <option key={i} value={skill}>{skill}</option>
                  ))}
                </select>
              </div>

              {/* Preferred Days */}
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Preferred Days
                </label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-3 py-2 rounded-lg text-sm transition-all ${
                        swapRequest.preferredDays.includes(day)
                          ? 'bg-brand-brown text-white'
                          : 'bg-brand-light-cream text-brand-dark-text hover:bg-brand-cream'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Time */}
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSwapRequest(prev => ({ ...prev, preferredTime: slot }))}
                      className={`px-3 py-2.5 rounded-lg text-sm transition-all ${
                        swapRequest.preferredTime === slot
                          ? 'bg-brand-brown text-white'
                          : 'bg-brand-light-cream text-brand-dark-text hover:bg-brand-cream'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Message (optional)</label>
                <textarea
                  value={swapRequest.message}
                  onChange={(e) => setSwapRequest(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Introduce yourself and explain why you'd like to swap skills..."
                  rows={3}
                  className="input-field resize-none"
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowSwapModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" />Sending...</>
                  ) : (
                    <>Send Request</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg animate-fade-in flex items-center gap-3 z-50">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <div className="font-medium">Swap Request Sent!</div>
            <div className="text-sm text-white/80">{selectedMember?.name} will be notified</div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Community;
