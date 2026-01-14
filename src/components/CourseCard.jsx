import React from 'react';
import { Users, Clock, Palette, Code, BarChart3, Camera, Mic, Database } from 'lucide-react';

const thumbnailIcons = { ux: Palette, python: Code, marketing: BarChart3, photo: Camera, speaking: Mic, data: Database };
const thumbnailColors = { ux: 'from-purple-400 to-pink-400', python: 'from-blue-400 to-cyan-400', marketing: 'from-green-400 to-emerald-400', photo: 'from-orange-400 to-yellow-400', speaking: 'from-rose-400 to-red-400', data: 'from-indigo-400 to-purple-400' };
const badgeColors = { Popular: 'badge-popular', New: 'badge-new', Trending: 'badge-trending', Free: 'badge-free' };

const CourseCard = ({ course, index = 0 }) => {
  const ThumbnailIcon = thumbnailIcons[course.thumbnail] || Code;
  const gradientClass = thumbnailColors[course.thumbnail] || 'from-gray-400 to-gray-500';
  const badgeClass = badgeColors[course.badge] || 'badge-popular';

  const formatStudents = (count) => count >= 1000 ? `${(count / 1000).toFixed(1).replace('.0', '')}K` : count;

  return (
    <div className="card bg-white group animate-fade-in cursor-pointer" style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
      <div className={`relative h-40 -mx-6 -mt-6 mb-4 rounded-t-card overflow-hidden bg-gradient-to-br ${gradientClass}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <ThumbnailIcon className="w-16 h-16 text-white/30" />
        </div>
        <span className={`absolute top-4 left-4 badge ${badgeClass}`}>{course.badge}</span>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-brand-dark-text shadow-lg">View Course</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg text-brand-dark-text mb-2 group-hover:text-primary-orange transition-colors line-clamp-2">{course.title}</h3>
        <div className="flex items-center gap-4 text-sm text-brand-muted-text mb-3">
          <div className="flex items-center gap-1"><Users className="w-4 h-4" /><span>{formatStudents(course.students)} students</span></div>
          <div className="flex items-center gap-1"><Clock className="w-4 h-4" /><span>{course.duration}</span></div>
        </div>
        <p className="text-sm text-brand-muted-text mb-4 line-clamp-2">{course.description}</p>
        <div className="flex items-center gap-2 pt-4 border-t border-brand-brown/10">
          <div className="w-8 h-8 bg-brand-gradient rounded-full flex items-center justify-center">
            <span className="text-xs font-medium text-brand-brown">{course.instructor.split(' ').map(n => n[0]).join('')}</span>
          </div>
          <span className="text-sm font-medium text-brand-dark-text">{course.instructor}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

