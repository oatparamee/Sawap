import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRightLeft, Users, Clock, Star, ChevronRight, Sparkles, Trophy, TrendingUp } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import CourseCard from '../components/CourseCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { courses, communityMembers, searchQuery, searchCourses } = useApp();

  const filteredCourses = searchQuery ? searchCourses(searchQuery) : courses;
  const topCollaborator = communityMembers[1];

  return (
    <Layout>
      <div className="px-4 md:px-8 py-6 md:py-8">
        <section className="mb-10">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-brand-gradient rounded-card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full mb-4">
                  <Sparkles className="w-4 h-4 text-brand-brown" />
                  <span className="text-sm font-medium text-brand-brown">Welcome back!</span>
                </div>
                <h1 className="font-playfair text-3xl md:text-4xl font-bold text-brand-brown mb-3">Hello, {user?.firstName}! 👋</h1>
                <p className="text-lg text-brand-brown/80 max-w-lg mb-6">Swap, learn, grow. Your next skill adventure awaits.</p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/community" className="btn-primary bg-brand-brown hover:bg-brand-brown/90">Find Skill Matches</Link>
                  <Link to="/portfolio" className="btn-secondary border-brand-brown text-brand-brown hover:bg-brand-brown/10">View My Portfolio</Link>
                </div>
              </div>
            </div>

            <div className="card bg-white">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-primary-orange" />
                <span className="font-medium text-brand-dark-text">Most Collaborated</span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-brand-gradient rounded-2xl flex items-center justify-center">
                  <span className="font-bold text-xl text-brand-brown">BF</span>
                </div>
                <div>
                  <h3 className="font-semibold text-brand-dark-text">{topCollaborator?.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-brand-muted-text">
                    <Star className="w-4 h-4 text-primary-yellow fill-primary-yellow" />
                    <span>{topCollaborator?.rating} rating</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {topCollaborator?.skills.slice(0, 3).map((skill, i) => <span key={i} className="badge badge-popular">{skill}</span>)}
              </div>
              <div className="text-sm text-brand-muted-text">
                <span className="font-medium text-brand-dark-text">{topCollaborator?.swaps}</span> successful swaps
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Heart, label: 'Likes', value: '1,234', color: 'text-red-500', bg: 'bg-red-50' },
              { icon: ArrowRightLeft, label: 'Swaps', value: '86', color: 'text-primary-orange', bg: 'bg-primary-orange/10' },
              { icon: Users, label: 'Community', value: '50K+', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: TrendingUp, label: 'Growing', value: '+12%', color: 'text-green-500', bg: 'bg-green-50' }
            ].map((stat, index) => (
              <div key={index} className="card bg-white p-5">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="font-playfair text-2xl font-bold text-brand-dark-text">{stat.value}</div>
                <div className="text-sm text-brand-muted-text">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-brand-dark-text">Free Learning</h2>
              <p className="text-brand-muted-text mt-1">Explore courses created by our community</p>
            </div>
            <Link to="/courses" className="flex items-center gap-1 text-primary-orange font-medium hover:underline">
              See more<ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="card bg-white text-center py-12">
              <Clock className="w-10 h-10 text-brand-muted-text mx-auto mb-3" />
              <h3 className="font-semibold text-brand-dark-text mb-2">No courses found</h3>
              <p className="text-brand-muted-text">Try different search terms</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course, index) => <CourseCard key={course.id} course={course} index={index} />)}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Dashboard;

