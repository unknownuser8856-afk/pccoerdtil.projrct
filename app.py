
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os

app = Flask(__name__)
CORS(app)
UPLOAD_FOLDER = 'uploads/videos'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Demo in-memory data
demo_users = [
    {'email':'demo@skillshare.com','password':'demo123','name':'Demo User','credits':100,'videos':[]}
]
courses = []

@app.route('/api/login', methods=['POST'])
def login():
    req = request.get_json()
    email = req.get('email')
    password = req.get('password')
    user = next((u for u in demo_users if u['email']==email and u['password']==password),None)
    if user:
        return jsonify({'success':True,'user':user})
    return jsonify({'success':False,'message':'Invalid credentials'}),401

@app.route('/api/register', methods=['POST'])
def register():
    req = request.get_json()
    name = req.get('name')
    email = req.get('email')
    password = req.get('password')
    # Demo: Prevent duplicate
    if any(u['email']==email for u in demo_users):
        return jsonify({'success':False,'message':'Email already exists'}),400
    demo_users.append({'email':email,'password':password,'name':name,'credits':100,'videos':[]})
    return jsonify({'success':True})

@app.route('/api/upload', methods=['POST'])
def upload():
    if 'video' not in request.files:
        return jsonify({'success':False,'message':'No file'}),400
    file = request.files['video']
    title = request.form.get('title')
    category = request.form.get('category')
    desc = request.form.get('description')
    price = int(request.form.get('price') or 0)
    instructor = request.form.get('instructor')
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    courses.append({'id':len(courses)+1,'title':title,'category':category,'desc':desc,'instructor':instructor,'price':price,'video':filename})
    # Demo: Add credits to user
    for u in demo_users:
        if u['name']==instructor:
            u['credits']+=10
            u['videos'].append(filename)
    return jsonify({'success':True,'filename':filename})

@app.route('/api/courses')
def get_courses():
    return jsonify({'courses':courses})

@app.route('/uploads/videos/<filename>')
def get_video(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

if __name__ == "__main__":
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    app.run(host='0.0.0.0', port=5000, debug=True)
