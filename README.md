# Full Stack Portfolio Management Application

A complete full-stack application built with HTML, CSS, JavaScript (Frontend) and Node.js, Express.js, MongoDB (Backend).

## 📋 Project Structure

```
portfolio-app/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
└── backend/
    ├── server.js
    ├── package.json
    ├── .env
    └── routes/
        ├── projects.js
        └── contact.js
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- A code editor (VS Code recommended)
- Basic knowledge of terminal/command line

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB:**
   - **Option A: Local MongoDB**
     - Install MongoDB Community Edition
     - Start MongoDB service
     - The connection string in `.env` is: `mongodb://localhost:27017/portfolio-db`
   
   - **Option B: MongoDB Atlas (Cloud)**
     - Create account on https://www.mongodb.com/cloud/atlas
     - Create a cluster and get connection string
     - Update `.env` file with your connection string

4. **Update .env file:**
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio-db
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Start the backend server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ╔════════════════════════════════════════╗
   ║  Server running on http://localhost:5000  ║
   ║  Environment: development             ║
   ╚════════════════════════════════════════╝
   
   ✓ MongoDB Connected Successfully
   ```

### Frontend Setup

1. **Open the frontend files:**
   - Place `index.html`, `styles.css`, and `script.js` in a folder (e.g., `frontend/`)

2. **Start a local server:**
   - **Option A: Using Python**
     ```bash
     # Python 3
     python -m http.server 3000
     
     # Python 2
     python -m SimpleHTTPServer 3000
     ```
   
   - **Option B: Using Node.js (http-server)**
     ```bash
     npm install -g http-server
     http-server -p 3000
     ```
   
   - **Option C: Using VS Code Live Server**
     - Install "Live Server" extension
     - Right-click on `index.html` → "Open with Live Server"

3. **Access the application:**
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 📡 API Endpoints

### Projects API

#### Get All Projects
```
GET /api/projects
Response: Array of project objects
```

#### Get Project by ID
```
GET /api/projects/:id
Response: Single project object
```

#### Get Projects by Category
```
GET /api/projects/category/:category
Parameters: category (All, Full Stack, Frontend, Backend)
Response: Array of filtered projects
```

#### Create New Project
```
POST /api/projects
Headers: Content-Type: application/json
Body: {
    "title": "Project Name",
    "description": "Project description",
    "category": "Full Stack",
    "icon": "💼",
    "link": "https://example.com",
    "technologies": ["HTML", "CSS", "JavaScript"]
}
Response: Created project object
```

#### Update Project
```
PUT /api/projects/:id
Headers: Content-Type: application/json
Body: {
    "title": "Updated title",
    "description": "Updated description"
    // ... other fields to update
}
Response: Updated project object
```

#### Delete Project
```
DELETE /api/projects/:id
Response: { success: true, message: "Project deleted successfully" }
```

### Contact Form API

#### Submit Contact Form
```
POST /api/contact
Headers: Content-Type: application/json
Body: {
    "name": "Your Name",
    "email": "your@email.com",
    "subject": "Subject",
    "message": "Your message (minimum 10 characters)"
}
Response: {
    "success": true,
    "message": "Message received! We will get back to you soon.",
    "contact": { ... }
}
```

#### Get All Messages (Admin)
```
GET /api/contact
Response: Array of contact messages
```

#### Update Message Status
```
PUT /api/contact/:id
Body: {
    "status": "new" | "read" | "replied"
}
Response: Updated contact object
```

#### Delete Message
```
DELETE /api/contact/:id
Response: { success: true, message: "Contact deleted successfully" }
```

## 🗄️ Database Schema

### Project Schema
```javascript
{
    title: String (required),
    description: String (required),
    category: String (enum: ['All', 'Full Stack', 'Frontend', 'Backend']),
    icon: String,
    link: String,
    technologies: [String],
    image: String,
    createdAt: Date,
    updatedAt: Date
}
```

### Contact Schema
```javascript
{
    name: String (required),
    email: String (required, valid email),
    subject: String (required),
    message: String (required, min 10 characters),
    status: String (enum: ['new', 'read', 'replied']),
    createdAt: Date
}
```

## 📝 Sample Data (For Testing)

### Add Sample Projects
Use a tool like Postman or curl to test:

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "LIVE BLOOD Tracking System",
    "description": "A comprehensive web-based platform for blood donor and hospital management with real-time data handling.",
    "category": "Full Stack",
    "icon": "🩸",
    "link": "https://example.com",
    "technologies": ["HTML", "JavaScript", "MongoDB", "Node.js"]
  }'
```

### Add Sample Contact
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Project Inquiry",
    "message": "I would like to discuss a project with you."
  }'
```

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Styling and animations
- **JavaScript (Vanilla)** - Interactivity and API calls
- **Fetch API** - HTTP requests to backend

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Cors** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variable management
- **Validator** - Data validation

## 🐛 Troubleshooting

### "Cannot GET /api/projects"
- Make sure the backend server is running on port 5000
- Check if MongoDB is connected (check console for ✓ MongoDB Connected)

### "Failed to load projects. Make sure the backend server is running"
- Frontend can't connect to backend
- Update the `API_BASE_URL` in `script.js` if using different port
- Check CORS configuration in `.env`

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- For MongoDB Atlas, whitelist your IP address

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 🎯 Next Steps

1. **Add Authentication** - Implement user login/signup
2. **Database Seeding** - Auto-populate sample data on startup
3. **Image Upload** - Allow project images to be uploaded
4. **Email Notifications** - Send email when contact form submitted
5. **Admin Dashboard** - Create management interface for projects
6. **Deployment** - Deploy to Heroku, Vercel, or AWS

## 📄 License

This project is open source and available under the ISC License.

## 👤 Author

**Kadapala Manohar**
- Phone: 9391631853
- Email: sainagaman0123@gmail.com
- GitHub: [@sainagaman0123-lang](https://github.com/sainagaman0123-lang)
- LinkedIn: [Kadapala Manohar](https://www.linkedin.com/in/kadapala-manohar-b30234352/)

---

**Happy Coding! 🚀**
