// Top companies that frequently organize hackathons
const companies = [
  // Tech Giants
  { name: 'Google', website: 'https://www.google.com', hackathonPage: 'https://developers.google.com/community/gdsc' },
  { name: 'Microsoft', website: 'https://www.microsoft.com', hackathonPage: 'https://www.microsoft.com/en-us/garage/events/' },
  { name: 'Amazon', website: 'https://www.amazon.com', hackathonPage: 'https://www.amazon.science/tag/hackathon' },
  { name: 'Meta', website: 'https://www.meta.com', hackathonPage: 'https://developers.facebook.com/community/' },
  { name: 'Apple', website: 'https://www.apple.com', hackathonPage: 'https://developer.apple.com' },
  
  // Cloud & Infrastructure
  { name: 'AWS', website: 'https://aws.amazon.com', hackathonPage: 'https://aws.amazon.com/events/' },
  { name: 'IBM', website: 'https://www.ibm.com', hackathonPage: 'https://developer.ibm.com/callforcode/' },
  { name: 'Oracle', website: 'https://www.oracle.com', hackathonPage: 'https://developer.oracle.com/community/' },
  { name: 'Salesforce', website: 'https://www.salesforce.com', hackathonPage: 'https://developer.salesforce.com' },
  
  // Social & Communication
  { name: 'Twitter', website: 'https://twitter.com', hackathonPage: 'https://developer.twitter.com' },
  { name: 'LinkedIn', website: 'https://www.linkedin.com', hackathonPage: 'https://engineering.linkedin.com' },
  { name: 'Slack', website: 'https://slack.com', hackathonPage: 'https://api.slack.com' },
  { name: 'Discord', website: 'https://discord.com', hackathonPage: 'https://discord.com/developers' },
  
  // Fintech
  { name: 'PayPal', website: 'https://www.paypal.com', hackathonPage: 'https://developer.paypal.com' },
  { name: 'Stripe', website: 'https://stripe.com', hackathonPage: 'https://stripe.com/events' },
  { name: 'Square', website: 'https://squareup.com', hackathonPage: 'https://developer.squareup.com' },
  { name: 'Coinbase', website: 'https://www.coinbase.com', hackathonPage: 'https://www.coinbase.com/cloud' },
  
  // E-commerce & Retail
  { name: 'Shopify', website: 'https://www.shopify.com', hackathonPage: 'https://shopify.dev' },
  { name: 'Walmart', website: 'https://www.walmart.com', hackathonPage: 'https://corporate.walmart.com/tech' },
  { name: 'Target', website: 'https://www.target.com', hackathonPage: 'https://tech.target.com' },
  
  // Travel & Hospitality
  { name: 'Airbnb', website: 'https://www.airbnb.com', hackathonPage: 'https://www.airbnb.com/careers' },
  { name: 'Uber', website: 'https://www.uber.com', hackathonPage: 'https://www.uber.com/us/en/careers/teams/university/' },
  { name: 'Lyft', website: 'https://www.lyft.com', hackathonPage: 'https://eng.lyft.com' },
  
  // Entertainment & Media
  { name: 'Netflix', website: 'https://www.netflix.com', hackathonPage: 'https://netflixtechblog.com' },
  { name: 'Spotify', website: 'https://www.spotify.com', hackathonPage: 'https://developer.spotify.com' },
  { name: 'Adobe', website: 'https://www.adobe.com', hackathonPage: 'https://www.adobe.io' },
  
  // Gaming
  { name: 'Unity', website: 'https://unity.com', hackathonPage: 'https://unity.com/community' },
  { name: 'Epic Games', website: 'https://www.epicgames.com', hackathonPage: 'https://dev.epicgames.com' },
  { name: 'Roblox', website: 'https://www.roblox.com', hackathonPage: 'https://create.roblox.com' },
  
  // Developer Tools
  { name: 'GitHub', website: 'https://github.com', hackathonPage: 'https://github.blog' },
  { name: 'GitLab', website: 'https://gitlab.com', hackathonPage: 'https://about.gitlab.com/community/' },
  { name: 'Atlassian', website: 'https://www.atlassian.com', hackathonPage: 'https://developer.atlassian.com' },
  { name: 'JetBrains', website: 'https://www.jetbrains.com', hackathonPage: 'https://www.jetbrains.com/community/' },
  
  // Cybersecurity
  { name: 'Cisco', website: 'https://www.cisco.com', hackathonPage: 'https://developer.cisco.com' },
  { name: 'Palo Alto Networks', website: 'https://www.paloaltonetworks.com', hackathonPage: 'https://www.paloaltonetworks.com/cortex' },
  
  // Indian Tech Companies
  { name: 'TCS', website: 'https://www.tcs.com', hackathonPage: 'https://www.tcs.com/careers/students-and-graduates' },
  { name: 'Infosys', website: 'https://www.infosys.com', hackathonPage: 'https://www.infosys.com/careers/hackathon.html' },
  { name: 'Wipro', website: 'https://www.wipro.com', hackathonPage: 'https://www.wipro.com/innovation/' },
  { name: 'HCL', website: 'https://www.hcltech.com', hackathonPage: 'https://www.hcltech.com/careers' },
  { name: 'Flipkart', website: 'https://www.flipkart.com', hackathonPage: 'https://www.flipkart.com/grid' },
  { name: 'Paytm', website: 'https://www.paytm.com', hackathonPage: 'https://business.paytm.com/developers' },
  { name: 'Zomato', website: 'https://www.zomato.com', hackathonPage: 'https://www.zomato.com/careers' },
  { name: 'Swiggy', website: 'https://www.swiggy.com', hackathonPage: 'https://bytes.swiggy.com' },
  
  // Additional Global Companies
  { name: 'SAP', website: 'https://www.sap.com', hackathonPage: 'https://developers.sap.com' },
  { name: 'Intel', website: 'https://www.intel.com', hackathonPage: 'https://www.intel.com/content/www/us/en/developer/overview.html' },
  { name: 'NVIDIA', website: 'https://www.nvidia.com', hackathonPage: 'https://developer.nvidia.com' },
  { name: 'VMware', website: 'https://www.vmware.com', hackathonPage: 'https://www.vmware.com/community.html' },
  { name: 'Red Hat', website: 'https://www.redhat.com', hackathonPage: 'https://developers.redhat.com' },
  { name: 'Dell', website: 'https://www.dell.com', hackathonPage: 'https://www.dell.com/en-us/dt/corporate/careers.htm' },
  { name: 'HP', website: 'https://www.hp.com', hackathonPage: 'https://developers.hp.com' },
  { name: 'Accenture', website: 'https://www.accenture.com', hackathonPage: 'https://www.accenture.com/careers' }
];

module.exports = companies;
