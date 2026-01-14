import React, { useState } from 'react';
import { Users, Plus, Search, Calendar, Clock, MapPin, X, Loader2, Check, ChevronRight, Star } from 'lucide-react';
import Layout from '../components/Layout';

const mockGroups = [
  {
    id: '1',
    name: 'Python for Beginners',
    description: 'Learn Python programming from scratch. Perfect for absolute beginners who want to start their coding journey.',
    skill: 'Python',
    host: { name: 'Sarah Chen', avatar: 'SC', rating: 4.9 },
    members: 24,
    maxMembers: 30,
    schedule: 'Every Saturday',
    time: '10:00 AM - 12:00 PM',
    location: 'Online (Zoom)',
    isFree: true,
    joined: false
  },
  {
    id: '2',
    name: 'UX Design Workshop',
    description: 'Weekly workshop covering UX fundamentals, user research, wireframing, and prototyping with Figma.',
    skill: 'UX Design',
    host: { name: 'Brad Frost', avatar: 'BF', rating: 5.0 },
    members: 18,
    maxMembers: 20,
    schedule: 'Every Wednesday',
    time: '6:00 PM - 8:00 PM',
    location: 'Online (Google Meet)',
    isFree: true,
    joined: true
  },
  {
    id: '3',
    name: 'Public Speaking Club',
    description: 'Practice public speaking in a supportive environment. Each session includes exercises and feedback.',
    skill: 'Public Speaking',
    host: { name: 'James Lee', avatar: 'JL', rating: 4.9 },
    members: 12,
    maxMembers: 15,
    schedule: 'Every Monday',
    time: '7:00 PM - 9:00 PM',
    location: 'Online (Zoom)',
    isFree: true,
    joined: false
  },
  {
    id: '4',
    name: 'Photography Basics',
    description: 'Learn composition, lighting, and editing. Bring your camera or use your phone!',
    skill: 'Photography',
    host: { name: 'Emma Wilson', avatar: 'EW', rating: 4.8 },
    members: 8,
    maxMembers: 12,
    schedule: 'Every Sunday',
    time: '2:00 PM - 4:00 PM',
    location: 'Online (Discord)',
    isFree: true,
    joined: false
  }
];

const skillCategories = ['All', 'Programming', 'Design', 'Marketing', 'Photography', 'Communication', 'Data Science', 'Other'];

const Groups = () => {
  const [groups, setGroups] = useState(mockGroups);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinSuccess, setShowJoinSuccess] = useState(false);
  const [joinedGroupName, setJoinedGroupName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  
  const [newGroup, setNewGroup] = useState({
    name: '',
    description: '',
    skill: '',
    maxMembers: 20,
    schedule: '',
    time: '',
    location: 'Online (Zoom)'
  });

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          group.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          group.host.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || group.skill.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const handleJoinGroup = (groupId) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId && !g.joined && g.members < g.maxMembers) {
        setJoinedGroupName(g.name);
        setShowJoinSuccess(true);
        setTimeout(() => setShowJoinSuccess(false), 3000);
        return { ...g, joined: true, members: g.members + 1 };
      }
      return g;
    }));
  };

  const handleLeaveGroup = (groupId) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId && g.joined) {
        return { ...g, joined: false, members: g.members - 1 };
      }
      return g;
    }));
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newGroupData = {
      id: Date.now().toString(),
      ...newGroup,
      host: { name: 'You', avatar: 'YO', rating: 5.0 },
      members: 1,
      isFree: true,
      joined: true
    };
    
    setGroups(prev => [newGroupData, ...prev]);
    setIsCreating(false);
    setShowCreateModal(false);
    setNewGroup({
      name: '',
      description: '',
      skill: '',
      maxMembers: 20,
      schedule: '',
      time: '',
      location: 'Online (Zoom)'
    });
  };

  const isCreateFormValid = newGroup.name && newGroup.description && newGroup.skill && newGroup.schedule && newGroup.time;

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-brand-dark-text">Group Skill Swap</h1>
            <p className="text-brand-muted-text mt-1">Join free group sessions and learn together</p>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Group
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted-text" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groups, skills, or hosts..."
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-brand-brown/10 text-brand-dark-text placeholder:text-brand-muted-text focus:outline-none focus:ring-2 focus:ring-primary-orange/30"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {skillCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-brand-brown text-white'
                  : 'bg-white text-brand-dark-text hover:bg-brand-light-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card bg-white p-4 text-center">
            <div className="font-playfair text-2xl font-bold text-brand-dark-text">{groups.length}</div>
            <div className="text-sm text-brand-muted-text">Active Groups</div>
          </div>
          <div className="card bg-white p-4 text-center">
            <div className="font-playfair text-2xl font-bold text-brand-dark-text">{groups.reduce((acc, g) => acc + g.members, 0)}</div>
            <div className="text-sm text-brand-muted-text">Total Members</div>
          </div>
          <div className="card bg-white p-4 text-center">
            <div className="font-playfair text-2xl font-bold text-green-600">FREE</div>
            <div className="text-sm text-brand-muted-text">All Groups</div>
          </div>
          <div className="card bg-white p-4 text-center">
            <div className="font-playfair text-2xl font-bold text-brand-dark-text">{groups.filter(g => g.joined).length}</div>
            <div className="text-sm text-brand-muted-text">Joined</div>
          </div>
        </div>

        {/* Groups Grid */}
        {filteredGroups.length === 0 ? (
          <div className="card bg-white text-center py-16">
            <Users className="w-12 h-12 text-brand-muted-text mx-auto mb-3" />
            <h3 className="font-semibold text-brand-dark-text mb-2">No groups found</h3>
            <p className="text-brand-muted-text mb-6">Try adjusting your search or create a new group</p>
            <button onClick={() => setShowCreateModal(true)} className="btn-primary">
              Create a Group
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredGroups.map((group, index) => (
              <div 
                key={group.id} 
                className="card bg-white animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">FREE</span>
                      <span className="px-2 py-1 bg-brand-light-cream text-brand-dark-text text-xs rounded-full">{group.skill}</span>
                    </div>
                    <h3 className="font-semibold text-lg text-brand-dark-text">{group.name}</h3>
                  </div>
                  {group.joined && (
                    <span className="px-3 py-1 bg-primary-orange/10 text-primary-orange text-xs font-medium rounded-full">
                      Joined
                    </span>
                  )}
                </div>

                <p className="text-sm text-brand-muted-text mb-4 line-clamp-2">{group.description}</p>

                {/* Host */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-brand-brown/10">
                  <div className="w-10 h-10 bg-brand-gradient rounded-xl flex items-center justify-center">
                    <span className="font-medium text-sm text-brand-brown">{group.host.avatar}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-brand-dark-text">{group.host.name}</div>
                    <div className="flex items-center gap-1 text-xs text-brand-muted-text">
                      <Star className="w-3 h-3 text-primary-yellow fill-primary-yellow" />
                      {group.host.rating} rating
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-brand-muted-text">
                    <Calendar className="w-4 h-4" />
                    <span>{group.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-brand-muted-text">
                    <Clock className="w-4 h-4" />
                    <span>{group.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-brand-muted-text">
                    <MapPin className="w-4 h-4" />
                    <span>{group.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-brand-muted-text">
                    <Users className="w-4 h-4" />
                    <span>{group.members}/{group.maxMembers} members</span>
                    {group.members >= group.maxMembers && (
                      <span className="text-red-500 text-xs">(Full)</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  {group.joined ? (
                    <>
                      <button className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2">
                        View Group <ChevronRight className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleLeaveGroup(group.id)}
                        className="px-4 py-2.5 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors text-sm"
                      >
                        Leave
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => handleJoinGroup(group.id)}
                      disabled={group.members >= group.maxMembers}
                      className={`flex-1 py-2.5 rounded-xl font-medium transition-all ${
                        group.members >= group.maxMembers
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'btn-primary'
                      }`}
                    >
                      {group.members >= group.maxMembers ? 'Group Full' : 'Join Group'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-brand-brown/10 sticky top-0 bg-white">
              <div>
                <h2 className="font-semibold text-xl text-brand-dark-text">Create a Group</h2>
                <p className="text-sm text-brand-muted-text">Teach a skill for free to the community</p>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors">
                <X className="w-5 h-5 text-brand-muted-text" />
              </button>
            </div>

            <form onSubmit={handleCreateGroup} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Group Name</label>
                <input
                  type="text"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Python for Beginners"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Skill You'll Teach</label>
                <input
                  type="text"
                  value={newGroup.skill}
                  onChange={(e) => setNewGroup(prev => ({ ...prev, skill: e.target.value }))}
                  placeholder="e.g., Python, Photography, Public Speaking"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Description</label>
                <textarea
                  value={newGroup.description}
                  onChange={(e) => setNewGroup(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what participants will learn..."
                  rows={3}
                  className="input-field resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Schedule</label>
                  <input
                    type="text"
                    value={newGroup.schedule}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, schedule: e.target.value }))}
                    placeholder="e.g., Every Saturday"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Time</label>
                  <input
                    type="text"
                    value={newGroup.time}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, time: e.target.value }))}
                    placeholder="e.g., 10:00 AM - 12:00 PM"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Max Members</label>
                  <input
                    type="number"
                    value={newGroup.maxMembers}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, maxMembers: parseInt(e.target.value) || 20 }))}
                    min={2}
                    max={100}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Location</label>
                  <select
                    value={newGroup.location}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, location: e.target.value }))}
                    className="input-field"
                  >
                    <option value="Online (Zoom)">Online (Zoom)</option>
                    <option value="Online (Google Meet)">Online (Google Meet)</option>
                    <option value="Online (Discord)">Online (Discord)</option>
                    <option value="In Person">In Person</option>
                  </select>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-green-700 font-medium mb-1">
                  <Check className="w-5 h-5" />
                  This group will be FREE
                </div>
                <p className="text-sm text-green-600">All groups on Sawap are free. You're helping the community!</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!isCreateFormValid || isCreating}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  {isCreating ? (
                    <><Loader2 className="w-4 h-4 animate-spin" />Creating...</>
                  ) : (
                    <>Create Group</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showJoinSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg animate-fade-in flex items-center gap-3 z-50">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <div className="font-medium">Joined Successfully!</div>
            <div className="text-sm text-white/80">You've joined "{joinedGroupName}"</div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Groups;

