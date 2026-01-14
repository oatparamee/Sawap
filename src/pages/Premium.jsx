import React, { useState } from 'react';
import { Crown, Check, Zap, Users, Shield, BookOpen, BarChart3, Star, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';

const benefits = [
  { icon: Zap, title: 'Unlimited Skill Swaps', description: 'No monthly limits on skill swaps' },
  { icon: Users, title: 'Priority Matching', description: 'Get matched with experts first' },
  { icon: Shield, title: 'Ad-Free Experience', description: 'Enjoy Sawap without interruptions' },
  { icon: BookOpen, title: 'Exclusive Courses', description: 'Access premium-only content' },
  { icon: Crown, title: 'Verified Badge', description: 'Stand out with verification' },
  { icon: BarChart3, title: 'Analytics Dashboard', description: 'Track your learning progress' }
];

const plans = [
  { name: 'Free', price: { monthly: 0, annual: 0 }, features: ['5 skill swaps per month', 'Basic course access', 'Community support'], current: true },
  { name: 'Pro', price: { monthly: 9.99, annual: 99 }, popular: true, features: ['Unlimited skill swaps', 'All course access', 'Priority matching', 'Verified badge'] },
  { name: 'Business', price: { monthly: 29.99, annual: 299 }, features: ['Everything in Pro', 'Advanced analytics', 'Team management', 'API access'] }
];

const Premium = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-gradient px-4 py-2 rounded-full mb-6">
            <Crown className="w-5 h-5 text-brand-brown" />
            <span className="font-medium text-brand-brown">Upgrade to Premium</span>
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-brand-dark-text mb-4">Unlock Your Full Potential</h1>
          <p className="text-xl text-brand-muted-text max-w-2xl mx-auto">Get unlimited access to skill swaps, exclusive courses, and premium features</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="card bg-white animate-fade-in" style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
              <div className="w-12 h-12 bg-brand-gradient rounded-2xl flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-brand-brown" />
              </div>
              <h3 className="font-semibold text-brand-dark-text mb-2">{benefit.title}</h3>
              <p className="text-sm text-brand-muted-text">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-4 bg-white p-2 rounded-xl shadow-card">
            <button onClick={() => setIsAnnual(false)} className={`px-6 py-2.5 rounded-lg font-medium transition-all ${!isAnnual ? 'bg-brand-brown text-white' : 'text-brand-muted-text hover:text-brand-dark-text'}`}>Monthly</button>
            <button onClick={() => setIsAnnual(true)} className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${isAnnual ? 'bg-brand-brown text-white' : 'text-brand-muted-text hover:text-brand-dark-text'}`}>
              Annual<span className="bg-primary-orange text-white text-xs px-2 py-0.5 rounded-full">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.name} className={`card relative ${plan.popular ? 'bg-brand-brown text-white ring-4 ring-primary-orange ring-offset-4 scale-105' : 'bg-white'}`}>
              {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-orange text-white px-4 py-1 rounded-full text-sm font-medium">Most Popular</div>}
              {plan.current && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-muted-text text-white px-4 py-1 rounded-full text-sm font-medium">Current Plan</div>}
              <h3 className={`text-xl font-semibold mb-2 ${plan.popular ? 'text-white' : 'text-brand-dark-text'}`}>{plan.name}</h3>
              <div className="mb-6">
                <span className={`font-playfair text-4xl font-bold ${plan.popular ? 'text-white' : 'text-brand-dark-text'}`}>${isAnnual ? plan.price.annual : plan.price.monthly}</span>
                {plan.price.monthly > 0 && <span className={plan.popular ? 'text-white/70' : 'text-brand-muted-text'}>/{isAnnual ? 'year' : 'month'}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className={`w-4 h-4 ${plan.popular ? 'text-primary-yellow' : 'text-green-500'}`} />
                    <span className={plan.popular ? 'text-white/90' : 'text-brand-dark-text'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${plan.current ? 'bg-brand-muted-text/20 text-brand-muted-text cursor-not-allowed' : plan.popular ? 'bg-brand-gradient text-brand-brown hover:shadow-lg' : 'bg-brand-brown text-white hover:bg-opacity-90'}`} disabled={plan.current}>
                {plan.current ? 'Current Plan' : 'Upgrade Now'}{!plan.current && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Premium;

