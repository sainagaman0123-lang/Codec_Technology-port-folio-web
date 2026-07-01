# 📦 Installation & Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
1. **Node.js & npm**
   - Download from: https://nodejs.org/
   - Download LTS (Long Term Support) version
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **MongoDB**
   - **Option 1: Local MongoDB Installation**
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
     - Verify: `mongod --version`
   
   - **Option 2: MongoDB Atlas (Cloud)**
     - No installation needed
     - Create free account at: https://www.mongodb.com/cloud/atlas
     - Create a cluster and get connection string

3. **Git** (Optional but recommended)
   - Download from: https://git-scm.com/
   - Verify: `git --version`

4. **Code Editor**
   - VS Code (recommended): https://code.visualstudio.com/
   - Or any text editor of your choice

---

## 📂 Project Setup

### Step 1: Create Project Directory

```bash
# Create main directory
mkdir portfolio-fullstack
cd portfolio-fullstack

# Create subdirectories
mkdir frontend
mkdir backend
```

### Step 2: Setup Frontend

1. **Create files in frontend directory:**
   - Copy `index.html` to `frontend/`
   - Copy `styles.css` to `frontend/`
   - Copy `script.js` to `frontend/`

2. **Directory structure:**
   ```
   frontend/
   ├── index.html
   ├── styles.css
   └── script.js
   ```

### Step 3: Setup Backend

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create necessary files:**
   - Create `server.js`
   - Create `package.json`
   - Create `.env`
   - Create `.gitignore`
   - Create `routes/` directory:
     ```bash
     mkdir routes
     ```
   - Copy route files to `routes/` directory

3. **Backend directory structure:**
   ```
   backend/
   ├── server.js
   ├── package.json
   ├── .env
   ├── .gitignore
   ├── SAMPLE_DATA.js
   └── routes/
       ├── projects.js
       └── contact.js
   ```

---

## 🔧 Backend Installation

### Step 1: Install Dependencies

```bash
# Make sure you're in the backend directory
cd backend

# Install all required packages
npm install
```

This will install:
- express
- mongoose
- dotenv
- cors
- body-parser
- validator
- nodemailer

### Step 2: Configure Environment Variables

1. Open `.env` file in the backend directory

2. Update configuration (especially for MongoDB):

   **For Local MongoDB:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio-db
   CORS_ORIGIN=http://localhost:3000
   ```

   **For MongoDB Atlas (Cloud):**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio-db?retryWrites=true&w=majority
   CORS_ORIGIN=http://localhost:3000
   ```

3. Replace `username` and `password` with your MongoDB Atlas credentials

### Step 3: Start MongoDB

**If using Local MongoDB:**
```bash
# On Windows (Command Prompt)
"C:\Program Files\MongoDB\Server\5.0\bin\mongod.exe"

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

**If using MongoDB Atlas:**
- No need to start anything locally
- Just ensure your MongoDB Atlas cluster is created and running

### Step 4: Verify MongoDB Connection

```bash
# On Windows (in another terminal)
"C:\Program Files\MongoDB\Server\5.0\bin\mongo.exe"

# On macOS/Linux
mongosh
```

You should see MongoDB shell ready to accept commands.

### Step 5: Start Backend Server

```bash
# Make sure you're in backend directory
cd backend

# Start the server
npm start
```

**Expected output:**
```
✓ MongoDB Connected Successfully

╔════════════════════════════════════════╗
║  Server running on http://localhost:5000  ║
║  Environment: development             ║
╚════════════════════════════════════════╝
```

✅ **Backend is now running!**

---

## 🌐 Frontend Setup

### Step 1: Start Frontend Server

**Option A: Using Python**
```bash
# Navigate to frontend directory
cd frontend

# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

**Option B: Using Node.js http-server**
```bash
# Install globally (do this once)
npm install -g http-server

# Navigate to frontend directory
cd frontend

# Start server
http-server -p 3000
```

**Option C: Using VS Code Live Server**
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Step 2: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

✅ **Application is now running!**

---

## 🧪 Testing the Application

### 1. Test Frontend
- Page should load with portfolio layout
- Navigation should work smoothly
- Responsive design should work on different screen sizes

### 2. Test Backend API

**Using Browser Console:**
```javascript
// Test Projects API
fetch('http://localhost:5000/api/projects')
  .then(res => res.json())
  .then(data => console.log(data))

// Test Contact Submission
fetch('http://localhost:5000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'This is a test message with enough content.'
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

**Using Postman:**
1. Download Postman: https://www.postman.com/downloads/
2. Create a new request
3. Set method to GET
4. URL: `http://localhost:5000/api/projects`
5. Click Send
6. See the response (should be empty array initially)

**Using curl:**
```bash
# Get all projects
curl http://localhost:5000/api/projects

# Add a project
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Project",
    "description": "This is a test project description.",
    "category": "Frontend",
    "icon": "💼",
    "link": "#",
    "technologies": ["HTML", "CSS", "JavaScript"]
  }'
```

### 3. Test Contact Form
1. Go to the Contact section on the website
2. Fill in all fields
3. Submit the form
4. Should see success message
5. Check backend MongoDB to see the saved contact

---

## 📱 Populate Sample Data

### Method 1: Using Postman

1. Open SAMPLE_DATA.js file
2. Copy the curl commands
3. Paste in Postman or terminal
4. Execute to add sample projects

### Method 2: Using curl

```bash
# Add sample projects
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "LIVE BLOOD Tracking System",
    "description": "A comprehensive web-based platform for blood donor and hospital management.",
    "category": "Full Stack",
    "icon": "🩸",
    "link": "#",
    "technologies": ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"]
  }'

# Add more projects...
```

### Method 3: Using MongoDB Compass (GUI)

1. Download MongoDB Compass: https://www.mongodb.com/products/compass
2. Connect to your MongoDB
3. Create database: `portfolio-db`
4. Create collections: `projects` and `contacts`
5. Insert sample documents manually

---

## 🚨 Troubleshooting

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Check if MongoDB is running
- Verify connection string in `.env`
- Check MongoDB Atlas IP whitelist (for cloud)
- Try restarting MongoDB service

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process (replace PID)
kill -9 PID

# Or use different port in .env
PORT=5001
```

### Issue: "CORS error" in browser console
**Solution:**
- Make sure backend is running
- Check CORS_ORIGIN in .env matches frontend URL
- Restart backend server

### Issue: "Projects not loading on frontend"
**Solution:**
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab to see API requests
- Ensure backend server is running on port 5000

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
# Make sure you're in backend directory
cd backend

# Reinstall packages
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Next Steps

1. **Add Sample Data** - Use the sample data script to populate projects
2. **Customize** - Update portfolio content with your information
3. **Deploy Backend** - Deploy to Heroku, Railway, or other hosting
4. **Deploy Frontend** - Deploy to GitHub Pages, Vercel, or Netlify
5. **Add Features** - Authentication, image uploads, email notifications

---

## 📚 Useful Commands

### Backend Commands
```bash
# Start server
npm start

# Start with auto-reload (need nodemon)
npm run dev

# Install new package
npm install package-name

# Uninstall package
npm uninstall package-name
```

### MongoDB Commands
```bash
# Connect to MongoDB
mongosh

# Show all databases
show databases

# Use a database
use portfolio-db

# Show all collections
show collections

# View all documents in collection
db.projects.find()

# Count documents
db.projects.countDocuments()
```

---

## 📞 Need Help?

- Check the README.md file for API documentation
- Review the API endpoints section for examples
- Test with Postman or curl before integrating frontend
- Check browser console and terminal for error messages
- Verify all services are running (Node.js, MongoDB, Frontend server)

---

**Congratulations! Your Full Stack Application is Ready! 🚀**
