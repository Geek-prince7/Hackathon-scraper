# Hackathon Reminder System

A Node.js application that automatically scrapes hackathon data from multiple sources, stores it in MongoDB, and generates daily Excel reports with email notifications.

## 🚀 Features

- **Multi-Source Scraping**: Scrapes from Devpost, MLH, and 50+ top tech company websites
- **Smart Duplicate Detection**: Prevents duplicate entries using unique URLs
- **MongoDB Storage**: Robust database with indexed queries for performance
- **Automated Cron Jobs**: Configurable daily scraping schedule
- **Excel Reports**: Comprehensive reports with multiple sheets (summary, active hackathons, company-wise)
- **Email Notifications**: Daily report delivery with attachment
- **100+ Companies**: Tracks hackathons from Google, Microsoft, Amazon, and many more

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Email account for sending reports (Gmail recommended)

## 🛠️ Installation

1. **Clone or navigate to the project directory**

```bash
cd hackathon-reminder
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up MongoDB**

   - Install MongoDB locally, or
   - Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

4. **Configure environment variables**

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/hackathon-reminder

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RECIPIENT_EMAIL=recipient@example.com

# Cron Schedule (cron format)
CRON_SCHEDULE=0 9 * * *  # Daily at 9 AM

# Application Settings
NODE_ENV=production
REPORT_PATH=./reports
```

### 📧 Email Setup (Gmail)

1. Enable 2-factor authentication on your Google account
2. Generate an App Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

## 🎯 Usage

### Run Once (Test Mode)

Run the scraper immediately without waiting for cron schedule:

```bash
npm start -- --now
```

or

```bash
node src/index.js --now
```

### Run with Cron Schedule

Start the application with scheduled daily jobs:

```bash
npm start
```

The cron job will run based on your `CRON_SCHEDULE` setting.

### Development Mode

Run with auto-reload on file changes:

```bash
npm run dev
```

### Manual Scraping

Run only the scraper (no email):

```bash
npm run scrape
```

## 📊 Cron Schedule Examples

The `CRON_SCHEDULE` uses standard cron format: `minute hour day month weekday`

```bash
0 9 * * *       # Daily at 9:00 AM
0 0 * * *       # Daily at midnight
0 9 * * 1       # Every Monday at 9:00 AM
0 9,17 * * *    # Daily at 9:00 AM and 5:00 PM
*/30 * * * *    # Every 30 minutes
0 9 1 * *       # First day of every month at 9:00 AM
```

## 📁 Project Structure

```
hackathon-reminder/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── Hackathon.js         # Hackathon schema
│   │   └── Company.js           # Company schema
│   ├── data/
│   │   └── companies.js         # List of 50+ companies
│   ├── scraper/
│   │   ├── index.js             # Main scraper orchestrator
│   │   ├── devpost-scraper.js   # Devpost scraper
│   │   ├── mlh-scraper.js       # MLH scraper
│   │   └── company-scraper.js   # Generic company scraper
│   ├── reports/
│   │   ├── excel-generator.js   # Excel report generation
│   │   └── email-sender.js      # Email delivery
│   ├── scheduler/
│   │   └── cron-job.js          # Cron job manager
│   └── index.js                 # Main application entry
├── reports/                     # Generated Excel files
├── .env                         # Environment configuration
├── .env.example                 # Example environment file
├── package.json
└── README.md
```

## 📈 Excel Report Structure

The generated Excel file contains multiple sheets:

1. **Summary Sheet**
   - Total hackathons found
   - Active/upcoming count
   - New entries today
   - Company statistics

2. **Active Hackathons**
   - Currently open for registration
   - Full details with clickable URLs

3. **All Hackathons**
   - Complete database dump
   - Filterable columns

4. **By Company**
   - Company-wise breakdown
   - Total and active counts

## 🏢 Tracked Companies

The system tracks 50+ top companies including:

- **Tech Giants**: Google, Microsoft, Amazon, Meta, Apple
- **Cloud**: AWS, IBM, Oracle, Salesforce
- **Social**: Twitter, LinkedIn, Slack, Discord
- **Fintech**: PayPal, Stripe, Square, Coinbase
- **E-commerce**: Shopify, Walmart, Target
- **Indian Companies**: TCS, Infosys, Wipro, Flipkart, Paytm
- And many more...

See `src/data/companies.js` for the complete list.

## 🔧 Customization

### Add More Companies

Edit `src/data/companies.js`:

```javascript
{ 
  name: 'CompanyName', 
  website: 'https://company.com',
  hackathonPage: 'https://company.com/hackathons' 
}
```

### Modify Scraping Logic

- **Devpost**: Edit `src/scraper/devpost-scraper.js`
- **MLH**: Edit `src/scraper/mlh-scraper.js`
- **Company websites**: Edit `src/scraper/company-scraper.js`

### Change Report Format

Edit `src/reports/excel-generator.js` to customize Excel sheets and styling.

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
sudo systemctl status mongod  # Linux
brew services list             # macOS

# Start MongoDB
sudo systemctl start mongod    # Linux
brew services start mongodb-community  # macOS
```

### Email Not Sending

- Verify Gmail App Password is correct
- Check 2FA is enabled
- Ensure `EMAIL_USER` and `EMAIL_PASS` are set
- Test email connection: The app will log errors

### Scraping Failures

Some websites may block scrapers. Solutions:
- Add delays between requests (already implemented)
- Use residential proxies (advanced)
- Respect robots.txt
- Some sites may require authentication

## 📝 Notes

- **Rate Limiting**: The scraper includes built-in delays to avoid overwhelming servers
- **Duplicates**: Prevented using unique `registrationUrl` field
- **Privacy**: No personal data is collected, only public hackathon information
- **Ethics**: Respect website terms of service and robots.txt

## 🔒 Security

- Never commit `.env` file to version control
- Keep MongoDB credentials secure
- Use app-specific passwords for email
- Regularly update dependencies

## 📄 License

ISC License - Feel free to use and modify

## 🤝 Contributing

Feel free to:
- Add more data sources
- Improve scraping accuracy
- Enhance report formatting
- Fix bugs

## 📞 Support

For issues or questions:
1. Check existing documentation
2. Review error logs
3. Verify environment configuration
4. Check MongoDB connection

## 🎉 Getting Started

Quick start guide:

```bash
# 1. Install dependencies
npm install

# 2. Configure .env file
cp .env.example .env
# Edit .env with your settings

# 3. Test run
npm start -- --now

# 4. Check the reports/ folder for generated Excel file

# 5. Start scheduled jobs
npm start
```

Happy hackathon tracking! 🚀
