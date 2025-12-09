# Lava Bytes Records - Deployment Guide

## Pre-Deployment Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to a strong random value
- [ ] Set up production MongoDB database
- [ ] Configure environment variables
- [ ] Set up SSL/TLS certificates
- [ ] Configure CORS for your domain
- [ ] Test all features locally
- [ ] Set up database backups
- [ ] Configure file storage (local or cloud)
- [ ] Set up monitoring and logging
- [ ] Review security settings

---

## Environment Configuration

### Production Environment Variables

Create a `.env.production` file:

```env
# Server
NODE_ENV=production
PORT=3000

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/lavabytes_records?retryWrites=true&w=majority

# Security
JWT_SECRET=your-super-secure-random-string-min-32-characters-long

# CORS
ALLOWED_ORIGINS=https://www.lavabytesrecords.com,https://lavabytesrecords.com

# File Upload Limits
MAX_FILE_SIZE_AUDIO=104857600
MAX_FILE_SIZE_IMAGE=10485760

# URLs
FRONTEND_URL=https://www.lavabytesrecords.com
API_URL=https://api.lavabytesrecords.com
```

### Generate Secure JWT Secret

```bash
# Generate a secure random string
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## Deployment Options

### Option 1: Traditional VPS (DigitalOcean, Linode, AWS EC2)

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (v18 LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Install nginx
sudo apt install -y nginx

# Install certbot for SSL
sudo apt install -y certbot python3-certbot-nginx
```

#### 2. Deploy Application

```bash
# Clone your repository
cd /var/www
sudo git clone https://github.com/yourusername/lavabytes-records.git
cd lavabytes-records

# Install dependencies
sudo npm install --production

# Create .env file
sudo nano .env
# (Paste your production environment variables)

# Set up file permissions
sudo chown -R www-data:www-data /var/www/lavabytes-records
sudo chmod -R 755 /var/www/lavabytes-records
```

#### 3. Set Up PM2 Process Manager

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start application
pm2 start backend_server.js --name lavabytes-records

# Configure PM2 to start on boot
pm2 startup systemd
pm2 save

# Monitor application
pm2 status
pm2 logs lavabytes-records
```

#### 4. Configure Nginx

```bash
# Create nginx configuration
sudo nano /etc/nginx/sites-available/lavabytes-records
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name lavabytesrecords.com www.lavabytesrecords.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name lavabytesrecords.com www.lavabytesrecords.com;

    # SSL certificates (will be added by certbot)
    ssl_certificate /etc/letsencrypt/live/lavabytesrecords.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/lavabytesrecords.com/privkey.pem;

    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # File upload size limit
    client_max_body_size 100M;

    # Static files (frontend)
    location / {
        root /var/www/lavabytes-records/frontend;
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Uploaded files
    location /uploads {
        alias /var/www/lavabytes-records/uploads;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable the site:

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/lavabytes-records /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload nginx
sudo systemctl reload nginx
```

#### 5. Set Up SSL with Let's Encrypt

```bash
# Obtain SSL certificate
sudo certbot --nginx -d lavabytesrecords.com -d www.lavabytesrecords.com

# Test automatic renewal
sudo certbot renew --dry-run
```

#### 6. Set Up Firewall

```bash
# Configure UFW
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

---

### Option 2: Heroku Deployment

#### 1. Prepare Application

Create `Procfile`:

```
web: node backend_server.js
```

Update `backend_server.js` to use Heroku's PORT:

```javascript
const PORT = process.env.PORT || 3000;
```

Create `.gitignore`:

```
node_modules/
.env
uploads/
*.log
```

#### 2. Deploy to Heroku

```bash
# Install Heroku CLI
# Download from https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create lavabytes-records

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production

# Deploy
git add .
git commit -m "Prepare for Heroku deployment"
git push heroku main

# Open app
heroku open
```

#### 3. Configure File Storage for Heroku

**Note:** Heroku has an ephemeral filesystem. Use cloud storage for uploads.

Install AWS S3 SDK:

```bash
npm install aws-sdk multer-s3
```

Update file upload configuration to use S3 instead of local storage.

---

### Option 3: Docker Deployment

#### 1. Create Dockerfile

```dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create uploads directory
RUN mkdir -p uploads/tracks uploads/artwork

# Expose port
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production

# Start application
CMD ["node", "backend_server.js"]
```

#### 2. Create docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGO_URI=mongodb://mongo:27017/lavabytes_records
      - JWT_SECRET=${JWT_SECRET}
    volumes:
      - ./uploads:/app/uploads
    depends_on:
      - mongo
    restart: unless-stopped

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./frontend:/usr/share/nginx/html
      - ./uploads:/usr/share/nginx/html/uploads
    depends_on:
      - app
    restart: unless-stopped

volumes:
  mongo-data:
```

#### 3. Deploy with Docker

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

### Option 4: Vercel (Frontend) + MongoDB Atlas (Database)

#### 1. Set Up MongoDB Atlas

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all)
5. Get connection string

#### 2. Deploy Backend to Railway/Render

**Railway:**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

**Render:**
1. Connect GitHub repository
2. Create Web Service
3. Set build command: `npm install`
4. Set start command: `node backend_server.js`
5. Add environment variables

#### 3. Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

---

## Production Optimizations

### 1. Enable Compression

```bash
npm install compression
```

In `backend_server.js`:

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Add Rate Limiting

```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 3. Add Helmet for Security

```bash
npm install helmet
```

```javascript
const helmet = require('helmet');
app.use(helmet());
```

### 4. Set Up Logging

```bash
npm install morgan winston
```

```javascript
const morgan = require('morgan');
const winston = require('winston');

// Configure Winston
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Use Morgan
app.use(morgan('combined'));
```

### 5. Database Indexing

```javascript
// Add indexes for better query performance
userSchema.index({ email: 1 });
userSchema.index({ username: 1 });
albumSchema.index({ userId: 1 });
albumSchema.index({ createdAt: -1 });
```

---

## Monitoring & Maintenance

### 1. Set Up Monitoring

**Free Options:**
- PM2 Monitoring: `pm2 plus`
- UptimeRobot: https://uptimerobot.com/
- New Relic Free Tier
- Datadog Free Tier

### 2. Database Backups

**MongoDB Atlas:** Automatic backups included

**Self-hosted MongoDB:**

```bash
# Create backup script
cat > /usr/local/bin/backup-mongodb.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/mongodb"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
mongodump --out $BACKUP_DIR/backup_$DATE
# Keep only last 7 days
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} +
EOF

chmod +x /usr/local/bin/backup-mongodb.sh

# Add to crontab (daily at 2 AM)
crontab -e
0 2 * * * /usr/local/bin/backup-mongodb.sh
```

### 3. Log Rotation

```bash
# Create logrotate configuration
sudo nano /etc/logrotate.d/lavabytes-records
```

```
/var/www/lavabytes-records/logs/*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
```

### 4. Health Check Endpoint

Add to `backend_server.js`:

```javascript
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

---

## Performance Tuning

### 1. Enable Caching

```javascript
// Cache static files
app.use(express.static('frontend', {
  maxAge: '1d',
  etag: true
}));
```

### 2. Database Connection Pooling

MongoDB already handles this, but configure:

```javascript
mongoose.connect(MONGO_URI, {
  maxPoolSize: 10,
  minPoolSize: 5
});
```

### 3. CDN for Static Assets

Use Cloudflare or AWS CloudFront for:
- Album artwork
- Audio files (for streaming)
- Static frontend assets

---

## Security Hardening

### 1. Update CORS Configuration

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS.split(','),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### 2. Sanitize Inputs

```bash
npm install express-mongo-sanitize express-validator
```

```javascript
const mongoSanitize = require('express-mongo-sanitize');
app.use(mongoSanitize());
```

### 3. HTTPS Redirect

```javascript
// Force HTTPS in production
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
      res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
      next();
    }
  });
}
```

---

## Troubleshooting Production Issues

### Check Logs

```bash
# PM2 logs
pm2 logs lavabytes-records

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

### Common Issues

**Issue:** 502 Bad Gateway
- Check if Node.js app is running: `pm2 status`
- Check nginx configuration: `sudo nginx -t`
- Restart services: `pm2 restart all && sudo systemctl restart nginx`

**Issue:** Database connection failed
- Check MongoDB status: `sudo systemctl status mongod`
- Verify connection string in .env
- Check firewall rules

**Issue:** File uploads fail
- Check disk space: `df -h`
- Verify upload directory permissions
- Check nginx client_max_body_size

---

## Post-Deployment Tasks

- [ ] Test all features on production
- [ ] Verify SSL certificate is working
- [ ] Test file uploads
- [ ] Test DJ announcements (requires HTTPS)
- [ ] Set up monitoring alerts
- [ ] Configure backup restoration procedure
- [ ] Document server access credentials
- [ ] Create runbook for common tasks
- [ ] Set up staging environment
- [ ] Plan scaling strategy

---

## Scaling Considerations

### Horizontal Scaling

1. **Load Balancer:** Use nginx or AWS ELB
2. **Multiple App Instances:** Run multiple Node.js processes
3. **Shared Session Storage:** Use Redis for session management
4. **Centralized File Storage:** Migrate to S3/Cloud Storage

### Vertical Scaling

1. Upgrade server resources (CPU, RAM)
2. Optimize database queries
3. Implement caching (Redis)
4. Use CDN for static assets

---

## Support & Resources

- **MongoDB Atlas Documentation:** https://docs.atlas.mongodb.com/
- **PM2 Documentation:** https://pm2.keymetrics.io/docs/
- **Nginx Documentation:** https://nginx.org/en/docs/
- **Let's Encrypt:** https://letsencrypt.org/docs/

---

**Deployment Version:** 1.0.0  
**Last Updated:** January 2024  
**Maintained by:** Lava Bytes Records
