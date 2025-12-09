# 🎵 Lava Bytes Records - Backend Systems

This project now includes **TWO complete backend implementations**:

1. **Node.js Backend** (Original) - For VPS/Cloud hosting
2. **PHP Backend** (New) - For shared hosting

Both are **100% API compatible** - use either one without changing your frontend!

---

## 🎯 Quick Decision Guide

### Use PHP Backend If:
- ✅ You have **shared hosting** (cPanel, Plesk, etc.)
- ✅ You want **lowest cost** ($3-10/month)
- ✅ You prefer **simple deployment** (just upload files)
- ✅ You're comfortable with **MySQL**
- ✅ You don't need real-time features

### Use Node.js Backend If:
- ✅ You have **VPS or Cloud** hosting
- ✅ You need **real-time features** (WebSockets, streaming)
- ✅ You prefer **modern JavaScript** ecosystem
- ✅ You want to use **MongoDB**
- ✅ Budget is not a primary concern

---

## 📦 What's Included

### Node.js Backend
```
backend_server.js          - Main Express server
app.js                     - Frontend application
package.json               - Dependencies
```

**Features:**
- Express.js framework
- MongoDB database
- Mongoose ODM
- JWT authentication
- File uploads with Multer
- CORS support

**Requirements:**
- Node.js 14+
- MongoDB
- VPS or Cloud hosting

### PHP Backend (NEW!)
```
php-backend/
├── index.php              - Main router
├── config/                - Configuration
├── controllers/           - Business logic
├── models/                - Data models
├── middleware/            - Auth & CORS
├── utils/                 - Helpers
├── database/              - SQL schema
└── uploads/               - File storage
```

**Features:**
- Pure PHP (no dependencies)
- MySQL database
- PDO for database
- JWT authentication
- File upload handling
- CORS support

**Requirements:**
- PHP 7.4+
- MySQL 5.7+
- Any shared hosting

---

## 🚀 Getting Started

### Option 1: PHP Backend (Recommended for Shared Hosting)

```bash
# 1. Navigate to PHP backend
cd php-backend

# 2. Read the quick start guide
cat QUICKSTART.md

# 3. Or start with the overview
cat OVERVIEW.md
```

**Documentation:**
- `OVERVIEW.md` - Complete system overview
- `QUICKSTART.md` - 5-minute setup
- `README.md` - Full documentation
- `DEPLOYMENT.md` - Shared hosting deployment
- `API_TESTING.md` - Testing guide
- `COMPARISON.md` - Node.js vs PHP comparison

### Option 2: Node.js Backend (Original)

```bash
# 1. Install dependencies
npm install

# 2. Configure MongoDB
# Edit MONGO_URI in backend_server.js

# 3. Start server
node backend_server.js
```

**Documentation:**
- `API_DOCUMENTATION.md` - Complete API reference
- `README.md` - Setup instructions
- `DEPLOYMENT.md` - Deployment guide

---

## 🔄 API Compatibility

Both backends implement the **exact same API**:

### Authentication
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Albums
```
GET    /api/albums
POST   /api/albums
GET    /api/albums/:id
PUT    /api/albums/:id
DELETE /api/albums/:id
```

### Tracks
```
POST   /api/albums/:albumId/tracks
PUT    /api/albums/:albumId/tracks/:trackId
DELETE /api/albums/:albumId/tracks/:trackId
GET    /api/albums/:albumId/tracks/:trackId/announcement
```

**Same request format, same response format, same JWT tokens!**

---

## 💻 Frontend Integration

### For Node.js Backend
```javascript
const API_URL = 'http://localhost:3000/api';
```

### For PHP Backend
```javascript
const API_URL = 'http://localhost/php-backend/api';
// or production:
const API_URL = 'https://yourdomain.com/php-backend/api';
```

**That's the only change needed!**

---

## 📊 Feature Comparison

| Feature | Node.js | PHP |
|---------|---------|-----|
| User Authentication | ✅ | ✅ |
| JWT Tokens | ✅ | ✅ |
| Album Management | ✅ | ✅ |
| Track Management | ✅ | ✅ |
| File Uploads | ✅ | ✅ |
| DJ Announcements | ✅ | ✅ |
| CORS Support | ✅ | ✅ |
| Shared Hosting | ❌ | ✅ |
| Real-time Features | ✅ | ❌ |
| Cost | $10-50/mo | $3-10/mo |
| Deployment | Complex | Simple |

---

## 💰 Cost Comparison

### Node.js Hosting Options
- **VPS**: $5-20/month (DigitalOcean, Linode)
- **Cloud**: $10-50/month (AWS, GCP, Azure)
- **Managed**: $15-100/month (Heroku, Railway)

### PHP Hosting Options
- **Shared**: $3-10/month (Hostgator, Bluehost, SiteGround)
- **VPS**: $5-20/month (any VPS provider)
- **Cloud**: $10-50/month (AWS, GCP, Azure)

**Savings with PHP**: Up to 90% on hosting costs!

---

## 🎯 Recommended Setup

### For Development
```
Frontend: Local (index.html)
Backend: PHP (XAMPP/WAMP) - easier to set up
Database: MySQL (included with XAMPP)
```

### For Production (Budget)
```
Frontend: Any static hosting (Netlify, Vercel, GitHub Pages)
Backend: PHP on shared hosting ($3-10/month)
Database: MySQL (included with hosting)
Total Cost: $3-10/month
```

### For Production (Performance)
```
Frontend: CDN (Cloudflare, AWS CloudFront)
Backend: Node.js on VPS/Cloud
Database: MongoDB Atlas or managed MySQL
Total Cost: $20-100/month
```

---

## 🔐 Security

Both backends implement:
- ✅ JWT authentication (HS256)
- ✅ Password hashing (bcrypt)
- ✅ SQL/NoSQL injection protection
- ✅ File type validation
- ✅ CORS configuration
- ✅ Security headers

---

## 📚 Documentation

### PHP Backend (Comprehensive)
1. **OVERVIEW.md** - Start here!
2. **QUICKSTART.md** - 5-minute setup
3. **README.md** - Complete documentation
4. **DEPLOYMENT.md** - Deployment guide
5. **API_TESTING.md** - Testing examples
6. **COMPARISON.md** - Detailed comparison
7. **PROJECT_SUMMARY.md** - Package overview

### Node.js Backend
1. **API_DOCUMENTATION.md** - API reference
2. **README.md** - Setup guide
3. **DEPLOYMENT.md** - Deployment instructions

---

## 🚀 Quick Start Commands

### PHP Backend (Local)
```bash
# 1. Copy to XAMPP
cp -r php-backend C:/xampp/htdocs/

# 2. Create database and import schema
# Use phpMyAdmin: http://localhost/phpmyadmin

# 3. Configure
cd C:/xampp/htdocs/php-backend
cp .env.example .env
# Edit .env

# 4. Visit
# http://localhost/php-backend/api
```

### Node.js Backend (Local)
```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB
# mongod

# 3. Start server
node backend_server.js

# 4. Visit
# http://localhost:3000/api
```

---

## 🔄 Migration Between Backends

### From Node.js to PHP
1. Export MongoDB data to JSON
2. Convert to MySQL using provided schema
3. Update frontend API URL
4. Deploy PHP backend
5. Test thoroughly

### From PHP to Node.js
1. Export MySQL data to JSON
2. Import to MongoDB
3. Update frontend API URL
4. Deploy Node.js backend
5. Test thoroughly

**Note**: JWT tokens are compatible if using the same secret!

---

## 🎓 Learning Path

### Beginner
1. Start with **PHP backend** (simpler deployment)
2. Use **XAMPP** for local development
3. Follow **QUICKSTART.md**
4. Deploy to **shared hosting**

### Intermediate
1. Try both backends locally
2. Compare performance and features
3. Deploy PHP to shared hosting
4. Deploy Node.js to VPS

### Advanced
1. Set up both backends
2. Use load balancer for scaling
3. Implement caching (Redis)
4. Add monitoring and analytics

---

## 🆘 Support

### PHP Backend Issues
- Check `php-backend/OVERVIEW.md`
- Review `php-backend/DEPLOYMENT.md`
- Test with `php-backend/API_TESTING.md`

### Node.js Backend Issues
- Check `API_DOCUMENTATION.md`
- Review server logs
- Verify MongoDB connection

---

## ✅ Project Status

### Node.js Backend
- ✅ Production ready
- ✅ Fully documented
- ✅ Tested and working
- ✅ VPS/Cloud compatible

### PHP Backend
- ✅ Production ready
- ✅ Extensively documented
- ✅ Tested and working
- ✅ Shared hosting compatible
- ✅ 100% API compatible with Node.js

---

## 🎉 You Have Options!

This project gives you the flexibility to:
- Choose based on your hosting situation
- Switch between backends without frontend changes
- Start cheap (PHP) and scale later (Node.js)
- Learn both technologies
- Deploy anywhere

**Pick the backend that fits your needs and budget!**

---

## 📞 Next Steps

1. **Decide which backend to use** (see decision guide above)
2. **Read the documentation** for your chosen backend
3. **Set up locally** for development
4. **Test the API** with provided examples
5. **Deploy to production** following deployment guides
6. **Connect your frontend** by updating API URL

---

**Happy coding! 🚀**

---

**Project**: Lava Bytes Records  
**Version**: 1.0.0  
**Backends**: Node.js + PHP  
**Status**: Production Ready  
**Last Updated**: December 2024
