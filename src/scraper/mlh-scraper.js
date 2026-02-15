const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Scrape hackathons from Major League Hacking (MLH)
 */
class MLHScraper {
  constructor() {
    this.baseUrl = 'https://mlh.io/seasons/2026/events';
  }

  async scrapeHackathons() {
    try {
      console.log('Scraping MLH for hackathons...');
      const response = await axios.get(this.baseUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      const hackathons = [];

      $('.event').each((index, element) => {
        const $elem = $(element);
        
        const title = $elem.find('.event-name').text().trim();
        const url = $elem.find('.event-link').attr('href');
        const dateText = $elem.find('.event-date').text().trim();
        const location = $elem.find('.event-location').text().trim();
        const logo = $elem.find('.event-logo').attr('src');
        
        if (title && url) {
          hackathons.push({
            title,
            company: this.extractCompany(title),
            registrationUrl: url,
            detailsUrl: url,
            description: `${dateText} - MLH Official Event`,
            location: location || 'Online',
            status: 'upcoming',
            tags: ['mlh', 'official'],
            source: 'MLH'
          });
        }
      });

      console.log(`Found ${hackathons.length} hackathons on MLH`);
      return hackathons;
    } catch (error) {
      console.error('Error scraping MLH:', error.message);
      return [];
    }
  }

  extractCompany(title) {
    // MLH events usually have format "HackathonName Year"
    const parts = title.split(' ');
    return parts[0] || 'MLH Event';
  }
}

module.exports = MLHScraper;
