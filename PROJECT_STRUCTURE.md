# Project Structure

```
hackathon-reminder/
│
├── 📄 package.json              # Dependencies and scripts
├── 📄 .env                      # Environment configuration (DO NOT COMMIT)
├── 📄 env.template              # Template for .env file
├── 📄 .gitignore                # Git ignore rules
├── 📄 README.md                 # Main documentation
├── 📄 QUICKSTART.md             # Quick start guide (5 min setup)
├── 📄 SETUP.md                  # Detailed setup guide
├── 📄 PROJECT_STRUCTURE.md      # This file
├── 🔧 setup.sh                  # Automated setup script
│
├── 📁 src/                      # Source code
│   │
│   ├── 📄 index.js              # Main application entry point
│   │
│   ├── 📁 config/               # Configuration files
│   │   └── database.js          # MongoDB connection setup
│   │
│   ├── 📁 models/               # MongoDB schemas
│   │   ├── Hackathon.js         # Hackathon data model
│   │   └── Company.js           # Company data model
│   │
│   ├── 📁 data/                 # Static data
│   │   └── companies.js         # List of 50+ companies to track
│   │
│   ├── 📁 scraper/              # Web scraping modules
│   │   ├── index.js             # Main scraper orchestrator
│   │   ├── devpost-scraper.js   # Scrapes Devpost hackathons
│   │   ├── mlh-scraper.js       # Scrapes MLH hackathons
│   │   └── company-scraper.js   # Generic company website scraper
│   │
│   ├── 📁 reports/              # Report generation
│   │   ├── excel-generator.js   # Excel report creation
│   │   └── email-sender.js      # Email delivery service
│   │
│   └── 📁 scheduler/            # Task scheduling
│       └── cron-job.js          # Cron job manager
│
└── 📁 reports/                  # Generated Excel reports (created at runtime)
    └── hackathon-report-YYYY-MM-DD.xlsx
```

## File Descriptions

### Root Files

| File | Purpose |
|------|---------|
| `package.json` | Lists all npm dependencies and defines run scripts |
| `.env` | Contains sensitive configuration (MongoDB URI, email credentials) |
| `env.template` | Template for creating your `.env` file |
| `.gitignore` | Prevents committing sensitive files to git |
| `setup.sh` | Automated setup script for quick installation |

### Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Comprehensive project documentation |
| `QUICKSTART.md` | 5-minute quick start guide |
| `SETUP.md` | Detailed setup instructions |
| `PROJECT_STRUCTURE.md` | This file - explains project organization |

### Source Code (`src/`)

#### Main Entry Point

**`src/index.js`**
- Application entry point
- Connects to MongoDB
- Initializes cron scheduler
- Handles command-line arguments (`--now` flag)

#### Configuration (`src/config/`)

**`src/config/database.js`**
- MongoDB connection management
- Connection error handling
- Database configuration

#### Data Models (`src/models/`)

**`src/models/Hackathon.js`**
- MongoDB schema for hackathon data
- Fields: title, company, URLs, dates, prizes, etc.
- Indexes for efficient querying
- Duplicate prevention via unique URL

**`src/models/Company.js`**
- MongoDB schema for company data
- Tracks scraping status and last scraped time

#### Static Data (`src/data/`)

**`src/data/companies.js`**
- Array of 50+ companies to track
- Each entry: name, website, hackathon page URL
- Easily extensible - add more companies here

#### Scraping Modules (`src/scraper/`)

**`src/scraper/index.js`**
- Orchestrates all scraping activities
- Coordinates multiple scrapers
- Prevents duplicates
- Saves data to MongoDB
- Returns statistics

**`src/scraper/devpost-scraper.js`**
- Scrapes hackathons from Devpost.com
- Parses HTML using Cheerio
- Extracts: title, dates, prizes, location

**`src/scraper/mlh-scraper.js`**
- Scrapes Major League Hacking events
- Official MLH hackathon listings

**`src/scraper/company-scraper.js`**
- Generic scraper for company websites
- Searches for hackathon keywords
- Extracts relevant links and descriptions

#### Report Generation (`src/reports/`)

**`src/reports/excel-generator.js`**
- Creates Excel files using ExcelJS
- Multiple sheets: Summary, Active, All, By Company
- Professional formatting with colors and borders
- Clickable URLs in cells

**`src/reports/email-sender.js`**
- Sends emails using Nodemailer
- Attaches Excel reports
- Beautiful HTML email templates
- Gmail App Password support

#### Task Scheduling (`src/scheduler/`)

**`src/scheduler/cron-job.js`**
- Manages cron scheduling
- Daily job execution
- Coordinates scraping → database → report → email
- Supports immediate execution for testing

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     DAILY CRON JOB                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  1. INITIALIZE COMPANIES                                     │
│     - Load company list from data/companies.js              │
│     - Insert/update in MongoDB                              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  2. SCRAPE HACKATHONS                                       │
│     ┌───────────────┐  ┌───────────────┐  ┌──────────────┐ │
│     │   Devpost     │  │      MLH      │  │  Companies   │ │
│     │   Scraper     │  │    Scraper    │  │   Scraper    │ │
│     └───────────────┘  └───────────────┘  └──────────────┘ │
│              │                  │                  │         │
│              └──────────────────┴──────────────────┘         │
│                            │                                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  3. SAVE TO MONGODB                                         │
│     - Check for duplicates (by URL)                         │
│     - Insert new hackathons                                 │
│     - Update existing ones                                  │
│     - Return statistics (new, updated, failed)              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  4. GENERATE EXCEL REPORT                                   │
│     - Query all active hackathons from DB                   │
│     - Create multi-sheet Excel file                         │
│     - Format and style data                                 │
│     - Save to reports/ folder                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  5. SEND EMAIL REPORT                                       │
│     - Create HTML email with statistics                     │
│     - Attach Excel file                                     │
│     - Send via SMTP (Gmail)                                 │
│     - Log success/failure                                   │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema

### Hackathon Collection

```javascript
{
  _id: ObjectId,
  title: "Google Code Jam 2026",
  company: "Google",
  description: "Global coding competition",
  registrationUrl: "https://...",  // UNIQUE - prevents duplicates
  detailsUrl: "https://...",
  startDate: Date,
  endDate: Date,
  registrationDeadline: Date,
  prizes: "$100,000 in prizes",
  location: "Online",
  tags: ["google", "competitive-programming"],
  status: "upcoming",  // upcoming | ongoing | completed | registration_closed
  scrapedDate: Date,
  lastUpdated: Date,
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

### Company Collection

```javascript
{
  _id: ObjectId,
  name: "Google",
  website: "https://www.google.com",
  careerPage: "https://careers.google.com",
  hackathonPage: "https://developers.google.com",
  isActive: true,
  lastScraped: Date,
  scrapeStatus: "success",  // pending | success | failed
  createdAt: Date,
  updatedAt: Date
}
```

## npm Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start application with cron scheduler |
| `npm start -- --now` | Run scraping job immediately (test mode) |
| `npm run dev` | Development mode with auto-reload |
| `npm run scrape` | Run scraper only (no email) |

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/hackathon-reminder` |
| `EMAIL_HOST` | SMTP server hostname | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP server port | `587` |
| `EMAIL_USER` | Email account username | `your-email@gmail.com` |
| `EMAIL_PASS` | Email account password | App Password for Gmail |
| `RECIPIENT_EMAIL` | Where to send reports | `recipient@example.com` |
| `CRON_SCHEDULE` | Cron schedule expression | `0 9 * * *` (daily at 9 AM) |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `REPORT_PATH` | Where to save Excel files | `./reports` |

## Key Features

### 1. Duplicate Prevention
- Uses unique `registrationUrl` in MongoDB schema
- Prevents same hackathon from being added multiple times
- Updates existing entries instead of creating duplicates

### 2. Multi-Source Scraping
- **Devpost**: Large hackathon platform
- **MLH**: Official collegiate hackathons
- **Company Websites**: Direct from 50+ tech companies

### 3. Intelligent Scraping
- Rate limiting (delays between requests)
- Batch processing (5 companies at a time)
- Error handling (continues on failure)
- Status tracking per company

### 4. Comprehensive Reports
- Multiple Excel sheets for different views
- Professional formatting and styling
- Clickable URLs
- Auto-filters for easy sorting
- Statistics and summaries

### 5. Automated Scheduling
- Flexible cron expressions
- Daily, weekly, or custom schedules
- Immediate execution option for testing
- Graceful error handling

## Extending the System

### Add New Scraper

1. Create file: `src/scraper/your-scraper.js`
2. Implement scraping logic
3. Import in `src/scraper/index.js`
4. Add to scraping workflow

### Add New Report Format

1. Create file: `src/reports/pdf-generator.js` (example)
2. Implement generation logic
3. Add to daily job in `src/scheduler/cron-job.js`

### Add New Notification Channel

1. Create file: `src/reports/slack-sender.js` (example)
2. Implement sending logic
3. Add to daily job workflow

## Dependencies

### Production Dependencies

- **axios** - HTTP client for web scraping
- **cheerio** - jQuery-like HTML parsing
- **dotenv** - Environment variable management
- **exceljs** - Excel file generation
- **mongoose** - MongoDB ODM
- **node-cron** - Cron job scheduling
- **nodemailer** - Email sending
- **puppeteer** - Headless browser (for JavaScript-heavy sites)

### Development Dependencies

- **nodemon** - Auto-reload during development

## Best Practices

1. **Never commit `.env`** - Contains sensitive credentials
2. **Test with `--now` flag** - Before relying on cron schedule
3. **Monitor MongoDB size** - Clean old hackathons periodically
4. **Use App Passwords** - For Gmail (not regular password)
5. **Respect robots.txt** - Ethical web scraping
6. **Add delays** - Between requests to avoid overloading servers

## Troubleshooting

See `SETUP.md` for common issues and solutions.

## License

ISC - Free to use and modify
