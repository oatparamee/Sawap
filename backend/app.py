from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from config import Config
from models import db, User, Skill, Photo, Group, GroupMember, SwapRequest
from datetime import datetime
import json
import os

app = Flask(__name__)
app.config.from_object(Config)

CORS(app, origins=['http://localhost:3000', 'http://localhost:5173'])
jwt = JWTManager(app)

db.init_app(app)

with app.app_context():
    db.create_all()

# Auth Routes
@app.route('/api/auth/signup', methods=['POST'])
def signup():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already registered'}), 400
    
    user = User(
        email=data['email'],
        first_name=data['firstName'],
        last_name=data['lastName'],
        phone=data.get('phone', '')
    )
    user.set_password(data['password'])
    
    db.session.add(user)
    db.session.commit()
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'token': access_token,
        'user': user.to_dict()
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    user = User.query.filter_by(email=data['email']).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({'error': 'Invalid email or password'}), 401
    
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'token': access_token,
        'user': user.to_dict()
    })

@app.route('/api/auth/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({'user': user.to_dict()})

# User Routes
@app.route('/api/users/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    data = request.get_json()
    
    if 'bio' in data:
        user.bio = data['bio']
    if 'portfolio' in data:
        user.portfolio = data['portfolio']
    if 'socialMedia' in data:
        user.social_media = data['socialMedia']
    if 'workLink' in data:
        user.work_link = data['workLink']
    if 'achievements' in data:
        user.achievements = data['achievements']
    
    db.session.commit()
    
    return jsonify({'user': user.to_dict()})

@app.route('/api/users/onboarding', methods=['POST'])
@jwt_required()
def complete_onboarding():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    data = request.get_json()
    
    if 'dateOfBirth' in data and data['dateOfBirth']:
        user.date_of_birth = datetime.strptime(data['dateOfBirth'], '%Y-%m-%d').date()
    if 'bio' in data:
        user.bio = data['bio']
    if 'workLink' in data:
        user.work_link = data['workLink']
    if 'achievements' in data:
        user.achievements = data['achievements']
    
    user.onboarding_complete = True
    db.session.commit()
    
    return jsonify({'user': user.to_dict()})

@app.route('/api/users/photos', methods=['POST'])
@jwt_required()
def upload_photo():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    photo = Photo(
        url=data['url'],
        is_primary=data.get('isPrimary', False),
        user_id=user_id
    )
    
    db.session.add(photo)
    db.session.commit()
    
    return jsonify({'photo': photo.to_dict()}), 201

# Community Routes
@app.route('/api/community/members', methods=['GET'])
@jwt_required()
def get_community_members():
    users = User.query.filter(User.onboarding_complete == True).all()
    return jsonify({'members': [user.to_dict() for user in users]})

# Swap Request Routes
@app.route('/api/swap-requests', methods=['POST'])
@jwt_required()
def create_swap_request():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    swap_request = SwapRequest(
        from_user_id=user_id,
        to_user_id=data['toUserId'],
        my_skill=data['mySkill'],
        want_to_learn=data['wantToLearn'],
        preferred_days=json.dumps(data.get('preferredDays', [])),
        preferred_time=data.get('preferredTime', ''),
        message=data.get('message', '')
    )
    
    db.session.add(swap_request)
    db.session.commit()
    
    return jsonify({'message': 'Swap request sent successfully'}), 201

@app.route('/api/swap-requests', methods=['GET'])
@jwt_required()
def get_swap_requests():
    user_id = get_jwt_identity()
    
    received = SwapRequest.query.filter_by(to_user_id=user_id).all()
    sent = SwapRequest.query.filter_by(from_user_id=user_id).all()
    
    return jsonify({
        'received': [{
            'id': r.id,
            'fromUser': r.from_user.to_dict(),
            'mySkill': r.my_skill,
            'wantToLearn': r.want_to_learn,
            'preferredDays': json.loads(r.preferred_days) if r.preferred_days else [],
            'preferredTime': r.preferred_time,
            'message': r.message,
            'status': r.status,
            'createdAt': r.created_at.isoformat()
        } for r in received],
        'sent': [{
            'id': r.id,
            'toUser': r.to_user.to_dict(),
            'mySkill': r.my_skill,
            'wantToLearn': r.want_to_learn,
            'status': r.status,
            'createdAt': r.created_at.isoformat()
        } for r in sent]
    })

# Group Routes
@app.route('/api/groups', methods=['GET'])
@jwt_required()
def get_groups():
    groups = Group.query.all()
    user_id = get_jwt_identity()
    
    result = []
    for group in groups:
        group_dict = group.to_dict()
        group_dict['joined'] = any(m.user_id == user_id for m in group.members)
        result.append(group_dict)
    
    return jsonify({'groups': result})

@app.route('/api/groups', methods=['POST'])
@jwt_required()
def create_group():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    group = Group(
        name=data['name'],
        description=data.get('description', ''),
        skill=data['skill'],
        schedule=data.get('schedule', ''),
        time=data.get('time', ''),
        location=data.get('location', 'Online (Zoom)'),
        max_members=data.get('maxMembers', 20),
        host_id=user_id
    )
    
    db.session.add(group)
    db.session.commit()
    
    # Auto-join the host
    member = GroupMember(group_id=group.id, user_id=user_id)
    db.session.add(member)
    db.session.commit()
    
    return jsonify({'group': group.to_dict()}), 201

@app.route('/api/groups/<int:group_id>/join', methods=['POST'])
@jwt_required()
def join_group(group_id):
    user_id = get_jwt_identity()
    group = Group.query.get_or_404(group_id)
    
    existing = GroupMember.query.filter_by(group_id=group_id, user_id=user_id).first()
    if existing:
        return jsonify({'error': 'Already a member'}), 400
    
    if len(group.members) >= group.max_members:
        return jsonify({'error': 'Group is full'}), 400
    
    member = GroupMember(group_id=group_id, user_id=user_id)
    db.session.add(member)
    db.session.commit()
    
    return jsonify({'message': 'Joined group successfully'})

@app.route('/api/groups/<int:group_id>/leave', methods=['POST'])
@jwt_required()
def leave_group(group_id):
    user_id = get_jwt_identity()
    
    member = GroupMember.query.filter_by(group_id=group_id, user_id=user_id).first()
    if not member:
        return jsonify({'error': 'Not a member'}), 400
    
    db.session.delete(member)
    db.session.commit()
    
    return jsonify({'message': 'Left group successfully'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)

