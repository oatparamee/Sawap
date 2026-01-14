import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Repeat, Mail, Lock, User, Phone, Loader2, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  
  const [formData, setFormData] = useState({ 
    firstName: '', 
    lastName: '', 
    phone: '', 
    email: '', 
    password: '', 
    confirmPassword: '', 
    agreeTerms: false 
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const passwordRequirements = [
    { text: 'At least 8 characters', met: formData.password.length >= 8 },
    { text: 'Contains a number', met: /\d/.test(formData.password) },
    { text: 'Contains uppercase letter', met: /[A-Z]/.test(formData.password) }
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      await signup({ 
        firstName: formData.firstName, 
        lastName: formData.lastName, 
        phone: formData.phone, 
        email: formData.email
      });
      navigate('/onboarding');
    } catch (error) {
      setErrors({ submit: 'Failed to create account. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-brand-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-48 h-48 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-32 right-20 w-64 h-64 bg-white/10 rounded-full"></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
            <Repeat className="w-8 h-8 text-brand-brown" />
          </div>
          <h1 className="font-playfair text-5xl font-bold text-brand-brown mb-4">Join Sawap</h1>
          <p className="text-xl text-brand-brown/80 max-w-md">Start your skill-swapping journey today.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-brand-cream overflow-y-auto">
        <div className="p-6">
          <Link to="/welcome" className="inline-flex items-center gap-2 text-brand-muted-text hover:text-brand-brown transition-colors">
            <ArrowLeft className="w-5 h-5" /><span>Back</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="font-playfair text-3xl font-bold text-brand-dark-text mb-2">Create Account</h2>
              <p className="text-brand-muted-text">Join our community of skill swappers</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">First Name</label>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-brand-light-cream rounded-lg flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-brand-muted-text" />
                    </div>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" className={`input-field flex-1 ${errors.firstName ? 'input-error' : ''}`} />
                  </div>
                  {errors.firstName && <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark-text mb-2">Last Name</label>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-brand-light-cream rounded-lg flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-brand-muted-text" />
                    </div>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className={`input-field flex-1 ${errors.lastName ? 'input-error' : ''}`} />
                  </div>
                  {errors.lastName && <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Phone Number</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-brand-muted-text" />
                  </div>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 234 567 8900" className={`input-field flex-1 ${errors.phone ? 'input-error' : ''}`} />
                </div>
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Email Address</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand-muted-text" />
                  </div>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={`input-field flex-1 ${errors.email ? 'input-error' : ''}`} />
                </div>
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Password</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-brand-muted-text" />
                  </div>
                  <div className="relative flex-1">
                    <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className={`input-field pr-12 ${errors.password ? 'input-error' : ''}`} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted-text hover:text-brand-brown transition-colors">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                {formData.password && (
                  <div className="mt-2 space-y-1 ml-15">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${req.met ? 'bg-green-100' : 'bg-gray-100'}`}>
                          {req.met && <Check className="w-3 h-3 text-green-600" />}
                        </div>
                        <span className={req.met ? 'text-green-600' : 'text-brand-muted-text'}>{req.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Confirm Password</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-brand-muted-text" />
                  </div>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className={`input-field flex-1 ${errors.confirmPassword ? 'input-error' : ''}`} />
                </div>
                {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="mt-1 w-4 h-4 rounded border-brand-muted-text text-primary-orange focus:ring-primary-orange" />
                <span className="text-sm text-brand-muted-text">I agree to the <a href="#" className="text-primary-orange hover:underline">Terms</a> and <a href="#" className="text-primary-orange hover:underline">Privacy Policy</a></span>
              </label>
              {errors.agreeTerms && <p className="text-sm text-red-500">{errors.agreeTerms}</p>}

              {errors.submit && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-input text-sm">{errors.submit}</div>}

              <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2 mt-6">
                {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /><span>Creating account...</span></> : <span>Create Account</span>}
              </button>
            </form>

            <p className="mt-8 text-center text-brand-muted-text">
              Already have an account? <Link to="/login" className="text-primary-orange font-medium hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
