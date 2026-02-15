const nodemailer = require('nodemailer');
const fs = require('fs');

class EmailSender {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  async sendReport(reportPath, stats = {}) {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Email credentials not configured. Skipping email send.');
      console.log('Report available at:', reportPath);
      return;
    }

    try {
      const date = new Date().toLocaleDateString();
      const htmlContent = this.generateEmailHTML(stats, date);

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER,
        subject: `Hackathon Daily Report - ${date}`,
        html: htmlContent,
        attachments: [
          {
            filename: `hackathon-report-${date}.xlsx`,
            path: reportPath
          }
        ]
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', info.messageId);
      return info;
    } catch (error) {
      console.error('Error sending email:', error.message);
      throw error;
    }
  }

  generateEmailHTML(stats, date) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background-color: #4472C4;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
          }
          .content {
            background-color: #f9f9f9;
            padding: 20px;
            border: 1px solid #ddd;
          }
          .stats {
            background-color: white;
            padding: 15px;
            margin: 15px 0;
            border-radius: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .stat-item {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #eee;
          }
          .stat-item:last-child {
            border-bottom: none;
          }
          .stat-label {
            font-weight: bold;
            color: #555;
          }
          .stat-value {
            color: #4472C4;
            font-weight: bold;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            padding: 20px;
            background-color: #f0f0f0;
            border-radius: 0 0 5px 5px;
            font-size: 12px;
            color: #666;
          }
          .highlight {
            background-color: #FFF4CC;
            padding: 2px 5px;
            border-radius: 3px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚀 Hackathon Daily Report</h1>
            <p>${date}</p>
          </div>
          
          <div class="content">
            <h2>Daily Summary</h2>
            
            <div class="stats">
              <div class="stat-item">
                <span class="stat-label">Total Hackathons Tracked:</span>
                <span class="stat-value">${stats.total || 0}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">New Hackathons Today:</span>
                <span class="stat-value highlight">${stats.new || 0}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Updated Entries:</span>
                <span class="stat-value">${stats.updated || 0}</span>
              </div>
            </div>

            <p>
              📊 Please find the detailed hackathon report attached as an Excel file. 
              The report includes:
            </p>
            
            <ul>
              <li><strong>Summary Sheet</strong> - Overview statistics</li>
              <li><strong>Active Hackathons</strong> - Currently open for registration</li>
              <li><strong>All Hackathons</strong> - Complete database</li>
              <li><strong>By Company</strong> - Company-wise breakdown</li>
            </ul>

            <p>
              Each hackathon entry includes:
              ✅ Title and Company<br>
              ✅ Registration and Details URLs<br>
              ✅ Dates and Deadlines<br>
              ✅ Prizes and Location<br>
              ✅ Description and Tags
            </p>
          </div>

          <div class="footer">
            <p>
              This is an automated report generated by Hackathon Reminder System.<br>
              Generated at: ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log('Email server connection verified');
      return true;
    } catch (error) {
      console.error('Email server connection failed:', error.message);
      return false;
    }
  }
}

module.exports = EmailSender;
