# MERN Image Search Application

A professional full-stack image search application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring OAuth authentication, Unsplash API integration, and comprehensive search functionality.

## 🚀 Features

### Authentication
- **Multi-Provider OAuth**: Login with Google, Facebook, and GitHub using Passport.js
- **Session Management**: Secure session-based authentication
- **Protected Routes**: Only authenticated users can search and view history

### Search Functionality
- **Unsplash API Integration**: Real-time image search from Unsplash
- **Search Persistence**: All searches are stored in MongoDB with timestamps
- **Search Results Display**: "You searched for X -- N results" message
- **Multi-Select Grid**: 4-column responsive grid with checkbox selection
- **Selection Counter**: Dynamic counter showing selected images

### User Experience
- **Top Searches Banner**: Displays top 5 most searched terms across all users
- **Personal Search History**: User's last 10 searches with timestamps
- **Responsive Design**: Mobile-friendly layout with modern UI
- **Smooth Animations**: Framer Motion animations for enhanced UX
- **Loading States**: Proper loading indicators throughout the app

## 🏗️ Project Structure

```
/client (React Frontend)
├── src/
│   ├── components/
│   │   ├── SearchGrid.js          # Image grid with multi-select
│   │   ├── HistorySidebar.js      # User search history
│   │   ├── TopSearchesBanner.js   # Top searches display
│   │   └── Auth/                  # Authentication components
│   ├── animations/
│   │   └── FadeInAnimation.js     # Animation components
│   ├── App.js                     # Main application component
│   └── index.js                   # React entry point
├── public/
└── package.json

/server (Express Backend)
├── controllers/
│   ├── authController.js          # Authentication logic
│   ├── searchController.js        # Search functionality
│   └── historyController.js       # History and top searches
├── models/
│   ├── User.js                    # User schema
│   └── Search.js                  # Search schema
├── routes/
│   ├── authRoutes.js              # Authentication routes
│   ├── searchRoutes.js            # Search routes
│   └── historyRoutes.js           # History routes
├── passport.js                    # OAuth configuration
├── app.js                         # Express app setup
└── package.json
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- OAuth credentials from Google, Facebook, and GitHub

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assignment-fullstack
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Configuration**

   **Server (.env)**
   ```env
   MONGO_URI=mongodb://localhost:27017/assignment
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   FACEBOOK_APP_ID=your_facebook_app_id
   FACEBOOK_APP_SECRET=your_facebook_app_secret
   GITHUB_CLIENT_ID=your_github_client_id
   GITHUB_CLIENT_SECRET=your_github_client_secret
   UNSPLASH_ACCESS_KEY=your_unsplash_access_key
   SESSION_SECRET=your_session_secret_here
   ```

   **Client (.env)**
   ```env
   REACT_APP_API_URL=http://localhost:5000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Start the application**
   ```bash
   # Terminal 1: Start the server
   cd server
   npm run dev

   # Terminal 2: Start the client
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 API Endpoints

### Authentication
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/facebook` - Facebook OAuth login
- `GET /api/auth/github` - GitHub OAuth login
- `GET /api/auth/logout` - Logout user
- `GET /api/auth/user` - Get current user info

### Search
- `POST /api/search` - Search images (requires auth)
  ```json
  {
    "term": "search query"
  }
  ```

### History
- `GET /api/history` - Get user's search history (requires auth)
- `GET /api/history/top-searches` - Get top searches across all users

## 🧪 Testing

### Manual Testing Checklist
- [ ] OAuth login with all three providers
- [ ] Search functionality with Unsplash API
- [ ] Multi-select image grid
- [ ] Search history persistence
- [ ] Top searches banner updates
- [ ] Responsive design on mobile
- [ ] Error handling for failed requests

### API Testing with cURL

**Search Images:**
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=your_session_cookie" \
  --data '{"term":"cats"}'
```

**Get User History:**
```bash
curl -X GET http://localhost:5000/api/history \
  -H "Cookie: connect.sid=your_session_cookie"
```

**Get Top Searches:**
```bash
curl -X GET http://localhost:5000/api/history/top-searches
```

## 🛡️ Security Features

- **Session-based Authentication**: Secure session management
- **CORS Configuration**: Proper cross-origin resource sharing
- **Input Validation**: Server-side validation for search terms
- **Error Handling**: Comprehensive error responses
- **Environment Variables**: Sensitive data stored securely

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on all device sizes
- **Smooth Animations**: Framer Motion for enhanced interactions
- **Loading States**: User feedback during API calls
- **Error Messages**: Clear error communication
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 📊 Database Schema

### User Collection
```javascript
{
  googleId: String,
  facebookId: String,
  githubId: String,
  name: String,
  email: String,
  provider: String,
  createdAt: Date
}
```

### Search Collection
```javascript
{
  userId: ObjectId,
  term: String,
  timestamp: Date
}
```

## 🚀 Deployment

### Production Setup
1. Set production environment variables
2. Build the React app: `npm run build` in client directory
3. Serve static files from Express
4. Configure production MongoDB URI
5. Set up SSL certificates for HTTPS

### Docker Deployment (Optional)
```dockerfile
# Add Dockerfile and docker-compose.yml for containerized deployment
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or issues, please create an issue in the repository or contact the development team.
