// Lava Bytes Records - Backend Server
// Main Express.js server with authentication and album management

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));
app.use(express.static('frontend'));

// Create uploads directory if it doesn't exist
const uploadsDir = './uploads';
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/lavabytes_records';
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('✅ Connected to MongoDB');
}).catch(err => {
    console.error('❌ MongoDB connection error:', err);
});

// ==================== SCHEMAS & MODELS ====================

// User Schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firstName: String,
    lastName: String,
    createdAt: { type: Date, default: Date.now },
    lastLogin: Date
});

const User = mongoose.model('User', userSchema);

// Track Schema
const trackSchema = new mongoose.Schema({
    trackNumber: { type: Number, required: true },
    title: { type: String, required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    duration: Number,
    credits: String,
    additionalInfo: String
});

// Album Schema
const albumSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    artistName: { type: String, required: true },
    albumTitle: { type: String, required: true },
    albumArtwork: String,
    releaseYear: Number,
    genre: String,
    tracks: [trackSchema],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Album = mongoose.model('Album', albumSchema);

// ==================== FILE UPLOAD CONFIGURATION ====================

// Storage configuration for album artwork
const artworkStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = './uploads/artwork';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'artwork-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// Storage configuration for audio tracks
const trackStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = './uploads/tracks';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'track-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filters
const imageFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed for artwork!'), false);
    }
};

const audioFilter = (req, file, cb) => {
    const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/flac', 'audio/aac', 'audio/x-m4a'];
    if (allowedTypes.includes(file.mimetype) || file.originalname.match(/\.(mp3|wav|flac|aac|m4a)$/i)) {
        cb(null, true);
    } else {
        cb(new Error('Only audio files (MP3, WAV, FLAC, AAC, M4A) are allowed!'), false);
    }
};

const uploadArtwork = multer({ 
    storage: artworkStorage, 
    fileFilter: imageFilter,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const uploadTrack = multer({ 
    storage: trackStorage, 
    fileFilter: audioFilter,
    limits: { fileSize: 100 * 1024 * 1024 } // 100MB limit per track
});

// ==================== AUTHENTICATION MIDDLEWARE ====================

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// ==================== AUTHENTICATION ROUTES ====================

// Register new user
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, email, password, firstName, lastName } = req.body;

        // Validation
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Username, email, and password are required' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(409).json({ error: 'Username or email already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = new User({
            username,
            email,
            password: hashedPassword,
            firstName,
            lastName
        });

        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find user
        const user = await User.findOne({ 
            $or: [{ username }, { email: username }] 
        });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Verify password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get current user profile
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ user });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
});

// ==================== ALBUM ROUTES ====================

// Create new album
app.post('/api/albums', authenticateToken, uploadArtwork.single('artwork'), async (req, res) => {
    try {
        const { artistName, albumTitle, releaseYear, genre } = req.body;

        if (!artistName || !albumTitle) {
            return res.status(400).json({ error: 'Artist name and album title are required' });
        }

        const album = new Album({
            userId: req.user.userId,
            artistName,
            albumTitle,
            albumArtwork: req.file ? `/uploads/artwork/${req.file.filename}` : null,
            releaseYear,
            genre,
            tracks: []
        });

        await album.save();

        res.status(201).json({
            message: 'Album created successfully',
            album
        });
    } catch (error) {
        console.error('Album creation error:', error);
        res.status(500).json({ error: 'Failed to create album' });
    }
});

// Get all albums for current user
app.get('/api/albums', authenticateToken, async (req, res) => {
    try {
        const albums = await Album.find({ userId: req.user.userId }).sort({ createdAt: -1 });
        res.json({ albums });
    } catch (error) {
        console.error('Albums fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch albums' });
    }
});

// Get single album by ID
app.get('/api/albums/:albumId', authenticateToken, async (req, res) => {
    try {
        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        res.json({ album });
    } catch (error) {
        console.error('Album fetch error:', error);
        res.status(500).json({ error: 'Failed to fetch album' });
    }
});

// Update album
app.put('/api/albums/:albumId', authenticateToken, uploadArtwork.single('artwork'), async (req, res) => {
    try {
        const { artistName, albumTitle, releaseYear, genre } = req.body;

        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        // Update fields
        if (artistName) album.artistName = artistName;
        if (albumTitle) album.albumTitle = albumTitle;
        if (releaseYear) album.releaseYear = releaseYear;
        if (genre) album.genre = genre;
        if (req.file) album.albumArtwork = `/uploads/artwork/${req.file.filename}`;
        album.updatedAt = new Date();

        await album.save();

        res.json({
            message: 'Album updated successfully',
            album
        });
    } catch (error) {
        console.error('Album update error:', error);
        res.status(500).json({ error: 'Failed to update album' });
    }
});

// Delete album
app.delete('/api/albums/:albumId', authenticateToken, async (req, res) => {
    try {
        const album = await Album.findOneAndDelete({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        // TODO: Delete associated files from disk

        res.json({ message: 'Album deleted successfully' });
    } catch (error) {
        console.error('Album deletion error:', error);
        res.status(500).json({ error: 'Failed to delete album' });
    }
});

// ==================== TRACK ROUTES ====================

// Add track to album
app.post('/api/albums/:albumId/tracks', authenticateToken, uploadTrack.single('audioFile'), async (req, res) => {
    try {
        const { trackNumber, title, credits, additionalInfo, duration } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: 'Audio file is required' });
        }

        if (!trackNumber || !title) {
            return res.status(400).json({ error: 'Track number and title are required' });
        }

        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        // Check if track number already exists
        const existingTrack = album.tracks.find(t => t.trackNumber === parseInt(trackNumber));
        if (existingTrack) {
            return res.status(409).json({ error: 'Track number already exists in this album' });
        }

        const track = {
            trackNumber: parseInt(trackNumber),
            title,
            fileName: req.file.originalname,
            filePath: `/uploads/tracks/${req.file.filename}`,
            duration: duration ? parseFloat(duration) : null,
            credits,
            additionalInfo
        };

        album.tracks.push(track);
        album.tracks.sort((a, b) => a.trackNumber - b.trackNumber);
        album.updatedAt = new Date();

        await album.save();

        res.status(201).json({
            message: 'Track added successfully',
            track: album.tracks[album.tracks.length - 1]
        });
    } catch (error) {
        console.error('Track upload error:', error);
        res.status(500).json({ error: 'Failed to add track' });
    }
});

// Update track
app.put('/api/albums/:albumId/tracks/:trackId', authenticateToken, async (req, res) => {
    try {
        const { trackNumber, title, credits, additionalInfo, duration } = req.body;

        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        const track = album.tracks.id(req.params.trackId);
        if (!track) {
            return res.status(404).json({ error: 'Track not found' });
        }

        // Update fields
        if (trackNumber) track.trackNumber = parseInt(trackNumber);
        if (title) track.title = title;
        if (credits !== undefined) track.credits = credits;
        if (additionalInfo !== undefined) track.additionalInfo = additionalInfo;
        if (duration) track.duration = parseFloat(duration);

        album.tracks.sort((a, b) => a.trackNumber - b.trackNumber);
        album.updatedAt = new Date();

        await album.save();

        res.json({
            message: 'Track updated successfully',
            track
        });
    } catch (error) {
        console.error('Track update error:', error);
        res.status(500).json({ error: 'Failed to update track' });
    }
});

// Delete track
app.delete('/api/albums/:albumId/tracks/:trackId', authenticateToken, async (req, res) => {
    try {
        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        const trackIndex = album.tracks.findIndex(t => t._id.toString() === req.params.trackId);
        if (trackIndex === -1) {
            return res.status(404).json({ error: 'Track not found' });
        }

        // TODO: Delete file from disk
        album.tracks.splice(trackIndex, 1);
        album.updatedAt = new Date();

        await album.save();

        res.json({ message: 'Track deleted successfully' });
    } catch (error) {
        console.error('Track deletion error:', error);
        res.status(500).json({ error: 'Failed to delete track' });
    }
});

// ==================== DJ ANNOUNCEMENT GENERATION ====================

// Generate DJ announcement text for a track
app.get('/api/albums/:albumId/tracks/:trackId/announcement', authenticateToken, async (req, res) => {
    try {
        const album = await Album.findOne({ 
            _id: req.params.albumId, 
            userId: req.user.userId 
        });

        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }

        const track = album.tracks.id(req.params.trackId);
        if (!track) {
            return res.status(404).json({ error: 'Track not found' });
        }

        // Generate DJ announcement text
        const announcement = `Coming up next, track ${track.trackNumber}, ${track.title}, by ${album.artistName}, from the album ${album.albumTitle}.`;

        res.json({
            announcement,
            track: {
                number: track.trackNumber,
                title: track.title,
                artist: album.artistName,
                album: album.albumTitle
            }
        });
    } catch (error) {
        console.error('Announcement generation error:', error);
        res.status(500).json({ error: 'Failed to generate announcement' });
    }
});

// ==================== SERVER START ====================

app.listen(PORT, () => {
    console.log(`🎵 Lava Bytes Records server running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
});

module.exports = app;
