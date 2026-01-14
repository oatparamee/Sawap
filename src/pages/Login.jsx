import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Repeat, Mail, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({ email: '', password: '', rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const user = await login(formData.email, formData.password, formData.rememberMe);
      navigate(user.onboardingComplete ? '/dashboard' : '/onboarding');
    } catch (error) {
      setErrors({ submit: 'Invalid email or password' });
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
          <h1 className="font-playfair text-5xl font-bold text-brand-brown mb-4">Welcome Back!</h1>
          <p className="text-xl text-brand-brown/80 max-w-md">Continue your learning journey. Your skills await.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-brand-cream">
        <div className="p-6">
          <Link to="/welcome" className="inline-flex items-center gap-2 text-brand-muted-text hover:text-brand-brown transition-colors">
            <ArrowLeft className="w-5 h-5" /><span>Back</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md animate-fade-in">
            <div className="lg:hidden text-center mb-8">
              <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Repeat className="w-7 h-7 text-brand-brown" />
              </div>
              <h1 className="font-playfair text-2xl font-bold text-brand-brown">Sawap</h1>
            </div>

            <div className="text-center mb-8">
              <h2 className="font-playfair text-3xl font-bold text-brand-dark-text mb-2">Sign In</h2>
              <p className="text-brand-muted-text">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-brand-dark-text mb-2">Email Address</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand-muted-text" />
                  </div>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={`input-field flex-1 ${errors.email ? 'input-error' : ''}`} />
                </div>
                {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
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
                {errors.password && <p className="mt-1.5 text-sm text-red-500">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="rememberMe" checked={formData.rememberMe} onChange={handleChange} className="w-4 h-4 rounded border-brand-muted-text text-primary-orange focus:ring-primary-orange" />
                  <span className="text-sm text-brand-muted-text">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary-orange hover:underline">Forgot password?</a>
              </div>

              {errors.submit && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-input text-sm">{errors.submit}</div>}

              <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2">
                {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /><span>Signing in...</span></> : <span>Sign In</span>}
              </button>
            </form>

            <p className="mt-8 text-center text-brand-muted-text">
              Don't have an account? <Link to="/signup" className="text-primary-orange font-medium hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
