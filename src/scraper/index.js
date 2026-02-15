const Hackathon = require('../models/Hackathon');
const Company = require('../models/Company');
const companiesData = require('../data/companies');
const DevpostScraper = require('./devpost-scraper');
const MLHScraper = require('./mlh-scraper');
const CompanyScraper = require('./company-scraper');

class HackathonScraper {
  constructor() {
    this.devpostScraper = new DevpostScraper();
    this.mlhScraper = new MLHScraper();
    this.companyScraper = new CompanyScraper();
  }

  async initializeCompanies() {
    console.log('Initializing companies in database...');
    
    for (const companyData of companiesData) {
      try {
        await Company.findOneAndUpdate(
          { name: companyData.name },
          {
            ...companyData,
            isActive: true
          },
          { upsert: true, new: true }
        );
      } catch (error) {
        console.error(`Error initializing company ${companyData.name}:`, error.message);
      }
    }
    
    console.log(`Initialized ${companiesData.length} companies`);
  }

  async scrapeAll() {
    console.log('\n========== Starting Hackathon Scraping ==========\n');
    const startTime = Date.now();
    
    let allHackathons = [];
    let stats = {
      total: 0,
      new: 0,
      updated: 0,
      failed: 0
    };

    try {
      // 1. Scrape from Devpost
      const devpostHackathons = await this.devpostScraper.scrapeHackathons();
      allHackathons = allHackathons.concat(devpostHackathons);

      // 2. Scrape from MLH
      const mlhHackathons = await this.mlhScraper.scrapeHackathons();
      allHackathons = allHackathons.concat(mlhHackathons);

      // 3. Scrape from company websites
      const companies = await Company.find({ isActive: true });
      
      // Limit concurrent requests to avoid overwhelming servers
      const batchSize = 5;
      for (let i = 0; i < Math.min(companies.length, 50); i += batchSize) {
        const batch = companies.slice(i, i + batchSize);
        const batchPromises = batch.map(company => 
          this.companyScraper.scrapeCompany(company)
            .then(hackathons => {
              // Update company scrape status
              company.lastScraped = new Date();
              company.scrapeStatus = 'success';
              return company.save().then(() => hackathons);
            })
            .catch(error => {
              company.scrapeStatus = 'failed';
              company.save();
              console.error(`Failed to scrape ${company.name}`);
              return [];
            })
        );

        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(hackathons => {
          allHackathons = allHackathons.concat(hackathons);
        });

        // Add delay between batches
        if (i + batchSize < companies.length) {
          await this.delay(2000);
        }
      }

      // 4. Save to database (preventing duplicates)
      stats = await this.saveHackathons(allHackathons);

    } catch (error) {
      console.error('Error during scraping:', error);
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('\n========== Scraping Complete ==========');
    console.log(`Duration: ${duration}s`);
    console.log(`Total found: ${allHackathons.length}`);
    console.log(`New entries: ${stats.new}`);
    console.log(`Updated: ${stats.updated}`);
    console.log(`Failed: ${stats.failed}`);
    console.log('=====================================\n');

    return stats;
  }

  async saveHackathons(hackathons) {
    const stats = { total: 0, new: 0, updated: 0, failed: 0 };

    for (const hackathonData of hackathons) {
      try {
        stats.total++;

        // Check if hackathon already exists (by registration URL)
        const existing = await Hackathon.findOne({ 
          registrationUrl: hackathonData.registrationUrl 
        });

        if (existing) {
          // Update existing hackathon
          Object.assign(existing, {
            ...hackathonData,
            lastUpdated: new Date(),
            scrapedDate: new Date()
          });
          await existing.save();
          stats.updated++;
          console.log(`Updated: ${hackathonData.title}`);
        } else {
          // Create new hackathon
          const newHackathon = new Hackathon({
            ...hackathonData,
            scrapedDate: new Date()
          });
          await newHackathon.save();
          stats.new++;
          console.log(`New: ${hackathonData.title}`);
        }
      } catch (error) {
        stats.failed++;
        console.error(`Error saving hackathon "${hackathonData.title}":`, error.message);
      }
    }

    return stats;
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = HackathonScraper;
