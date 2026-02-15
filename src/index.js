require('dotenv').config();
const connectDB = require('./config/database');
const CronScheduler = require('./scheduler/cron-job');
const APIServer = require('./server');

async function main() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Check command line arguments
    const args = process.argv.slice(2);
    
    if (args.includes('--now') || args.includes('-n')) {
      // Run immediately for testing
      console.log('Running job immediately (test mode)...\n');
      const scheduler = new CronScheduler();
      await scheduler.runNow();
      console.log('\nJob completed. Exiting...');
      process.exit(0);
    } else if (args.includes('--server') || args.includes('-s')) {
      // Start API server mode
      const server = new APIServer();
      server.start();

      // Keep the process running
      process.on('SIGINT', () => {
        console.log('\n\n👋 Gracefully shutting down server...');
        process.exit(0);
      });
    } else {
      // Start scheduled cron job (original mode)
      console.log('\n╔════════════════════════════════════════════════════════════╗');
      console.log('║        HACKATHON REMINDER SYSTEM - STARTED                 ║');
      console.log('╚════════════════════════════════════════════════════════════╝\n');
      
      const scheduler = new CronScheduler();
      scheduler.start();

      // Keep the process running
      process.on('SIGINT', () => {
        console.log('\n\n👋 Gracefully shutting down...');
        process.exit(0);
      });
    }
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

// Handle uncaught errors
process.on('unhandledRejection', (error) => {
  console.error('Unhandled Promise Rejection:', error);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

main();
