# Lava Bytes Records - Album DJ App

## Project Overview

A comprehensive web application that allows users to upload their album tracks and have them played back with professional radio DJ-style announcements.

## Features

### User Management
- User registration and authentication
- Secure login/logout
- User profile management
- Password reset functionality

### Album Management
- Upload multiple tracks per album
- Specify artist/band name
- Album title and artwork
- Track numbering and titles
- Credits and additional information per track

### Radio DJ Feature
- Automatic DJ announcements for each track
- Professional voice synthesis
- Announces: Track number, track title, artist, album name
- Smooth transitions between announcements and music

### Technology Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- Responsive design (mobile-friendly)
- Audio player with custom controls
- Drag-and-drop file upload

**Backend:**
- Node.js with Express.js
- RESTful API architecture
- JWT authentication
- File upload handling (Multer)

**Database:**
- MongoDB with Mongoose ODM
- User accounts
- Album metadata
- Track information

**Audio Processing:**
- Text-to-speech for DJ announcements
- Audio file support: MP3, WAV, FLAC, AAC
- Audio playback controls

## File Structure

```
lavabytes-records/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── index.html
└── documentation/
```

## Color Scheme (Music Industry Professional)

- Primary: #FF3366 (Hot Pink/Red - Energy)
- Secondary: #1DB954 (Green - Success)
- Dark: #191414 (Near Black)
- Light: #FFFFFF (White)
- Accent: #FFD700 (Gold - Premium)

## Getting Started

See INSTALLATION.md for setup instructions.
