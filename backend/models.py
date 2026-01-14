from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    phone = db.Column(db.String(20))
    bio = db.Column(db.Text)
    portfolio = db.Column(db.String(255))
    social_media = db.Column(db.String(255))
    work_link = db.Column(db.String(255))
    achievements = db.Column(db.Text)
    date_of_birth = db.Column(db.Date)
    onboarding_complete = db.Column(db.Boolean, default=False)
    is_premium = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    skills_teaching = db.relationship('Skill', backref='teacher', lazy=True, foreign_keys='Skill.teacher_id')
    skills_learning = db.relationship('Skill', backref='learner', lazy=True, foreign_keys='Skill.learner_id')
    photos = db.relationship('Photo', backref='user', lazy=True)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'firstName': self.first_name,
            'lastName': self.last_name,
            'phone': self.phone,
            'bio': self.bio,
            'portfolio': self.portfolio,
            'socialMedia': self.social_media,
            'workLink': self.work_link,
            'achievements': self.achievements,
            'dateOfBirth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'onboardingComplete': self.onboarding_complete,
            'isPremium': self.is_premium,
            'joinDate': self.created_at.isoformat(),
            'photos': [photo.to_dict() for photo in self.photos],
            'skills': {
                'teaching': [s.name for s in self.skills_teaching],
                'learning': [s.name for s in self.skills_learning]
            }
        }

class Skill(db.Model):
    __tablename__ = 'skills'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    teacher_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    learner_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)

class Photo(db.Model):
    __tablename__ = 'photos'
    
    id = db.Column(db.Integer, primary_key=True)
    url = db.Column(db.String(500), nullable=False)
    is_primary = db.Column(db.Boolean, default=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'url': self.url,
            'isPrimary': self.is_primary
        }

class Group(db.Model):
    __tablename__ = 'groups'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    skill = db.Column(db.String(100), nullable=False)
    schedule = db.Column(db.String(100))
    time = db.Column(db.String(100))
    location = db.Column(db.String(100))
    max_members = db.Column(db.Integer, default=20)
    host_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    host = db.relationship('User', backref='hosted_groups')
    members = db.relationship('GroupMember', backref='group', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'skill': self.skill,
            'schedule': self.schedule,
            'time': self.time,
            'location': self.location,
            'maxMembers': self.max_members,
            'host': {
                'name': f"{self.host.first_name} {self.host.last_name}",
                'avatar': f"{self.host.first_name[0]}{self.host.last_name[0]}"
            },
            'members': len(self.members),
            'isFree': True
        }

class GroupMember(db.Model):
    __tablename__ = 'group_members'
    
    id = db.Column(db.Integer, primary_key=True)
    group_id = db.Column(db.Integer, db.ForeignKey('groups.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)

class SwapRequest(db.Model):
    __tablename__ = 'swap_requests'
    
    id = db.Column(db.Integer, primary_key=True)
    from_user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    to_user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    my_skill = db.Column(db.String(100), nullable=False)
    want_to_learn = db.Column(db.String(100), nullable=False)
    preferred_days = db.Column(db.String(200))  # JSON array stored as string
    preferred_time = db.Column(db.String(100))
    message = db.Column(db.Text)
    status = db.Column(db.String(20), default='pending')  # pending, accepted, rejected
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    from_user = db.relationship('User', foreign_keys=[from_user_id], backref='sent_requests')
    to_user = db.relationship('User', foreign_keys=[to_user_id], backref='received_requests')

