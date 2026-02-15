# 🚀 Quick Start Guide

Get the Hackathon Reminder System up and running in 5 minutes!

## Prerequisites

- ✅ Node.js v14+ installed
- ✅ MongoDB running (local or Atlas)
- ✅ Gmail account (for email reports)

## Installation (3 steps)

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Configure Environment

```bash
# Copy the template
cp env.template .env

# Edit the .env file with your details
nano .env  # or use any text editor
```

**Required settings:**

```env
MONGODB_URI=mongodb://localhost:27017/hackathon-reminder
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
RECIPIENT_EMAIL=where-to-receive-reports@gmail.com
```

**Get Gmail App Password:**
1. Go to https://myaccount.google.com/apppasswords
2. Enable 2FA if not already enabled
3. Create App Password for "Mail"
4. Copy the 16-character password to `EMAIL_PASS`

### 3️⃣ Run It!

**Test run (immediate execution):**
```bash
npm start -- --now
```

This will:
- ✅ Scrape hackathons from Devpost, MLH, and 50+ companies
- ✅ Save to MongoDB (no duplicates)
- ✅ Generate Excel report in `reports/` folder
- ✅ Email you the report

**Start scheduled cron job:**
```bash
npm start
```

Now it will run automatically every day at 9 AM!

## What You Get

After running, check:

1. **Console Output** - See scraping progress
2. **MongoDB** - Hackathons stored in database
3. **`reports/` folder** - Excel file with all hackathons
4. **Your Email** - Daily report with Excel attachment

## Excel Report Contains

- 📊 **Summary Sheet** - Statistics and overview
- 🚀 **Active Hackathons** - Currently open for registration
- 📋 **All Hackathons** - Complete database
- 🏢 **By Company** - Company-wise breakdown

Each entry includes:
- Title, Company, Status
- Registration URL (clickable)
- Dates and deadlines
- Prizes, location, description
- Tags and last updated

## Customization

### Change Schedule

Edit `.env`:
```env
CRON_SCHEDULE=0 9 * * *    # Daily at 9 AM
CRON_SCHEDULE=0 0 * * *    # Daily at midnight
CRON_SCHEDULE=0 9,17 * * * # Twice daily (9 AM & 5 PM)
```

### Add More Companies

Edit `src/data/companies.js`:
```javascript
{ 
  name: 'Your Company', 
  website: 'https://example.com',
  hackathonPage: 'https://example.com/hackathons' 
}
```

## Troubleshooting

### Can't connect to MongoDB?

```bash
# Check if MongoDB is running
mongosh  # or: mongo

# Start MongoDB (macOS)
brew services start mongodb-community

# Or use MongoDB Atlas (cloud - free tier)
# https://www.mongodb.com/cloud/atlas
```

### Email not working?

- ✅ Use App Password, not regular password
- ✅ Enable 2FA first
- ✅ Check EMAIL_USER and EMAIL_PASS in `.env`

### Want to see what it does first?

Run with `--now` flag to execute immediately:
```bash
npm start -- --now
```

Check the `reports/` folder for the generated Excel file.

## Production Deployment

### Using PM2 (recommended)

```bash
npm install -g pm2
pm2 start src/index.js --name hackathon-reminder
pm2 save
pm2 startup
```

### Using Docker

```bash
docker-compose up -d
```

## Commands Reference

```bash
npm start              # Start scheduled cron job
npm start -- --now     # Run immediately (test mode)
npm run dev            # Development mode with auto-reload
npm run scrape         # Run scraper only (no email)
```

## File Structure

```
hackathon-reminder/
├── src/
│   ├── scraper/       # Web scrapers
│   ├── models/        # MongoDB schemas
│   ├── reports/       # Excel & email
│   └── scheduler/     # Cron jobs
├── reports/           # Generated Excel files
├── .env               # Your configuration
└── package.json
```

## Need Help?

1. Read `SETUP.md` for detailed setup
2. Check `README.md` for full documentation
3. Verify `.env` file is configured correctly
4. Ensure MongoDB is running

## What's Next?

- ✅ Customize the companies list
- ✅ Adjust scraping schedule
- ✅ Modify Excel report format
- ✅ Deploy to production server
- ✅ Set up monitoring

**You're all set! The system will now automatically track hackathons daily.** 🎉

---

For detailed documentation, see:
- `README.md` - Full documentation
- `SETUP.md` - Detailed setup guide
