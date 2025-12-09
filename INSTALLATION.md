# Lava Bytes Records - Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

Required packages:
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "multer": "^1.4.5-lts.1",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
```

### 2. Create package.json

Create a `package.json` file in your project root:

```json
{
  "name": "lavabytes-records",
  "version": "1.0.0",
  "description": "Album DJ App for Lava Bytes Records",
  "main": "backend_server.js",
  "scripts": {
    "start": "node backend_server.js",
    "dev": "nodemon backend_server.js"
  },
  "keywords": ["music", "album", "dj", "audio"],
  "author": "Lava Bytes Records",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "multer": "^1.4.5-lts.1",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
```

### 3. Environment Configuration

Create a `.env` file in your project root:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/lavabytes_records

# JWT Secret (Change this to a random secure string in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-123456789

# File Upload Limits
MAX_FILE_SIZE_AUDIO=104857600
MAX_FILE_SIZE_IMAGE=10485760
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
mongod --dbpath /path/to/your/data/directory
```

### 5. Project Structure

Organize your files like this:

```
lavabytes-records/
├── backend_server.js          # Main server file
├── index.html                 # Frontend HTML
├── styles.css                 # Styles
├── app.js                     # Frontend JavaScript
├── package.json               # Dependencies
├── .env                       # Environment variables
├── .gitignore                 # Git ignore file
├── uploads/                   # Created automatically
│   ├── tracks/               # Audio files
│   └── artwork/              # Album artwork
└── documentation/
    ├── PROJECT_OVERVIEW.md
    ├── INSTALLATION.md
    └── API_DOCUMENTATION.md
```

### 6. Create .gitignore

Create a `.gitignore` file to exclude sensitive and unnecessary files:

```
node_modules/
uploads/
.env
*.log
.DS_Store
```

### 7. Create Frontend Directory

Move your frontend files to a `frontend` folder:

```
mkdir frontend
# Move files
mv index.html frontend/
mv styles.css frontend/
mv app.js frontend/
```

Or update your `backend_server.js` to serve files from the root directory (already configured).

### 8. Start the Application

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

### 9. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the Lava Bytes Records homepage!

## Testing the Application

### 1. Register a New User
- Click "Sign Up"
- Fill in the registration form
- Submit to create your account

### 2. Create an Album
- Navigate to "My Albums"
- Click "New Album"
- Fill in album details and upload artwork
- Save the album

### 3. Upload Tracks
- Click "+ Track" on an album card
- Enter track number and title
- Upload audio file (MP3, WAV, FLAC, AAC)
- Add credits and additional info (optional)
- Submit to upload

### 4. Play with DJ Mode
- Go to "DJ Player"
- Select an album from the dropdown
- Enable "DJ Announcements" toggle
- Click Play to hear DJ announcements before each track!

## Troubleshooting

### MongoDB Connection Error
**Error:** `MongoNetworkError: connect ECONNREFUSED`

**Solution:** Make sure MongoDB is running:
```bash
# Check MongoDB status
systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

### Port Already in Use
**Error:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solution:** Either:
1. Kill the process using port 3000:
   ```bash
   # Find process
   lsof -i :3000
   # Kill it
   kill -9 <PID>
   ```
2. Or change the PORT in your `.env` file

### File Upload Errors
**Error:** File upload fails

**Solution:**
- Check file size limits in `.env`
- Ensure `uploads/` directory has write permissions:
  ```bash
  chmod 755 uploads/
  ```

### Audio Not Playing
**Issue:** Tracks don't play in browser

**Solution:**
- Ensure audio files are in supported formats (MP3, WAV, AAC)
- Check browser console for errors
- Verify file paths are correct
- Test with a different browser

### DJ Announcements Not Working
**Issue:** No voice announcements

**Solution:**
- Web Speech API requires HTTPS in production (works on localhost)
- Check browser compatibility (Chrome, Edge, Safari supported)
- Enable audio playback permissions in browser
- Check browser console for speech synthesis errors

## Browser Compatibility

### Supported Browsers:
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 14+
- ✅ Edge 80+

### Features by Browser:

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Audio Playback | ✅ | ✅ | ✅ | ✅ |
| DJ Voice (TTS) | ✅ | ⚠️ Limited | ✅ | ✅ |
| File Upload | ✅ | ✅ | ✅ | ✅ |
| Responsive Design | ✅ | ✅ | ✅ | ✅ |

**Note:** Firefox has limited voice options for text-to-speech. Chrome/Edge recommended for best DJ experience.

## Development Tips

### Hot Reload
Use `nodemon` for automatic server restarts:
```bash
npm install -g nodemon
nodemon backend_server.js
```

### Database GUI
Install MongoDB Compass for easy database management:
[Download MongoDB Compass](https://www.mongodb.com/products/compass)

Connection string: `mongodb://localhost:27017/lavabytes_records`

### API Testing
Use Postman or curl to test API endpoints:

```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@test.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

## Next Steps

1. **Customize Branding:** Update colors in `styles.css` to match your exact brand
2. **Add Logo:** Replace the 🔥 emoji with your actual logo
3. **Production Deployment:** See `DEPLOYMENT.md` for deployment instructions
4. **Security:** Change JWT_SECRET before deploying to production
5. **Backup:** Set up regular MongoDB backups

## Support

For issues or questions:
- Check the API documentation: `API_DOCUMENTATION.md`
- Review the project overview: `PROJECT_OVERVIEW.md`
- Check browser console for JavaScript errors
- Review server logs for backend errors

## License

MIT License - Free to use and modify for Lava Bytes Records.
