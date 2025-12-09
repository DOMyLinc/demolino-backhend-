# Lava Bytes Records - API Documentation

## Base URL

```
http://localhost:3000/api
```

Production: `https://yourdomain.com/api`

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Getting a Token

Tokens are returned from `/auth/login` and `/auth/register` endpoints.

**Token Expiration:** 7 days

## Response Format

### Success Response
```json
{
  "message": "Success message",
  "data": { ... }
}
```

### Error Response
```json
{
  "error": "Error message description"
}
```

## HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (valid token, insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `500` - Internal Server Error

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Authentication:** Not required

**Request Body:**
```json
{
  "username": "string (required, unique)",
  "email": "string (required, unique, valid email)",
  "password": "string (required, min 6 characters)",
  "firstName": "string (optional)",
  "lastName": "string (optional)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "musiclover",
    "email": "lover@music.com",
    "password": "securepass123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Success Response:** `201 Created`
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123def456789",
    "username": "musiclover",
    "email": "lover@music.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error Response:** `409 Conflict`
```json
{
  "error": "Username or email already exists"
}
```

---

### Login User

Authenticate and receive a JWT token.

**Endpoint:** `POST /auth/login`

**Authentication:** Not required

**Request Body:**
```json
{
  "username": "string (required, username or email)",
  "password": "string (required)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "musiclover",
    "password": "securepass123"
  }'
```

**Success Response:** `200 OK`
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123def456789",
    "username": "musiclover",
    "email": "lover@music.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "error": "Invalid credentials"
}
```

---

### Get Current User

Retrieve the authenticated user's profile.

**Endpoint:** `GET /auth/me`

**Authentication:** Required

**Example Request:**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "user": {
    "id": "64abc123def456789",
    "username": "musiclover",
    "email": "lover@music.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "lastLogin": "2024-01-20T14:22:00.000Z"
  }
}
```

---

## Album Endpoints

### Create Album

Create a new album with optional artwork.

**Endpoint:** `POST /albums`

**Authentication:** Required

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `artistName` (string, required) - Artist or band name
- `albumTitle` (string, required) - Album title
- `releaseYear` (number, optional) - Release year
- `genre` (string, optional) - Music genre
- `artwork` (file, optional) - Album artwork image (JPEG, PNG, max 10MB)

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/albums \
  -H "Authorization: Bearer <your-token>" \
  -F "artistName=The Beatles" \
  -F "albumTitle=Abbey Road" \
  -F "releaseYear=1969" \
  -F "genre=Rock" \
  -F "artwork=@/path/to/album-cover.jpg"
```

**Success Response:** `201 Created`
```json
{
  "message": "Album created successfully",
  "album": {
    "_id": "64abc123def456789",
    "userId": "64user123",
    "artistName": "The Beatles",
    "albumTitle": "Abbey Road",
    "albumArtwork": "/uploads/artwork/artwork-1234567890.jpg",
    "releaseYear": 1969,
    "genre": "Rock",
    "tracks": [],
    "createdAt": "2024-01-20T10:00:00.000Z",
    "updatedAt": "2024-01-20T10:00:00.000Z"
  }
}
```

---

### Get All Albums

Retrieve all albums for the authenticated user.

**Endpoint:** `GET /albums`

**Authentication:** Required

**Example Request:**
```bash
curl -X GET http://localhost:3000/api/albums \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "albums": [
    {
      "_id": "64abc123def456789",
      "userId": "64user123",
      "artistName": "The Beatles",
      "albumTitle": "Abbey Road",
      "albumArtwork": "/uploads/artwork/artwork-1234567890.jpg",
      "releaseYear": 1969,
      "genre": "Rock",
      "tracks": [
        {
          "_id": "64track001",
          "trackNumber": 1,
          "title": "Come Together",
          "fileName": "come-together.mp3",
          "filePath": "/uploads/tracks/track-1234567890.mp3",
          "duration": 259,
          "credits": "Written by John Lennon",
          "additionalInfo": "Opening track"
        }
      ],
      "createdAt": "2024-01-20T10:00:00.000Z",
      "updatedAt": "2024-01-20T11:30:00.000Z"
    }
  ]
}
```

---

### Get Single Album

Retrieve a specific album by ID.

**Endpoint:** `GET /albums/:albumId`

**Authentication:** Required

**URL Parameters:**
- `albumId` - Album MongoDB ObjectId

**Example Request:**
```bash
curl -X GET http://localhost:3000/api/albums/64abc123def456789 \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "album": {
    "_id": "64abc123def456789",
    "userId": "64user123",
    "artistName": "The Beatles",
    "albumTitle": "Abbey Road",
    "albumArtwork": "/uploads/artwork/artwork-1234567890.jpg",
    "releaseYear": 1969,
    "genre": "Rock",
    "tracks": [...],
    "createdAt": "2024-01-20T10:00:00.000Z",
    "updatedAt": "2024-01-20T11:30:00.000Z"
  }
}
```

**Error Response:** `404 Not Found`
```json
{
  "error": "Album not found"
}
```

---

### Update Album

Update album information.

**Endpoint:** `PUT /albums/:albumId`

**Authentication:** Required

**Content-Type:** `multipart/form-data`

**Form Fields:** (all optional)
- `artistName` (string)
- `albumTitle` (string)
- `releaseYear` (number)
- `genre` (string)
- `artwork` (file)

**Example Request:**
```bash
curl -X PUT http://localhost:3000/api/albums/64abc123def456789 \
  -H "Authorization: Bearer <your-token>" \
  -F "albumTitle=Abbey Road (Remastered)" \
  -F "releaseYear=2019"
```

**Success Response:** `200 OK`
```json
{
  "message": "Album updated successfully",
  "album": { ... }
}
```

---

### Delete Album

Delete an album and all its tracks.

**Endpoint:** `DELETE /albums/:albumId`

**Authentication:** Required

**URL Parameters:**
- `albumId` - Album MongoDB ObjectId

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/albums/64abc123def456789 \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "message": "Album deleted successfully"
}
```

---

## Track Endpoints

### Add Track to Album

Upload a new track to an album.

**Endpoint:** `POST /albums/:albumId/tracks`

**Authentication:** Required

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `trackNumber` (number, required) - Track number (must be unique within album)
- `title` (string, required) - Track title
- `audioFile` (file, required) - Audio file (MP3, WAV, FLAC, AAC, max 100MB)
- `duration` (number, optional) - Track duration in seconds
- `credits` (string, optional) - Production credits
- `additionalInfo` (string, optional) - Additional track information

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/albums/64abc123def456789/tracks \
  -H "Authorization: Bearer <your-token>" \
  -F "trackNumber=1" \
  -F "title=Come Together" \
  -F "audioFile=@/path/to/track.mp3" \
  -F "duration=259" \
  -F "credits=Written by John Lennon, Produced by George Martin" \
  -F "additionalInfo=Opening track of the album"
```

**Success Response:** `201 Created`
```json
{
  "message": "Track added successfully",
  "track": {
    "_id": "64track001",
    "trackNumber": 1,
    "title": "Come Together",
    "fileName": "track.mp3",
    "filePath": "/uploads/tracks/track-1234567890.mp3",
    "duration": 259,
    "credits": "Written by John Lennon, Produced by George Martin",
    "additionalInfo": "Opening track of the album"
  }
}
```

**Error Response:** `409 Conflict`
```json
{
  "error": "Track number already exists in this album"
}
```

---

### Update Track

Update track information (not the audio file).

**Endpoint:** `PUT /albums/:albumId/tracks/:trackId`

**Authentication:** Required

**Content-Type:** `application/json`

**Request Body:** (all fields optional)
```json
{
  "trackNumber": 1,
  "title": "Come Together (Remastered)",
  "duration": 260,
  "credits": "Updated credits",
  "additionalInfo": "Updated info"
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:3000/api/albums/64abc123/tracks/64track001 \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Come Together (Remastered)",
    "credits": "Remastered by Giles Martin"
  }'
```

**Success Response:** `200 OK`
```json
{
  "message": "Track updated successfully",
  "track": { ... }
}
```

---

### Delete Track

Remove a track from an album.

**Endpoint:** `DELETE /albums/:albumId/tracks/:trackId`

**Authentication:** Required

**URL Parameters:**
- `albumId` - Album MongoDB ObjectId
- `trackId` - Track MongoDB ObjectId

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/albums/64abc123/tracks/64track001 \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "message": "Track deleted successfully"
}
```

---

### Get DJ Announcement

Generate DJ announcement text for a specific track.

**Endpoint:** `GET /albums/:albumId/tracks/:trackId/announcement`

**Authentication:** Required

**URL Parameters:**
- `albumId` - Album MongoDB ObjectId
- `trackId` - Track MongoDB ObjectId

**Example Request:**
```bash
curl -X GET http://localhost:3000/api/albums/64abc123/tracks/64track001/announcement \
  -H "Authorization: Bearer <your-token>"
```

**Success Response:** `200 OK`
```json
{
  "announcement": "Coming up next, track 1, Come Together, by The Beatles, from the album Abbey Road.",
  "track": {
    "number": 1,
    "title": "Come Together",
    "artist": "The Beatles",
    "album": "Abbey Road"
  }
}
```

---

## Data Models

### User Model

```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  firstName: String,
  lastName: String,
  createdAt: Date,
  lastLogin: Date
}
```

### Album Model

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required),
  artistName: String (required),
  albumTitle: String (required),
  albumArtwork: String (file path),
  releaseYear: Number,
  genre: String,
  tracks: [Track],
  createdAt: Date,
  updatedAt: Date
}
```

### Track Model (Subdocument)

```javascript
{
  _id: ObjectId,
  trackNumber: Number (required),
  title: String (required),
  fileName: String (required),
  filePath: String (required),
  duration: Number (seconds),
  credits: String,
  additionalInfo: String
}
```

---

## File Upload Specifications

### Audio Files

**Allowed Formats:**
- MP3 (audio/mpeg, audio/mp3)
- WAV (audio/wav)
- FLAC (audio/flac)
- AAC (audio/aac)
- M4A (audio/x-m4a)

**Maximum Size:** 100 MB per file

**Storage Location:** `/uploads/tracks/`

**Naming Convention:** `track-{timestamp}-{random}.{ext}`

### Image Files (Artwork)

**Allowed Formats:**
- JPEG (image/jpeg)
- PNG (image/png)
- GIF (image/gif)

**Maximum Size:** 10 MB per file

**Storage Location:** `/uploads/artwork/`

**Naming Convention:** `artwork-{timestamp}-{random}.{ext}`

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider adding:

- Registration: 5 requests per hour per IP
- Login: 10 requests per hour per IP
- File uploads: 20 requests per hour per user
- General API: 1000 requests per hour per user

---

## Security Considerations

### Production Deployment

1. **Change JWT Secret:** Use a strong, random secret key
2. **HTTPS Only:** Enforce SSL/TLS
3. **CORS Configuration:** Restrict to your domain
4. **Input Validation:** All inputs are validated
5. **File Type Checking:** Server-side validation of file types
6. **Password Requirements:** Minimum 6 characters (increase for production)
7. **Token Expiration:** Currently 7 days (adjust as needed)

### Best Practices

- Store JWT tokens securely (not in localStorage for sensitive apps)
- Use HTTPS in production for Web Speech API
- Implement rate limiting
- Regular security audits
- Keep dependencies updated
- Sanitize user inputs
- Implement CSRF protection for state-changing operations

---

## Error Handling

All errors follow a consistent format:

```json
{
  "error": "Human-readable error message"
}
```

Common error scenarios:

1. **Missing Token:** `401 Unauthorized`
2. **Invalid Token:** `403 Forbidden`
3. **Resource Not Found:** `404 Not Found`
4. **Validation Error:** `400 Bad Request`
5. **Duplicate Resource:** `409 Conflict`
6. **Server Error:** `500 Internal Server Error`

---

## Example Integration

### Complete Flow Example

```javascript
// 1. Register user
const registerResponse = await fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'newuser',
    email: 'newuser@example.com',
    password: 'password123'
  })
});
const { token } = await registerResponse.json();

// 2. Create album
const formData = new FormData();
formData.append('artistName', 'Artist Name');
formData.append('albumTitle', 'Album Title');
formData.append('artwork', artworkFile);

const albumResponse = await fetch('http://localhost:3000/api/albums', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData
});
const { album } = await albumResponse.json();

// 3. Add track
const trackData = new FormData();
trackData.append('trackNumber', 1);
trackData.append('title', 'Track Title');
trackData.append('audioFile', audioFile);
trackData.append('credits', 'Credits info');

const trackResponse = await fetch(`http://localhost:3000/api/albums/${album._id}/tracks`, {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: trackData
});

// 4. Get DJ announcement
const announcementResponse = await fetch(
  `http://localhost:3000/api/albums/${album._id}/tracks/${trackId}/announcement`,
  {
    headers: { 'Authorization': `Bearer ${token}` }
  }
);
const { announcement } = await announcementResponse.json();
console.log(announcement);
```

---

## Testing with cURL

See `TESTING.md` for comprehensive cURL examples and testing scenarios.

## Support

For API questions or issues:
- Review this documentation
- Check server logs for errors
- Verify authentication tokens
- Ensure correct Content-Type headers
- Validate request body format

---

**API Version:** 1.0.0  
**Last Updated:** January 2024  
**Maintained by:** Lava Bytes Records
