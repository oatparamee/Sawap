import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Mail, Phone, ChevronDown, ChevronUp, Search, Book, Users, CreditCard, Shield } from 'lucide-react';
import Layout from '../components/Layout';

const faqs = [
  { category: 'Getting Started', icon: Book, questions: [
    { q: 'What is Sawap?', a: 'Sawap is a skill-swapping platform where you can learn new skills from others while teaching what you know. No money needed—just skills and passion!' },
    { q: 'How do skill swaps work?', a: 'Find someone who wants to learn a skill you have and has a skill you want to learn. Request a swap, and once accepted, schedule sessions to teach each other.' },
    { q: 'Is Sawap free?', a: 'Yes! Basic features are free. We also offer Premium membership with additional features.' }
  ]},
  { category: 'Community', icon: Users, questions: [
    { q: 'How do I find people to swap skills with?', a: 'Use our Community page to browse members. Filter by skills they offer or want to learn.' }
  ]},
  { category: 'Account & Privacy', icon: Shield, questions: [
    { q: 'How can I change my password?', a: 'Go to Settings > Password to update your password.' }
  ]}
];

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [feedbackType, setFeedbackType] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) || q.a.toLowerCase().includes(searchQuery.toLowerCase()))
  })).filter(category => category.questions.length > 0);

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setFeedbackType(''); setFeedbackMessage(''); }, 3000);
  };

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-brand-gradient rounded-2xl flex items-center justify-center mx-auto mb-4"><HelpCircle className="w-8 h-8 text-brand-brown" /></div>
          <h1 className="font-playfair text-3xl font-bold text-brand-dark-text mb-3">How can we help?</h1>
          <p className="text-brand-muted-text">Find answers to common questions or reach out to our team</p>
        </div>

        <div className="relative max-w-xl mx-auto mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted-text" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for help..." className="input-field pl-12 py-4 text-lg" />
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {[
            { icon: MessageSquare, title: 'Live Chat', desc: 'Chat with our team', action: 'Start Chat' },
            { icon: Mail, title: 'Email Us', desc: 'support@sawap.com', action: 'Send Email' },
            { icon: Phone, title: 'Call Us', desc: '+1 (800) 123-4567', action: 'Call Now' }
          ].map((contact, index) => (
            <div key={index} className="card bg-white text-center">
              <div className="w-12 h-12 bg-brand-light-cream rounded-xl flex items-center justify-center mx-auto mb-3"><contact.icon className="w-6 h-6 text-primary-orange" /></div>
              <h3 className="font-semibold text-brand-dark-text mb-1">{contact.title}</h3>
              <p className="text-sm text-brand-muted-text mb-3">{contact.desc}</p>
              <button className="text-sm text-primary-orange font-medium hover:underline">{contact.action}</button>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="font-playfair text-2xl font-bold text-brand-dark-text mb-6">Frequently Asked Questions</h2>
          {filteredFaqs.length === 0 ? (
            <div className="card bg-white text-center py-12">
              <Search className="w-12 h-12 text-brand-muted-text mx-auto mb-3" />
              <p className="text-brand-muted-text">No results found for "{searchQuery}"</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((category) => (
                <div key={category.category} className="card bg-white overflow-hidden">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-brand-brown/10">
                    <div className="w-10 h-10 bg-brand-light-cream rounded-xl flex items-center justify-center"><category.icon className="w-5 h-5 text-primary-orange" /></div>
                    <h3 className="font-semibold text-brand-dark-text">{category.category}</h3>
                  </div>
                  <div className="space-y-2">
                    {category.questions.map((faq, index) => {
                      const faqId = `${category.category}-${index}`;
                      const isOpen = openFaq === faqId;
                      return (
                        <div key={index} className="border-b border-brand-brown/5 last:border-0">
                          <button onClick={() => setOpenFaq(isOpen ? null : faqId)} className="w-full flex items-center justify-between py-3 text-left">
                            <span className="font-medium text-brand-dark-text pr-4">{faq.q}</span>
                            {isOpen ? <ChevronUp className="w-5 h-5 text-brand-muted-text flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-brand-muted-text flex-shrink-0" />}
                          </button>
                          {isOpen && <p className="text-brand-muted-text text-sm pb-4 animate-fade-in">{faq.a}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card bg-white">
          <h2 className="font-playfair text-xl font-bold text-brand-dark-text mb-4">Send Us Feedback</h2>
          {submitted ? (
            <div className="text-center py-8 animate-fade-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><MessageSquare className="w-8 h-8 text-green-600" /></div>
              <h3 className="font-semibold text-green-700 mb-2">Thank you for your feedback!</h3>
            </div>
          ) : (
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">What's this about?</label>
                <select value={feedbackType} onChange={(e) => setFeedbackType(e.target.value)} required className="input-field">
                  <option value="">Select a topic</option><option value="bug">Report a Bug</option><option value="feature">Feature Request</option><option value="general">General Feedback</option>
                </select>
              </div>
              <div><label className="block text-sm font-medium text-brand-dark-text mb-2">Your Message</label>
                <textarea value={feedbackMessage} onChange={(e) => setFeedbackMessage(e.target.value)} placeholder="Tell us more..." rows={4} required className="input-field resize-none" />
              </div>
              <button type="submit" className="btn-primary">Send Feedback</button>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Help;

