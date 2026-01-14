import React, { useState } from 'react';
import { User, Lock, Bell, Eye, Globe, Link as LinkIcon, Trash2, AlertTriangle, ChevronDown, ChevronUp, Moon, Sun } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

const Settings = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useApp();
  const [openSections, setOpenSections] = useState(['account']);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [settings, setSettings] = useState({ email: user?.email || '', phone: user?.phone || '', profileVisibility: 'public', whoCanMessage: 'everyone', emailNotifications: true, pushNotifications: true, marketingEmails: false, language: 'en' });

  const toggleSection = (section) => setOpenSections(prev => prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]);
  const handleToggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

  const Section = ({ id, icon: Icon, title, children }) => {
    const isOpen = openSections.includes(id);
    return (
      <div className="card bg-white overflow-hidden">
        <button onClick={() => toggleSection(id)} className="w-full flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-light-cream rounded-xl flex items-center justify-center"><Icon className="w-5 h-5 text-brand-muted-text" /></div>
            <span className="font-semibold text-brand-dark-text">{title}</span>
          </div>
          {isOpen ? <ChevronUp className="w-5 h-5 text-brand-muted-text" /> : <ChevronDown className="w-5 h-5 text-brand-muted-text" />}
        </button>
        {isOpen && <div className="pt-4 mt-4 border-t border-brand-brown/10 animate-fade-in">{children}</div>}
      </div>
    );
  };

  const Toggle = ({ checked, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="font-medium text-brand-dark-text">{label}</div>
        {description && <div className="text-sm text-brand-muted-text">{description}</div>}
      </div>
      <button onClick={onChange} className={`relative w-12 h-7 rounded-full transition-colors ${checked ? 'bg-primary-orange' : 'bg-brand-muted-text/30'}`}>
        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`}></div>
      </button>
    </div>
  );

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8 max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="font-playfair text-3xl font-bold text-brand-dark-text">Settings</h1>
          <p className="text-brand-muted-text mt-1">Manage your account settings and preferences</p>
        </div>

        <div className="space-y-4">
          <Section id="account" icon={User} title="Account">
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Email</label><input type="email" value={settings.email} onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))} className="input-field" /></div>
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Phone Number</label><input type="tel" value={settings.phone} onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))} className="input-field" /></div>
              <button className="btn-primary py-2 px-6">Save Changes</button>
            </div>
          </Section>

          <Section id="password" icon={Lock} title="Password">
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Current Password</label><input type="password" placeholder="••••••••" className="input-field" /></div>
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">New Password</label><input type="password" placeholder="••••••••" className="input-field" /></div>
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Confirm New Password</label><input type="password" placeholder="••••••••" className="input-field" /></div>
              <button className="btn-primary py-2 px-6">Update Password</button>
            </div>
          </Section>

          <Section id="privacy" icon={Eye} title="Privacy">
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Profile Visibility</label>
                <select value={settings.profileVisibility} onChange={(e) => setSettings(prev => ({ ...prev, profileVisibility: e.target.value }))} className="input-field">
                  <option value="public">Public - Anyone can see your profile</option>
                  <option value="members">Members Only - Only Sawap members</option>
                  <option value="private">Private - Only people you connect with</option>
                </select>
              </div>
            </div>
          </Section>

          <Section id="notifications" icon={Bell} title="Notifications">
            <div className="space-y-1">
              <Toggle checked={settings.emailNotifications} onChange={() => handleToggle('emailNotifications')} label="Email Notifications" description="Receive email updates about your activity" />
              <Toggle checked={settings.pushNotifications} onChange={() => handleToggle('pushNotifications')} label="Push Notifications" description="Receive push notifications on your device" />
              <Toggle checked={settings.marketingEmails} onChange={() => handleToggle('marketingEmails')} label="Marketing Emails" description="Receive tips, updates, and offers" />
            </div>
          </Section>

          <Section id="appearance" icon={Moon} title="Appearance">
            <div className="flex items-center justify-between py-3">
              <div><div className="font-medium text-brand-dark-text">Dark Mode</div><div className="text-sm text-brand-muted-text">Switch between light and dark themes</div></div>
              <button onClick={toggleTheme} className={`relative w-12 h-7 rounded-full transition-colors ${theme === 'dark' ? 'bg-primary-orange' : 'bg-brand-muted-text/30'}`}>
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform flex items-center justify-center ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`}>
                  {theme === 'dark' ? <Moon className="w-3 h-3 text-brand-brown" /> : <Sun className="w-3 h-3 text-primary-orange" />}
                </div>
              </button>
            </div>
          </Section>

          <Section id="language" icon={Globe} title="Language">
            <select value={settings.language} onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))} className="input-field">
              <option value="en">English</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option>
            </select>
          </Section>

          <div className="card bg-red-50 border border-red-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-red-600" /></div>
              <span className="font-semibold text-red-700">Danger Zone</span>
            </div>
            <p className="text-sm text-red-600 mb-4">Once you delete your account, there is no going back.</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">Deactivate Account</button>
              <button onClick={() => setShowDeleteModal(true)} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">Delete Account</button>
            </div>
          </div>
        </div>

        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-card w-full max-w-md p-6 animate-fade-in">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 className="w-6 h-6 text-red-600" /></div>
              <h2 className="text-xl font-semibold text-brand-dark-text text-center mb-2">Delete Your Account?</h2>
              <p className="text-brand-muted-text text-center mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} className="flex-1 btn-secondary">Cancel</button>
                <button onClick={() => { logout(); window.location.href = '/welcome'; }} className="flex-1 bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors">Delete Account</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Settings;

