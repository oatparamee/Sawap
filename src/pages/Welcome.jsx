import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, BookOpen, Repeat, Sparkles } from 'lucide-react';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-brand-cream overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary-orange/10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-primary-yellow/20 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative min-h-screen flex flex-col">
        <header className="py-6 px-8">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-gradient rounded-2xl flex items-center justify-center shadow-card">
                <Repeat className="w-6 h-6 text-brand-brown" />
              </div>
              <h1 className="font-playfair text-3xl font-bold text-brand-brown">Sawap</h1>
            </div>
            <Link to="/login" className="text-brand-brown font-medium hover:text-primary-orange transition-colors">
              Sign In
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center px-8 py-12">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft">
                <Sparkles className="w-4 h-4 text-primary-orange" />
                <span className="text-sm font-medium text-brand-brown">The Future of Learning</span>
              </div>
              
              <h2 className="font-playfair text-5xl lg:text-7xl font-bold text-brand-dark-text leading-tight">
                Swap Skills,
                <span className="block gradient-text">Grow Together</span>
              </h2>
              
              <p className="text-xl text-brand-muted-text max-w-lg leading-relaxed">
                Connect with people who want to learn what you know and teach what you want to learn. No money needed—just skills and passion.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup" className="btn-primary inline-flex items-center justify-center gap-2 text-lg">
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/login" className="btn-secondary inline-flex items-center justify-center text-lg">
                  I have an account
                </Link>
              </div>

              <div className="flex gap-12 pt-8 border-t border-brand-brown/10">
                <div className="animate-fade-in stagger-1" style={{ opacity: 0 }}>
                  <div className="font-playfair text-3xl font-bold text-brand-brown">50K+</div>
                  <div className="text-sm text-brand-muted-text">Active Members</div>
                </div>
                <div className="animate-fade-in stagger-2" style={{ opacity: 0 }}>
                  <div className="font-playfair text-3xl font-bold text-brand-brown">10K+</div>
                  <div className="text-sm text-brand-muted-text">Skills Swapped</div>
                </div>
                <div className="animate-fade-in stagger-3" style={{ opacity: 0 }}>
                  <div className="font-playfair text-3xl font-bold text-brand-brown">4.9★</div>
                  <div className="text-sm text-brand-muted-text">User Rating</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="space-y-6">
                <div className="card ml-12 animate-fade-in stagger-1" style={{ opacity: 0 }}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Users className="w-7 h-7 text-brand-brown" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-brand-dark-text mb-1">Find Your Match</h3>
                      <p className="text-brand-muted-text">Connect with people who have the skills you want.</p>
                    </div>
                  </div>
                </div>

                <div className="card mr-12 animate-fade-in stagger-2" style={{ opacity: 0 }}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Repeat className="w-7 h-7 text-brand-brown" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-brand-dark-text mb-1">Swap & Learn</h3>
                      <p className="text-brand-muted-text">Exchange skills through personalized sessions.</p>
                    </div>
                  </div>
                </div>

                <div className="card ml-6 animate-fade-in stagger-3" style={{ opacity: 0 }}>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-brand-gradient rounded-2xl flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-7 h-7 text-brand-brown" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-brand-dark-text mb-1">Free Courses</h3>
                      <p className="text-brand-muted-text">Access community-created courses at your own pace.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="py-6 px-8 border-t border-brand-brown/10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-brand-muted-text">© 2025 Sawap. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-brand-muted-text hover:text-brand-brown transition-colors">Privacy</a>
              <a href="#" className="text-sm text-brand-muted-text hover:text-brand-brown transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Welcome;

