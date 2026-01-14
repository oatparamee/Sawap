import React, { useState } from 'react';
import { Edit2, Calendar, Link as LinkIcon, Award, BookOpen, Users, Clock, Check, X, Loader2, Briefcase, Linkedin, Twitter, Instagram } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState({ 
    bio: user?.bio || '', 
    workLink: user?.workLink || '', 
    achievements: user?.achievements || '', 
    portfolio: user?.portfolio || '',
    socialMedia: user?.socialMedia || '',
    skillsTeaching: user?.skills?.teaching || [], 
    skillsLearning: user?.skills?.learning || [] 
  });
  const [newSkillTeaching, setNewSkillTeaching] = useState('');
  const [newSkillLearning, setNewSkillLearning] = useState('');

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateUser({ 
      bio: editData.bio, 
      workLink: editData.workLink, 
      achievements: editData.achievements, 
      portfolio: editData.portfolio,
      socialMedia: editData.socialMedia,
      skills: { teaching: editData.skillsTeaching, learning: editData.skillsLearning } 
    });
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ 
      bio: user?.bio || '', 
      workLink: user?.workLink || '', 
      achievements: user?.achievements || '', 
      portfolio: user?.portfolio || '',
      socialMedia: user?.socialMedia || '',
      skillsTeaching: user?.skills?.teaching || [], 
      skillsLearning: user?.skills?.learning || [] 
    });
    setIsEditing(false);
  };

  const addSkill = (type) => {
    const skill = type === 'teaching' ? newSkillTeaching : newSkillLearning;
    if (!skill.trim()) return;
    const key = type === 'teaching' ? 'skillsTeaching' : 'skillsLearning';
    setEditData(prev => ({ ...prev, [key]: [...prev[key], skill.trim()] }));
    type === 'teaching' ? setNewSkillTeaching('') : setNewSkillLearning('');
  };

  const removeSkill = (type, index) => {
    const key = type === 'teaching' ? 'skillsTeaching' : 'skillsLearning';
    setEditData(prev => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));
  };

  const userInitials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`;
  const joinDate = user?.joinDate ? new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Unknown';

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8 max-w-4xl mx-auto">
        <div className="card bg-white mb-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="w-28 h-28 bg-brand-gradient rounded-3xl flex items-center justify-center">
              <span className="font-bold text-3xl text-brand-brown">{userInitials}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="font-playfair text-2xl font-bold text-brand-dark-text">{user?.firstName} {user?.lastName}</h1>
                  <p className="text-brand-muted-text">{user?.email}</p>
                </div>
                {!isEditing ? (
                  <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-light-cream rounded-xl hover:bg-brand-cream transition-colors">
                    <Edit2 className="w-4 h-4" /><span className="font-medium text-sm">Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={handleCancel} className="flex items-center gap-2 px-4 py-2 border border-brand-brown/20 rounded-xl hover:bg-brand-light-cream transition-colors">
                      <X className="w-4 h-4" /><span className="font-medium text-sm">Cancel</span>
                    </button>
                    <button onClick={handleSave} disabled={isSaving} className="btn-primary py-2 px-4 flex items-center gap-2">
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}<span className="text-sm">Save</span>
                    </button>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-brand-brown/10">
                <div className="flex items-center gap-2 text-sm"><Calendar className="w-4 h-4 text-brand-muted-text" /><span className="text-brand-muted-text">Joined {joinDate}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: BookOpen, label: 'Courses Completed', value: user?.stats?.coursesCompleted || 0 },
            { icon: Users, label: 'People Helped', value: user?.stats?.peopleHelped || 0 },
            { icon: Clock, label: 'Hours Learned', value: user?.stats?.hoursLearned || 0 }
          ].map((stat, index) => (
            <div key={index} className="card bg-white text-center py-6">
              <stat.icon className="w-6 h-6 text-primary-orange mx-auto mb-2" />
              <div className="font-playfair text-2xl font-bold text-brand-dark-text">{stat.value}</div>
              <div className="text-xs text-brand-muted-text">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="card bg-white mb-6">
          <h2 className="font-semibold text-brand-dark-text mb-4">About Me</h2>
          {isEditing ? (
            <textarea value={editData.bio} onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))} placeholder="Tell us about yourself..." rows={4} className="input-field resize-none" />
          ) : (
            <p className="text-brand-muted-text">{user?.bio || 'No bio added yet. Click "Edit Profile" to add one!'}</p>
          )}
        </div>

        <div className="card bg-white mb-6">
          <div className="flex items-center gap-2 mb-4">
            <LinkIcon className="w-5 h-5 text-primary-orange" />
            <h2 className="font-semibold text-brand-dark-text">Links & Social Media</h2>
          </div>
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">
                  <Briefcase className="w-4 h-4 inline mr-2" />Portfolio Link
                </label>
                <input 
                  type="url" 
                  value={editData.portfolio} 
                  onChange={(e) => setEditData(prev => ({ ...prev, portfolio: e.target.value }))} 
                  placeholder="https://yourportfolio.com" 
                  className="input-field" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">
                  <LinkIcon className="w-4 h-4 inline mr-2" />Social Media Link
                </label>
                <input 
                  type="url" 
                  value={editData.socialMedia} 
                  onChange={(e) => setEditData(prev => ({ ...prev, socialMedia: e.target.value }))} 
                  placeholder="https://linkedin.com/in/yourprofile" 
                  className="input-field" 
                />
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-brand-muted-text">Supported:</span>
                  <Linkedin className="w-4 h-4 text-brand-muted-text" />
                  <Twitter className="w-4 h-4 text-brand-muted-text" />
                  <Instagram className="w-4 h-4 text-brand-muted-text" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {user?.portfolio ? (
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-brand-muted-text" />
                  <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline truncate">
                    {user.portfolio}
                  </a>
                </div>
              ) : null}
              {user?.socialMedia ? (
                <div className="flex items-center gap-3">
                  <LinkIcon className="w-5 h-5 text-brand-muted-text" />
                  <a href={user.socialMedia} target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline truncate">
                    {user.socialMedia}
                  </a>
                </div>
              ) : null}
              {!user?.portfolio && !user?.socialMedia && (
                <p className="text-brand-muted-text">No links added yet. Click "Edit Profile" to add your portfolio and social media.</p>
              )}
            </div>
          )}
        </div>

        <div className="card bg-white mb-6">
          <div className="flex items-center gap-2 mb-4"><Award className="w-5 h-5 text-primary-orange" /><h2 className="font-semibold text-brand-dark-text">Achievements</h2></div>
          {isEditing ? (
            <textarea value={editData.achievements} onChange={(e) => setEditData(prev => ({ ...prev, achievements: e.target.value }))} placeholder="Share your accomplishments..." rows={3} className="input-field resize-none" />
          ) : (
            <p className="text-brand-muted-text">{user?.achievements || 'No achievements added yet.'}</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card bg-white">
            <h2 className="font-semibold text-brand-dark-text mb-4">Skills I Can Teach</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {(isEditing ? editData.skillsTeaching : user?.skills?.teaching || []).map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm flex items-center gap-2">
                  {skill}
                  {isEditing && <button onClick={() => removeSkill('teaching', i)} className="hover:text-green-900"><X className="w-3 h-3" /></button>}
                </span>
              ))}
              {(!isEditing && (!user?.skills?.teaching || user.skills.teaching.length === 0)) && <span className="text-brand-muted-text text-sm">No skills added yet</span>}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input type="text" value={newSkillTeaching} onChange={(e) => setNewSkillTeaching(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSkill('teaching')} placeholder="Add a skill..." className="input-field flex-1" />
                <button onClick={() => addSkill('teaching')} className="btn-primary py-2 px-4">Add</button>
              </div>
            )}
          </div>

          <div className="card bg-white">
            <h2 className="font-semibold text-brand-dark-text mb-4">Skills I Want to Learn</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {(isEditing ? editData.skillsLearning : user?.skills?.learning || []).map((skill, i) => (
                <span key={i} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-2">
                  {skill}
                  {isEditing && <button onClick={() => removeSkill('learning', i)} className="hover:text-blue-900"><X className="w-3 h-3" /></button>}
                </span>
              ))}
              {(!isEditing && (!user?.skills?.learning || user.skills.learning.length === 0)) && <span className="text-brand-muted-text text-sm">No skills added yet</span>}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input type="text" value={newSkillLearning} onChange={(e) => setNewSkillLearning(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSkill('learning')} placeholder="Add a skill..." className="input-field flex-1" />
                <button onClick={() => addSkill('learning')} className="btn-primary py-2 px-4">Add</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;

