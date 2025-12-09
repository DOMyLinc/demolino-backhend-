# 🔥 Lava Bytes Records - Album DJ App

> Transform your music collection into a professional radio experience with DJ-style announcements for every track.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎵 Overview

Lava Bytes Records Album DJ App is a full-stack web application that allows users to upload their music albums and experience them like a live radio broadcast. The app features professional DJ-style voice announcements before each track, creating an immersive listening experience.

### ✨ Key Features

- 🎙️ **Radio DJ Announcements** - Professional voice introductions for each track
- 📀 **Album Management** - Upload and organize complete albums with artwork
- 🎧 **Custom Audio Player** - Beautiful player with full playback controls
- 👤 **User Accounts** - Secure registration and authentication
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Dark theme with vibrant colors inspired by music industry aesthetics
- 🔊 **Multiple Audio Formats** - Support for MP3, WAV, FLAC, AAC, M4A
- 📝 **Track Details** - Add credits and additional information for each track

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lavabytes-records.git
   cd lavabytes-records
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/lavabytes_records
   JWT_SECRET=your-secret-key-change-this
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # macOS/Linux
   sudo systemctl start mongod
   
   # Windows
   net start MongoDB
   ```

5. **Run the application**
   ```bash
   npm start
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📖 Documentation

- **[Installation Guide](INSTALLATION.md)** - Detailed setup instructions
- **[API Documentation](API_DOCUMENTATION.md)** - Complete API reference
- **[Deployment Guide](DEPLOYMENT.md)** - Production deployment instructions
- **[Project Overview](PROJECT_OVERVIEW.md)** - Architecture and technology stack

## 🎯 Usage

### 1. Register an Account

Create your account by clicking "Sign Up" on the homepage. Provide:
- Username
- Email address
- Password
- First and Last name (optional)

### 2. Create an Album

Navigate to "My Albums" and click "New Album":
- Enter artist/band name
- Album title
- Release year (optional)
- Genre (optional)
- Upload album artwork (JPEG, PNG up to 10MB)

### 3. Upload Tracks

For each album, click "+ Track" to add songs:
- Track number
- Track title
- Audio file (MP3, WAV, FLAC, AAC, M4A up to 100MB)
- Credits (optional)
- Additional information (optional)

### 4. Play with DJ Mode

Go to "DJ Player":
1. Select an album from the dropdown
2. Enable "DJ Announcements" toggle
3. Click Play ▶️
4. Enjoy professional DJ introductions before each track!

**Example DJ Announcement:**
> "Coming up next, track 1, Come Together, by The Beatles, from the album Abbey Road."

## 🏗️ Project Structure

```
lavabytes-records/
├── backend_server.js          # Express.js backend server
├── index.html                 # Main HTML file
├── styles.css                 # Stylesheet
├── app.js                     # Frontend JavaScript
├── package.json               # Dependencies
├── .env                       # Environment variables
├── uploads/                   # User-uploaded files
│   ├── tracks/               # Audio files
│   └── artwork/              # Album artwork
└── documentation/
    ├── README.md
    ├── INSTALLATION.md
    ├── API_DOCUMENTATION.md
    ├── DEPLOYMENT.md
    └── PROJECT_OVERVIEW.md
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **bcryptjs** - Password hashing

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with custom properties
- **JavaScript (ES6+)** - Client-side logic
- **Web Speech API** - Text-to-speech for DJ announcements
- **HTML5 Audio API** - Music playback

### Design
- **Google Fonts** - Poppins & Bebas Neue typography
- **CSS Grid & Flexbox** - Responsive layouts
- **CSS Animations** - Smooth transitions
- **Dark Theme** - Modern music industry aesthetic

## 🎨 Design & Branding

### Color Palette

- **Primary:** `#FF3366` (Hot Pink/Red) - Energy & Passion
- **Secondary:** `#1DB954` (Green) - Success
- **Accent:** `#FFD700` (Gold) - Premium
- **Dark Background:** `#0A0A0A` (Near Black)
- **Surface:** `#151515` - Elevated elements
- **Text:** `#FFFFFF` / `#B3B3B3` / `#757575`

### Typography

- **Display Font:** Bebas Neue - Bold, impactful headers
- **Body Font:** Poppins - Clean, modern, readable

### Customization

To match your exact brand:
1. Update color variables in `styles.css` (`:root` section)
2. Replace the 🔥 emoji with your logo in `index.html`
3. Update fonts in `styles.css` and `index.html`

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API endpoints
- ✅ Input validation
- ✅ File type verification
- ✅ CORS configuration
- ✅ Secure file uploads

## 📱 Browser Support

| Browser | Version | DJ Voice | Audio Playback |
|---------|---------|----------|----------------|
| Chrome  | 80+     | ✅ Full  | ✅            |
| Firefox | 75+     | ⚠️ Limited | ✅         |
| Safari  | 14+     | ✅ Full  | ✅            |
| Edge    | 80+     | ✅ Full  | ✅            |

**Note:** Web Speech API (DJ voice) works best on Chrome/Edge. Requires HTTPS in production.

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Albums
- `GET /api/albums` - Get all user albums
- `POST /api/albums` - Create new album
- `GET /api/albums/:id` - Get album by ID
- `PUT /api/albums/:id` - Update album
- `DELETE /api/albums/:id` - Delete album

### Tracks
- `POST /api/albums/:id/tracks` - Add track to album
- `PUT /api/albums/:id/tracks/:trackId` - Update track
- `DELETE /api/albums/:id/tracks/:trackId` - Delete track
- `GET /api/albums/:id/tracks/:trackId/announcement` - Get DJ announcement

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete details.

## 🧪 Testing

### Manual Testing

1. **User Registration/Login**
   - Create account
   - Login with credentials
   - Verify token persistence

2. **Album Management**
   - Create album with artwork
   - Upload multiple tracks
   - Edit album details
   - Delete album

3. **Player Functionality**
   - Play/pause tracks
   - Skip forward/backward
   - Adjust volume
   - Toggle DJ announcements
   - Test playlist navigation

### API Testing with cURL

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"password123"}'

# Get albums (requires token)
curl -X GET http://localhost:3000/api/albums \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```bash
# Start MongoDB
sudo systemctl start mongod
# or
mongod --dbpath /path/to/data
```

**Port Already in Use**
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

**DJ Voice Not Working**
- Ensure you're using Chrome/Edge/Safari
- Check browser audio permissions
- HTTPS required in production
- Check browser console for errors

**File Upload Fails**
- Check file size limits
- Verify file format (MP3, WAV, FLAC, AAC, M4A)
- Ensure uploads/ directory exists and has write permissions

## 🚀 Deployment

### Production Deployment Options

1. **VPS (DigitalOcean, Linode, AWS EC2)**
   - Full control
   - Best for custom configurations
   - See [DEPLOYMENT.md](DEPLOYMENT.md)

2. **Platform as a Service (Heroku, Railway, Render)**
   - Easy deployment
   - Managed infrastructure
   - Great for quick launches

3. **Docker**
   - Containerized deployment
   - Consistent environments
   - Easy scaling

4. **Serverless (Vercel + MongoDB Atlas)**
   - Frontend on Vercel
   - Backend on Railway/Render
   - Database on MongoDB Atlas

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/lavabytes_records |
| `JWT_SECRET` | Secret key for JWT tokens | (required) |
| `NODE_ENV` | Environment | development |
| `MAX_FILE_SIZE_AUDIO` | Max audio file size (bytes) | 104857600 (100MB) |
| `MAX_FILE_SIZE_IMAGE` | Max image file size (bytes) | 10485760 (10MB) |

## 📊 Database Schema

### User
- username (unique)
- email (unique)
- password (hashed)
- firstName, lastName
- createdAt, lastLogin

### Album
- userId (reference)
- artistName
- albumTitle
- albumArtwork
- releaseYear, genre
- tracks (array)
- createdAt, updatedAt

### Track (subdocument)
- trackNumber
- title
- fileName, filePath
- duration
- credits, additionalInfo

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

MIT License - Free to use and modify.

## 🙏 Acknowledgments

- Google Fonts for typography
- MongoDB for database
- Express.js community
- Web Speech API for DJ voices
- All open-source contributors

## 📞 Support

For issues, questions, or feature requests:
- Check the documentation files
- Review the API documentation
- Check browser console for errors
- Review server logs

## 🗺️ Roadmap

Future enhancements:
- [ ] Playlist creation
- [ ] Social sharing features
- [ ] Audio streaming optimization
- [ ] Mobile apps (iOS/Android)
- [ ] Advanced DJ voice customization
- [ ] Cloud storage integration (S3)
- [ ] Audio effects and equalizer
- [ ] Collaborative playlists
- [ ] Artist profiles
- [ ] Music discovery features

## 📸 Screenshots

### Homepage
Clean, modern landing page with hero section and feature highlights.

### Album Management
Grid view of all your albums with easy management controls.

### DJ Player
Immersive player with album artwork, track info, and playback controls.

### User Dashboard
Manage your profile, albums, and settings.

---

**Built with ❤️ for music lovers by Lava Bytes Records**

**Version:** 1.0.0  
**Last Updated:** January 2024  
**Website:** https://www.lavabytesrecords.com

---

## 🎵 Start Your Musical Journey Today!

Experience your music collection like never before with professional DJ announcements and a beautiful, intuitive interface.

```bash
npm install && npm start
```

Enjoy! 🎧🔥
