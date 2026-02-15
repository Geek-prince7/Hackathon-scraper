# Usage Examples & Commands

## Quick Start

### 1. First Time Setup

```bash
# Clone or navigate to project
cd hackathon-reminder

# Install dependencies
npm install

# Copy environment template
cp env.template .env

# Edit .env with your credentials
nano .env  # or use your preferred editor

# Run setup script (optional)
chmod +x setup.sh
./setup.sh
```

### 2. Configure .env

Open `.env` and update these values:

```env
# Your MongoDB connection
MONGODB_URI=mongodb://localhost:27017/hackathon-reminder

# Your Gmail credentials
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop  # Gmail App Password

# Where to send reports
RECIPIENT_EMAIL=your-email@gmail.com
```

### 3. Test Run (Immediate Execution)

```bash
npm start -- --now
```

This will:
1. Connect to MongoDB
2. Scrape hackathons immediately
3. Save to database
4. Generate Excel report
5. Send email

## Running Modes

### Mode 1: Scheduled Cron Job (Production)

```bash
npm start
```

**What happens:**
- Starts the application
- Waits for scheduled time (default: 9 AM daily)
- Runs automatically at scheduled intervals
- Keeps running until you stop it (Ctrl+C)

**Console output:**
```
╔════════════════════════════════════════════════════════════╗
║        HACKATHON REMINDER SYSTEM - STARTED                 ║
╚════════════════════════════════════════════════════════════╝

MongoDB Connected: localhost
📅 Cron job scheduled: 0 9 * * *
Next run will occur at the scheduled time.

✅ Cron scheduler started successfully
Press Ctrl+C to stop
```

### Mode 2: Immediate Execution (Testing)

```bash
npm start -- --now
```

or

```bash
node src/index.js --now
```

**What happens:**
- Runs the scraping job immediately
- Does NOT wait for cron schedule
- Exits after completion
- Perfect for testing

**Use when:**
- Testing your setup
- Debugging issues
- Generating reports on-demand
- Verifying email configuration

### Mode 3: Development Mode (Auto-reload)

```bash
npm run dev
```

**What happens:**
- Starts with nodemon
- Auto-restarts on file changes
- Great for development
- Watches for code changes

**Use when:**
- Developing new features
- Debugging scrapers
- Testing changes

### Mode 4: Scrape Only (No Email)

```bash
npm run scrape
```

**What happens:**
- Runs scraper only
- Saves to database
- Does NOT generate reports
- Does NOT send emails

**Use when:**
- Populating database
- Testing scrapers
- Quick data collection

## Cron Schedule Examples

Edit `CRON_SCHEDULE` in `.env`:

### Daily Schedules

```env
# Every day at 9:00 AM
CRON_SCHEDULE=0 9 * * *

# Every day at midnight
CRON_SCHEDULE=0 0 * * *

# Every day at 6:00 PM
CRON_SCHEDULE=0 18 * * *
```

### Multiple Times Per Day

```env
# Twice daily: 9 AM and 5 PM
CRON_SCHEDULE=0 9,17 * * *

# Every 6 hours
CRON_SCHEDULE=0 */6 * * *

# Every 4 hours
CRON_SCHEDULE=0 */4 * * *

# Three times: 8 AM, 1 PM, 6 PM
CRON_SCHEDULE=0 8,13,18 * * *
```

### Weekly Schedules

```env
# Every Monday at 9 AM
CRON_SCHEDULE=0 9 * * 1

# Every Friday at 5 PM
CRON_SCHEDULE=0 17 * * 5

# Monday and Thursday at 10 AM
CRON_SCHEDULE=0 10 * * 1,4
```

### Monthly Schedules

```env
# First day of month at 9 AM
CRON_SCHEDULE=0 9 1 * *

# Last day of month at 11 PM
CRON_SCHEDULE=0 23 28-31 * *

# 15th of every month at noon
CRON_SCHEDULE=0 12 15 * *
```

### Advanced Schedules

```env
# Every 30 minutes
CRON_SCHEDULE=*/30 * * * *

# Every hour at :15 past
CRON_SCHEDULE=15 * * * *

# Weekdays only at 9 AM
CRON_SCHEDULE=0 9 * * 1-5

# Weekends at 10 AM
CRON_SCHEDULE=0 10 * * 0,6
```

## MongoDB Connection Examples

### Local MongoDB

```env
# Default local connection
MONGODB_URI=mongodb://localhost:27017/hackathon-reminder

# Custom port
MONGODB_URI=mongodb://localhost:27018/hackathon-reminder

# With authentication
MONGODB_URI=mongodb://username:password@localhost:27017/hackathon-reminder
```

### MongoDB Atlas (Cloud)

```env
# Standard connection
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/hackathon-reminder

# With options
MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/hackathon-reminder?retryWrites=true&w=majority
```

### MongoDB Replica Set

```env
MONGODB_URI=mongodb://host1:27017,host2:27017,host3:27017/hackathon-reminder?replicaSet=rs0
```

## Email Provider Examples

### Gmail (Recommended)

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Getting Gmail App Password:**
1. Enable 2-Factor Authentication
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and your device
4. Copy the 16-character password
5. Use it in `EMAIL_PASS` (with or without spaces)

### Outlook/Hotmail

```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
```

### Yahoo Mail

```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
EMAIL_USER=your-email@yahoo.com
EMAIL_PASS=your-app-password
```

### Custom SMTP

```env
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_USER=your-username
EMAIL_PASS=your-password
```

## Advanced Usage

### Running with PM2 (Production)

```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start src/index.js --name hackathon-reminder

# View logs
pm2 logs hackathon-reminder

# Monitor
pm2 monit

# Stop
pm2 stop hackathon-reminder

# Restart
pm2 restart hackathon-reminder

# Delete
pm2 delete hackathon-reminder

# Auto-start on system reboot
pm2 startup
pm2 save
```

### Running in Docker

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    build: .
    env_file:
      - .env
    depends_on:
      - mongo
    restart: unless-stopped
  
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

Run:

```bash
# Start
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop
docker-compose down
```

### Running as Linux Service

Create `/etc/systemd/system/hackathon-reminder.service`:

```ini
[Unit]
Description=Hackathon Reminder Service
After=network.target

[Service]
Type=simple
User=youruser
WorkingDirectory=/path/to/hackathon-reminder
ExecStart=/usr/bin/node src/index.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Commands:

```bash
# Reload systemd
sudo systemctl daemon-reload

# Enable service
sudo systemctl enable hackathon-reminder

# Start service
sudo systemctl start hackathon-reminder

# Check status
sudo systemctl status hackathon-reminder

# View logs
sudo journalctl -u hackathon-reminder -f
```

## Database Operations

### Using MongoDB Shell

```bash
# Connect to MongoDB
mongosh

# or for older versions
mongo

# Switch to database
use hackathon-reminder

# View all hackathons
db.hackathons.find()

# Count total hackathons
db.hackathons.countDocuments()

# Find active hackathons
db.hackathons.find({ status: "upcoming" })

# Find by company
db.hackathons.find({ company: "Google" })

# Find recent (last 7 days)
db.hackathons.find({
  scrapedDate: {
    $gte: new Date(Date.now() - 7*24*60*60*1000)
  }
})

# Delete old hackathons (older than 6 months)
db.hackathons.deleteMany({
  scrapedDate: {
    $lt: new Date(Date.now() - 180*24*60*60*1000)
  },
  status: "completed"
})

# View companies
db.companies.find()

# Companies with successful scrapes
db.companies.find({ scrapeStatus: "success" })

# Export data
mongoexport --db hackathon-reminder --collection hackathons --out hackathons.json

# Import data
mongoimport --db hackathon-reminder --collection hackathons --file hackathons.json
```

## Customization Examples

### Add New Company

Edit `src/data/companies.js`:

```javascript
{
  name: 'Your Company',
  website: 'https://company.com',
  hackathonPage: 'https://company.com/hackathons'
}
```

Restart the application to apply changes.

### Change Report Filename

Edit `src/reports/excel-generator.js`:

```javascript
const filename = `my-custom-report-${timestamp}.xlsx`;
```

### Add More Recipients

Edit `src/reports/email-sender.js`:

```javascript
to: 'email1@example.com, email2@example.com, email3@example.com'
```

Or use environment variable:

```env
RECIPIENT_EMAIL=email1@example.com,email2@example.com
```

## Troubleshooting Commands

### Check MongoDB Connection

```bash
node -e "require('./src/config/database')().then(() => console.log('✓ MongoDB Connected')).catch(err => console.log('✗ Error:', err.message))"
```

### Test Email Configuration

Create `test-email.js`:

```javascript
require('dotenv').config();
const EmailSender = require('./src/reports/email-sender');

async function test() {
  const sender = new EmailSender();
  const verified = await sender.verifyConnection();
  console.log(verified ? '✓ Email OK' : '✗ Email Failed');
  process.exit(0);
}

test();
```

Run: `node test-email.js`

### Check Environment Variables

```bash
node -e "require('dotenv').config(); console.log(process.env.MONGODB_URI)"
```

### View Recent Logs

```bash
# If using PM2
pm2 logs hackathon-reminder --lines 100

# If running directly
npm start 2>&1 | tee app.log
```

## Maintenance Tasks

### Weekly Tasks

```bash
# Check scraping success rate
mongosh hackathon-reminder --eval "db.companies.aggregate([
  { $group: { _id: '$scrapeStatus', count: { $sum: 1 } } }
])"

# View new hackathons this week
mongosh hackathon-reminder --eval "db.hackathons.find({
  scrapedDate: { \$gte: new Date(Date.now() - 7*24*60*60*1000) }
}).count()"
```

### Monthly Tasks

```bash
# Backup database
mongodump --db hackathon-reminder --out ./backup-$(date +%Y%m%d)

# Clean old completed hackathons
mongosh hackathon-reminder --eval "db.hackathons.deleteMany({
  status: 'completed',
  endDate: { \$lt: new Date(Date.now() - 180*24*60*60*1000) }
})"
```

## Performance Optimization

### Reduce Scraping Scope

Edit `src/scraper/index.js` to limit companies:

```javascript
// Only scrape first 20 companies
for (let i = 0; i < Math.min(companies.length, 20); i += batchSize) {
  // ...
}
```

### Increase Batch Size

```javascript
const batchSize = 10;  // Default is 5
```

### Adjust Delays

```javascript
await this.delay(1000);  // Reduce from 2000ms to 1000ms
```

---

**For more information, see:**
- `README.md` - Full documentation
- `SETUP.md` - Setup guide
- `QUICKSTART.md` - Quick start
- `FEATURES.md` - Feature list
- `PROJECT_STRUCTURE.md` - Code organization
