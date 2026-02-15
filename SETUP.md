# Setup Guide - Hackathon Reminder System

## Quick Setup (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

Or use the setup script:

```bash
chmod +x setup.sh
./setup.sh
```

### Step 2: Configure MongoDB

**Option A: Local MongoDB**

1. Install MongoDB:
   - macOS: `brew install mongodb-community`
   - Linux: Follow [official guide](https://docs.mongodb.com/manual/administration/install-on-linux/)
   - Windows: Download from [mongodb.com](https://www.mongodb.com/try/download/community)

2. Start MongoDB:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. Verify it's running:
   ```bash
   mongosh  # or mongo
   ```

**Option B: MongoDB Atlas (Cloud - Recommended)**

1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster (free tier available)
3. Get connection string (looks like):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/hackathon-reminder
   ```
4. Update `MONGODB_URI` in `.env` file

### Step 3: Configure Email (Gmail)

1. **Enable 2-Factor Authentication**
   - Go to [Google Account](https://myaccount.google.com/)
   - Security → 2-Step Verification → Enable

2. **Generate App Password**
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and your device
   - Copy the 16-character password
   - Use this in `.env` file as `EMAIL_PASS`

3. **Update .env file**:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=abcd efgh ijkl mnop  # Your app password
   RECIPIENT_EMAIL=where-to-send@example.com
   ```

### Step 4: Test the System

Run immediately (without waiting for cron):

```bash
npm start -- --now
```

This will:
1. ✅ Connect to MongoDB
2. ✅ Scrape hackathons from multiple sources
3. ✅ Save to database (no duplicates)
4. ✅ Generate Excel report in `reports/` folder
5. ✅ Send email with attachment

### Step 5: Start Scheduled Jobs

```bash
npm start
```

The system will run daily at 9 AM (or your configured time).

## Configuration Options

### Cron Schedule

Edit `CRON_SCHEDULE` in `.env`:

```bash
# Every day at 9 AM
CRON_SCHEDULE=0 9 * * *

# Every day at midnight
CRON_SCHEDULE=0 0 * * *

# Every Monday at 9 AM
CRON_SCHEDULE=0 9 * * 1

# Twice daily (9 AM and 5 PM)
CRON_SCHEDULE=0 9,17 * * *

# Every 6 hours
CRON_SCHEDULE=0 */6 * * *
```

### MongoDB Settings

```env
# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/hackathon-reminder

# MongoDB Atlas
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/hackathon-reminder

# With authentication
MONGODB_URI=mongodb://username:password@localhost:27017/hackathon-reminder
```

### Email Providers

**Gmail** (Recommended):
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

**Outlook/Hotmail**:
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
```

**Yahoo**:
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
```

**Custom SMTP**:
```env
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=587 or 465
```

## Verification Checklist

Before running, verify:

- [ ] MongoDB is running and accessible
- [ ] `.env` file is configured with correct values
- [ ] Email credentials are valid (App Password for Gmail)
- [ ] `reports/` directory exists (created automatically)
- [ ] All dependencies installed (`node_modules/` exists)

## Testing

### Test MongoDB Connection

```bash
node -e "require('./src/config/database')().then(() => console.log('✓ Connected')).catch(err => console.log('✗ Failed:', err.message))"
```

### Test Email Configuration

Create `test-email.js`:

```javascript
require('dotenv').config();
const EmailSender = require('./src/reports/email-sender');

async function test() {
  const sender = new EmailSender();
  const verified = await sender.verifyConnection();
  console.log(verified ? '✓ Email configured' : '✗ Email failed');
}

test();
```

Run: `node test-email.js`

### Test Scraping

```bash
npm start -- --now
```

Check:
1. Console output for scraping progress
2. `reports/` folder for generated Excel file
3. Your email for the report

## Common Issues

### "Cannot connect to MongoDB"

**Solution**:
- Check MongoDB is running: `mongosh` or `mongo`
- Verify connection string in `.env`
- For Atlas: Check IP whitelist and credentials

### "Email authentication failed"

**Solution**:
- Use App Password, not regular password
- Enable 2FA on Google Account first
- Check EMAIL_USER and EMAIL_PASS are correct
- Try different email provider

### "Module not found"

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Permission denied" on setup.sh

**Solution**:
```bash
chmod +x setup.sh
./setup.sh
```

## Production Deployment

### Using PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start src/index.js --name hackathon-reminder

# View logs
pm2 logs hackathon-reminder

# Stop
pm2 stop hackathon-reminder

# Auto-restart on reboot
pm2 startup
pm2 save
```

### Using Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

CMD ["node", "src/index.js"]
```

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    build: .
    environment:
      - MONGODB_URI=mongodb://mongo:27017/hackathon-reminder
    env_file:
      - .env
    depends_on:
      - mongo
  
  mongo:
    image: mongo:latest
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

Run:
```bash
docker-compose up -d
```

### Environment Variables for Production

```env
NODE_ENV=production
MONGODB_URI=mongodb://production-db:27017/hackathon-reminder
CRON_SCHEDULE=0 9 * * *
```

## Monitoring

### View Logs

```bash
# PM2
pm2 logs hackathon-reminder

# Docker
docker-compose logs -f app

# Direct
npm start 2>&1 | tee app.log
```

### Database Stats

```javascript
// Check MongoDB stats
mongosh
use hackathon-reminder
db.hackathons.countDocuments()
db.hackathons.find({status: 'upcoming'}).count()
db.companies.find({scrapeStatus: 'success'}).count()
```

## Maintenance

### Clear Old Data

```javascript
// Delete hackathons older than 6 months
const sixMonthsAgo = new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

db.hackathons.deleteMany({
  scrapedDate: { $lt: sixMonthsAgo },
  status: 'completed'
});
```

### Update Companies List

Edit `src/data/companies.js` and restart the application.

### Backup Database

```bash
# MongoDB export
mongodump --db hackathon-reminder --out ./backup

# MongoDB import
mongorestore --db hackathon-reminder ./backup/hackathon-reminder
```

## Support

If you encounter issues:

1. Check this guide
2. Verify `.env` configuration
3. Check logs for errors
4. Ensure MongoDB is running
5. Test email credentials separately

## Next Steps

After successful setup:

1. ✅ Add more companies to track (edit `src/data/companies.js`)
2. ✅ Customize Excel report format (edit `src/reports/excel-generator.js`)
3. ✅ Adjust cron schedule (edit `CRON_SCHEDULE` in `.env`)
4. ✅ Deploy to production (use PM2 or Docker)
5. ✅ Set up monitoring and alerts

Happy hackathon tracking! 🚀
