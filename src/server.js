const express = require('express');
const CronScheduler = require('./scheduler/cron-job');

class APIServer {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.scheduler = new CronScheduler();
    this.isRunning = false;
    
    this.setupMiddleware();
    this.setupRoutes();
  }

  setupMiddleware() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  setupRoutes() {
    // Health check
    this.app.get('/', (req, res) => {
      res.json({
        status: 'running',
        message: 'Hackathon Reminder API Server',
        endpoints: {
          health: 'GET /',
          trigger: 'POST /api/trigger',
          status: 'GET /api/status'
        }
      });
    });

    // Trigger scraping manually
    this.app.post('/api/trigger', async (req, res) => {
      if (this.isRunning) {
        return res.status(429).json({
          success: false,
          message: 'Scraping job is already running. Please wait for it to complete.'
        });
      }

      try {
        this.isRunning = true;
        
        res.json({
          success: true,
          message: 'Scraping job started. Check logs for progress.',
          startTime: new Date().toISOString()
        });

        // Run in background
        const result = await this.scheduler.runDailyJob();
        
        this.isRunning = false;
        console.log('Manual trigger completed:', result);
      } catch (error) {
        this.isRunning = false;
        console.error('Manual trigger failed:', error);
      }
    });

    // Get job status
    this.app.get('/api/status', (req, res) => {
      res.json({
        isRunning: this.isRunning,
        cronSchedule: process.env.CRON_SCHEDULE || '0 9 * * *',
        timestamp: new Date().toISOString()
      });
    });

    // Test endpoint (simple ping)
    this.app.get('/api/ping', (req, res) => {
      res.json({
        success: true,
        message: 'pong',
        timestamp: new Date().toISOString()
      });
    });
  }

  start() {
    this.app.listen(this.port, () => {
      console.log('\n╔════════════════════════════════════════════════════════════╗');
      console.log('║           HACKATHON REMINDER - API SERVER                  ║');
      console.log('╚════════════════════════════════════════════════════════════╝\n');
      console.log(`🚀 Server running on: http://localhost:${this.port}`);
      console.log(`\n📡 API Endpoints:`);
      console.log(`   GET  /                  - API info`);
      console.log(`   POST /api/trigger       - Trigger scraping job manually`);
      console.log(`   GET  /api/status        - Check job status`);
      console.log(`   GET  /api/ping          - Health check`);
      console.log(`\n📅 Cron Schedule: ${process.env.CRON_SCHEDULE || '0 9 * * *'}`);
      console.log(`\n💡 Test it:`);
      console.log(`   curl -X POST http://localhost:${this.port}/api/trigger\n`);
    });

    // Start cron scheduler as well
    this.scheduler.start();
  }
}

module.exports = APIServer;
