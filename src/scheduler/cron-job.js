const cron = require('node-cron');
const HackathonScraper = require('../scraper');
const ExcelGenerator = require('../reports/excel-generator');
const EmailSender = require('../reports/email-sender');
const Hackathon = require('../models/Hackathon');

class CronScheduler {
  constructor() {
    this.scraper = new HackathonScraper();
    this.excelGenerator = new ExcelGenerator();
    this.emailSender = new EmailSender();
    this.cronSchedule = process.env.CRON_SCHEDULE || '0 9 * * *'; // Default: 9 AM daily
  }

  async runDailyJob() {
    console.log('\n' + '='.repeat(60));
    console.log('🤖 DAILY HACKATHON JOB STARTED');
    console.log('Time:', new Date().toLocaleString());
    console.log('='.repeat(60) + '\n');

    try {
      // Step 1: Initialize companies (first time or updates)
      await this.scraper.initializeCompanies();

      // Step 2: Scrape all sources
      const stats = await this.scraper.scrapeAll();

      // Step 3: Get all active hackathons from database
      const allHackathons = await Hackathon.find({ isActive: true })
        .sort({ scrapedDate: -1 })
        .lean();

      console.log(`\nTotal hackathons in database: ${allHackathons.length}`);

      // Step 4: Generate Excel report
      console.log('\nGenerating Excel report...');
      const reportPath = await this.excelGenerator.generateReport(allHackathons, stats);

      // Step 5: Send email with report
      console.log('\nSending email report...');
      await this.emailSender.sendReport(reportPath, stats);

      console.log('\n' + '='.repeat(60));
      console.log('✅ DAILY HACKATHON JOB COMPLETED SUCCESSFULLY');
      console.log('='.repeat(60) + '\n');

      return { success: true, stats, reportPath };
    } catch (error) {
      console.error('\n' + '='.repeat(60));
      console.error('❌ DAILY HACKATHON JOB FAILED');
      console.error('Error:', error.message);
      console.error('='.repeat(60) + '\n');
      
      return { success: false, error: error.message };
    }
  }

  start() {
    console.log(`\n📅 Cron job scheduled: ${this.cronSchedule}`);
    console.log('Next run will occur at the scheduled time.\n');

    // Validate cron expression
    if (!cron.validate(this.cronSchedule)) {
      throw new Error(`Invalid cron schedule: ${this.cronSchedule}`);
    }

    // Schedule the job
    const task = cron.schedule(this.cronSchedule, async () => {
      await this.runDailyJob();
    });

    console.log('✅ Cron scheduler started successfully');
    console.log('Press Ctrl+C to stop\n');

    return task;
  }

  // Run job immediately (for testing)
  async runNow() {
    console.log('Running job immediately...\n');
    return await this.runDailyJob();
  }
}

module.exports = CronScheduler;
