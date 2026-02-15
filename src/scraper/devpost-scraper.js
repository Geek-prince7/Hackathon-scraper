const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Scrape hackathons from Devpost (one of the largest hackathon platforms)
 */
class DevpostScraper {
  constructor() {
    this.baseUrl = 'https://devpost.com/hackathons';
  }

  async scrapeHackathons() {
    try {
      console.log('Scraping Devpost for hackathons...');
      const response = await axios.get(this.baseUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      const hackathons = [];

      $('.hackathon-tile').each((index, element) => {
        const $elem = $(element);
        
        const title = $elem.find('.hackathon-title').text().trim();
        const url = $elem.find('a').attr('href');
        const company = this.extractCompany(title);
        const dates = $elem.find('.hackathon-date').text().trim();
        const location = $elem.find('.hackathon-location').text().trim();
        const prizes = $elem.find('.prize-amount').text().trim();
        
        if (title && url) {
          hackathons.push({
            title,
            company,
            registrationUrl: url.startsWith('http') ? url : `https://devpost.com${url}`,
            detailsUrl: url.startsWith('http') ? url : `https://devpost.com${url}`,
            description: dates,
            prizes,
            location: location || 'Online',
            status: this.determineStatus(dates),
            tags: ['devpost'],
            source: 'Devpost'
          });
        }
      });

      console.log(`Found ${hackathons.length} hackathons on Devpost`);
      return hackathons;
    } catch (error) {
      console.error('Error scraping Devpost:', error.message);
      return [];
    }
  }

  extractCompany(title) {
    // Try to extract company name from title
    const commonWords = ['hackathon', 'hack', 'challenge', 'contest', '2024', '2025', '2026'];
    const words = title.split(' ');
    
    for (let word of words) {
      const cleanWord = word.replace(/[^a-zA-Z]/g, '');
      if (cleanWord.length > 2 && !commonWords.some(cw => cleanWord.toLowerCase().includes(cw))) {
        return cleanWord;
      }
    }
    
    return 'Unknown';
  }

  determineStatus(dateString) {
    const now = new Date();
    
    if (dateString.toLowerCase().includes('open')) {
      return 'upcoming';
    } else if (dateString.toLowerCase().includes('closed')) {
      return 'registration_closed';
    } else if (dateString.toLowerCase().includes('ended')) {
      return 'completed';
    }
    
    return 'upcoming';
  }
}

module.exports = DevpostScraper;
