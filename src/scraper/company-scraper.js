const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Generic company website scraper
 * Searches for hackathon-related keywords on company pages
 */
class CompanyScraper {
  constructor() {
    this.hackathonKeywords = [
      'hackathon', 'hack', 'coding challenge', 'developer challenge',
      'innovation challenge', 'code competition', 'tech challenge'
    ];
  }

  async scrapeCompany(company) {
    try {
      console.log(`Scraping ${company.name}...`);
      
      const url = company.hackathonPage || company.careerPage || company.website;
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });

      const $ = cheerio.load(response.data);
      const hackathons = [];

      // Search for hackathon mentions
      $('a').each((index, element) => {
        const $elem = $(element);
        const text = $elem.text().toLowerCase();
        const href = $elem.attr('href');

        // Check if link text contains hackathon keywords
        const hasKeyword = this.hackathonKeywords.some(keyword => 
          text.includes(keyword)
        );

        if (hasKeyword && href) {
          const fullUrl = this.normalizeUrl(href, company.website);
          
          hackathons.push({
            title: $elem.text().trim() || `${company.name} Hackathon`,
            company: company.name,
            registrationUrl: fullUrl,
            detailsUrl: fullUrl,
            description: this.extractNearbyText($, element),
            location: 'TBD',
            status: 'upcoming',
            tags: [company.name.toLowerCase()],
            source: company.name
          });
        }
      });

      // Remove duplicates based on URL
      const uniqueHackathons = this.removeDuplicates(hackathons);
      
      console.log(`Found ${uniqueHackathons.length} potential hackathons for ${company.name}`);
      return uniqueHackathons;
    } catch (error) {
      console.error(`Error scraping ${company.name}:`, error.message);
      return [];
    }
  }

  normalizeUrl(href, baseUrl) {
    if (href.startsWith('http')) {
      return href;
    }
    
    try {
      const base = new URL(baseUrl);
      if (href.startsWith('/')) {
        return `${base.protocol}//${base.host}${href}`;
      } else {
        return `${base.protocol}//${base.host}/${href}`;
      }
    } catch (error) {
      return href;
    }
  }

  extractNearbyText($, element) {
    // Get text from parent or sibling elements
    const parent = $(element).parent();
    const text = parent.text().trim().substring(0, 200);
    return text || 'No description available';
  }

  removeDuplicates(hackathons) {
    const seen = new Set();
    return hackathons.filter(h => {
      if (seen.has(h.registrationUrl)) {
        return false;
      }
      seen.add(h.registrationUrl);
      return true;
    });
  }
}

module.exports = CompanyScraper;
