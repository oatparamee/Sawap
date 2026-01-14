import React, { useState } from 'react';
import { Plus, ExternalLink, Edit2, Trash2, X, Image, Link as LinkIcon, Loader2 } from 'lucide-react';
import Layout from '../components/Layout';

const mockProjects = [
  { id: 1, title: 'E-commerce App Redesign', description: 'Complete UX/UI redesign improving conversion rates by 40%.', category: 'UX Design', link: 'https://example.com' },
  { id: 2, title: 'Python Data Pipeline', description: 'Automated data processing pipeline for customer analysis.', category: 'Python', link: 'https://github.com/example' }
];

const Portfolio = () => {
  const [projects, setProjects] = useState(mockProjects);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', category: '', link: '' });

  const categories = ['UX Design', 'Python', 'Web Development', 'Data Science', 'Photography', 'Marketing', 'Other'];

  const openAddModal = () => { setEditingProject(null); setFormData({ title: '', description: '', category: '', link: '' }); setShowModal(true); };
  const openEditModal = (project) => { setEditingProject(project); setFormData({ title: project.title, description: project.description, category: project.category, link: project.link }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    if (editingProject) {
      setProjects(prev => prev.map(p => p.id === editingProject.id ? { ...p, ...formData } : p));
    } else {
      setProjects(prev => [...prev, { id: Date.now(), ...formData }]);
    }
    setIsLoading(false);
    setShowModal(false);
  };

  const handleDelete = (id) => { if (confirm('Delete this project?')) setProjects(prev => prev.filter(p => p.id !== id)); };

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-brand-dark-text">Portfolio</h1>
            <p className="text-brand-muted-text mt-1">Showcase your work and skills</p>
          </div>
          <button onClick={openAddModal} className="btn-primary flex items-center gap-2"><Plus className="w-5 h-5" />Add Project</button>
        </div>

        {projects.length === 0 ? (
          <div className="card bg-white text-center py-16">
            <Image className="w-10 h-10 text-brand-muted-text mx-auto mb-3" />
            <h3 className="font-semibold text-xl text-brand-dark-text mb-2">No projects yet</h3>
            <p className="text-brand-muted-text mb-6">Add your first project to showcase your skills</p>
            <button onClick={openAddModal} className="btn-primary">Add Your First Project</button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={project.id} className="card bg-white group animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
                <div className="relative h-40 -mx-6 -mt-6 mb-4 rounded-t-card overflow-hidden bg-gradient-to-br from-brand-cream to-primary-yellow/30 flex items-center justify-center">
                  <Image className="w-12 h-12 text-brand-muted-text/50" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button onClick={() => openEditModal(project)} className="p-2 bg-white rounded-lg hover:bg-brand-light-cream transition-colors"><Edit2 className="w-4 h-4 text-brand-dark-text" /></button>
                    <button onClick={() => handleDelete(project.id)} className="p-2 bg-white rounded-lg hover:bg-red-50 transition-colors"><Trash2 className="w-4 h-4 text-red-500" /></button>
                  </div>
                </div>
                <span className="badge badge-popular mb-2">{project.category}</span>
                <h3 className="font-semibold text-lg text-brand-dark-text mb-2">{project.title}</h3>
                <p className="text-sm text-brand-muted-text mb-4 line-clamp-2">{project.description}</p>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary-orange hover:underline">
                    <ExternalLink className="w-4 h-4" />View Project
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-card w-full max-w-lg animate-fade-in">
              <div className="flex items-center justify-between p-6 border-b border-brand-brown/10">
                <h2 className="font-semibold text-xl text-brand-dark-text">{editingProject ? 'Edit Project' : 'Add Project'}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors"><X className="w-5 h-5 text-brand-muted-text" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Project Title</label>
                  <input type="text" value={formData.title} onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))} placeholder="Enter project title" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Category</label>
                  <select value={formData.category} onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))} required className="input-field">
                    <option value="">Select a category</option>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))} placeholder="Describe your project..." rows={3} required className="input-field resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2"><LinkIcon className="w-4 h-4 inline mr-1" />Project Link (optional)</label>
                  <input type="url" value={formData.link} onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))} placeholder="https://..." className="input-field" />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button>
                  <button type="submit" disabled={isLoading} className="flex-1 btn-primary flex items-center justify-center gap-2">
                    {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : editingProject ? 'Save Changes' : 'Add Project'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Portfolio;

