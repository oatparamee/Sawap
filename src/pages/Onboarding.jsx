import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Calendar, User, Camera, Award, Link as LinkIcon, Upload, X, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STEPS = [
  { id: 1, title: 'Date of Birth', icon: Calendar },
  { id: 2, title: 'Personal Details', icon: User },
  { id: 3, title: 'Profile Photos', icon: Camera }
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { user, completeOnboarding } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('sawap_onboarding');
    return saved ? JSON.parse(saved) : { dateOfBirth: { day: '', month: '', year: '' }, workLink: '', bio: '', achievements: '', photos: [] };
  });

  useEffect(() => {
    localStorage.setItem('sawap_onboarding', JSON.stringify(formData));
  }, [formData]);

  const handleDateChange = (field, value) => {
    setFormData(prev => ({ ...prev, dateOfBirth: { ...prev.dateOfBirth, [field]: value } }));
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    files.slice(0, 5 - formData.photos.length).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photos: [...prev.photos, { id: Date.now(), url: reader.result }] }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (photoId) => {
    setFormData(prev => ({ ...prev, photos: prev.photos.filter(p => p.id !== photoId) }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        const { day, month, year } = formData.dateOfBirth;
        return day && month && year;
      case 2:
        return formData.bio.trim().length >= 10;
      case 3:
        return true; // Photos are optional
      default:
        return false;
    }
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      const dob = formData.dateOfBirth;
      await completeOnboarding({
        dateOfBirth: `${dob.year}-${String(dob.month).padStart(2, '0')}-${String(dob.day).padStart(2, '0')}`,
        workLink: formData.workLink,
        bio: formData.bio,
        achievements: formData.achievements,
        photos: formData.photos
      });
      navigate('/dashboard');
    } catch (error) {
      console.error('Onboarding error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - 13 - i);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-brand-cream flex">
      <aside className="hidden lg:flex w-80 bg-white border-r border-brand-brown/10 flex-col p-8">
        <div className="mb-12">
          <h1 className="font-playfair text-2xl font-bold text-brand-brown">Complete Your Profile</h1>
          <p className="text-sm text-brand-muted-text mt-2">Let's get to know you better</p>
        </div>

        <div className="space-y-4">
          {STEPS.map((step, index) => {
            const StepIcon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            return (
              <div key={step.id} className={`flex items-center gap-4 p-4 rounded-xl ${isCurrent ? 'bg-brand-gradient' : isCompleted ? 'bg-green-50' : 'bg-brand-light-cream'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCurrent ? 'bg-white/30' : isCompleted ? 'bg-green-100' : 'bg-white'}`}>
                  {isCompleted ? <Check className="w-5 h-5 text-green-600" /> : <StepIcon className={`w-5 h-5 ${isCurrent ? 'text-brand-brown' : 'text-brand-muted-text'}`} />}
                </div>
                <div>
                  <div className="text-xs text-brand-muted-text">Step {step.id}</div>
                  <div className={`font-medium ${isCurrent ? 'text-brand-brown' : isCompleted ? 'text-green-700' : 'text-brand-dark-text'}`}>{step.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <div className="lg:hidden bg-white border-b border-brand-brown/10 px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-playfair text-lg font-bold text-brand-brown">Profile Setup</h2>
            <span className="text-sm text-brand-muted-text">Step {currentStep} of {STEPS.length}</span>
          </div>
          <div className="flex gap-2">
            {STEPS.map((step) => (
              <div key={step.id} className={`flex-1 h-2 rounded-full ${currentStep >= step.id ? 'bg-brand-gradient' : 'bg-brand-brown/10'}`}></div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-xl animate-fade-in">
            {currentStep === 1 && (
              <div className="text-center">
                <div className="w-20 h-20 bg-brand-gradient rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-10 h-10 text-brand-brown" />
                </div>
                <h2 className="font-playfair text-3xl font-bold text-brand-dark-text mb-3">When's your birthday?</h2>
                <p className="text-brand-muted-text mb-8">This helps us personalize your experience.</p>
                <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                  <div>
                    <label className="block text-sm font-medium text-brand-dark-text mb-2 text-left">Day</label>
                    <select value={formData.dateOfBirth.day} onChange={(e) => handleDateChange('day', e.target.value)} className="input-field text-center">
                      <option value="">Day</option>
                      {days.map(day => <option key={day} value={day}>{day}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark-text mb-2 text-left">Month</label>
                    <select value={formData.dateOfBirth.month} onChange={(e) => handleDateChange('month', e.target.value)} className="input-field text-center">
                      <option value="">Month</option>
                      {months.map((month, i) => <option key={month} value={i + 1}>{month}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark-text mb-2 text-left">Year</label>
                    <select value={formData.dateOfBirth.year} onChange={(e) => handleDateChange('year', e.target.value)} className="input-field text-center">
                      <option value="">Year</option>
                      {years.map(year => <option key={year} value={year}>{year}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-brand-gradient rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <User className="w-10 h-10 text-brand-brown" />
                  </div>
                  <h2 className="font-playfair text-3xl font-bold text-brand-dark-text mb-3">Tell us about yourself</h2>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-brand-dark-text mb-2"><LinkIcon className="w-4 h-4 inline mr-2" />Work/Portfolio Link</label>
                    <input type="url" value={formData.workLink} onChange={(e) => setFormData(prev => ({ ...prev, workLink: e.target.value }))} placeholder="https://linkedin.com/in/yourprofile" className="input-field" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-medium text-brand-dark-text">Bio/Description</label>
                      <span className="text-xs text-brand-muted-text">{formData.bio.trim().split(/\s+/).filter(w => w).length}/100 words</span>
                    </div>
                    <textarea value={formData.bio} onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))} placeholder="Tell us about yourself..." rows={4} className="input-field resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark-text mb-2"><Award className="w-4 h-4 inline mr-2" />Achievements</label>
                    <textarea value={formData.achievements} onChange={(e) => setFormData(prev => ({ ...prev, achievements: e.target.value }))} placeholder="Share your accomplishments..." rows={3} className="input-field resize-none" />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div>
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-brand-gradient rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Camera className="w-10 h-10 text-brand-brown" />
                  </div>
                  <h2 className="font-playfair text-3xl font-bold text-brand-dark-text mb-3">Add your photos</h2>
                  <p className="text-brand-muted-text">Upload up to 5 photos. First one is your main picture.</p>
                  <p className="text-sm text-brand-muted-text mt-2">(Optional - you can skip this step)</p>
                </div>
                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                  <div className="col-span-2 row-span-2">
                    {formData.photos[0] ? (
                      <div className="relative aspect-square rounded-2xl overflow-hidden group">
                        <img src={formData.photos[0].url} alt="Main profile" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button onClick={() => removePhoto(formData.photos[0].id)} className="p-2 bg-white/20 rounded-full"><X className="w-6 h-6 text-white" /></button>
                        </div>
                        <div className="absolute bottom-2 left-2 bg-brand-gradient px-2 py-1 rounded-full text-xs font-medium text-brand-brown">Main Photo</div>
                      </div>
                    ) : (
                      <label className="aspect-square rounded-2xl border-2 border-dashed border-brand-brown/20 bg-brand-light-cream hover:bg-brand-cream cursor-pointer flex flex-col items-center justify-center">
                        <Upload className="w-10 h-10 text-brand-muted-text mb-2" />
                        <span className="text-sm text-brand-muted-text">Main Photo</span>
                        <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                  {[1, 2, 3, 4].map((index) => (
                    <div key={index}>
                      {formData.photos[index] ? (
                        <div className="relative aspect-square rounded-xl overflow-hidden group">
                          <img src={formData.photos[index].url} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button onClick={() => removePhoto(formData.photos[index].id)} className="p-1.5 bg-white/20 rounded-full"><X className="w-4 h-4 text-white" /></button>
                          </div>
                        </div>
                      ) : (
                        <label className="aspect-square rounded-xl border-2 border-dashed border-brand-brown/20 bg-brand-light-cream hover:bg-brand-cream cursor-pointer flex items-center justify-center">
                          <Upload className="w-5 h-5 text-brand-muted-text" />
                          <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" disabled={formData.photos.length >= 5} />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-brand-muted-text mt-6">{formData.photos.length}/5 photos uploaded</p>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-brand-brown/10 bg-white px-8 py-6">
          <div className="max-w-xl mx-auto flex justify-between">
            <button onClick={() => setCurrentStep(prev => prev - 1)} disabled={currentStep === 1} className={`flex items-center gap-2 px-6 py-3 rounded-input font-medium transition-all ${currentStep === 1 ? 'text-brand-muted-text cursor-not-allowed' : 'text-brand-brown hover:bg-brand-light-cream'}`}>
              <ChevronLeft className="w-5 h-5" />Back
            </button>
            {currentStep === STEPS.length ? (
              <button onClick={handleComplete} disabled={!canProceed() || isLoading} className="btn-primary flex items-center gap-2">
                {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" />Completing...</> : <>Complete Setup<Check className="w-5 h-5" /></>}
              </button>
            ) : (
              <button onClick={() => setCurrentStep(prev => prev + 1)} disabled={!canProceed()} className={`flex items-center gap-2 px-6 py-3 rounded-input font-medium transition-all ${canProceed() ? 'bg-brand-brown text-white hover:bg-opacity-90' : 'bg-brand-brown/30 text-white cursor-not-allowed'}`}>
                Next<ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Onboarding;

