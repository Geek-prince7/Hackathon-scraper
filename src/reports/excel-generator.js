const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

class ExcelGenerator {
  constructor() {
    this.reportPath = process.env.REPORT_PATH || './reports';
    this.ensureReportDirectory();
  }

  ensureReportDirectory() {
    if (!fs.existsSync(this.reportPath)) {
      fs.mkdirSync(this.reportPath, { recursive: true });
    }
  }

  async generateReport(hackathons, stats = {}) {
    const workbook = new ExcelJS.Workbook();
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `hackathon-report-${timestamp}.xlsx`;
    const filepath = path.join(this.reportPath, filename);

    // Summary Sheet
    const summarySheet = workbook.addWorksheet('Summary');
    this.createSummarySheet(summarySheet, hackathons, stats);

    // Active Hackathons Sheet
    const activeSheet = workbook.addWorksheet('Active Hackathons');
    this.createHackathonsSheet(activeSheet, hackathons.filter(h => h.status === 'upcoming' || h.status === 'ongoing'));

    // All Hackathons Sheet
    const allSheet = workbook.addWorksheet('All Hackathons');
    this.createHackathonsSheet(allSheet, hackathons);

    // Company-wise Sheet
    const companySheet = workbook.addWorksheet('By Company');
    this.createCompanySheet(companySheet, hackathons);

    // Save the workbook
    await workbook.xlsx.writeFile(filepath);
    console.log(`Report generated: ${filepath}`);
    
    return filepath;
  }

  createSummarySheet(sheet, hackathons, stats) {
    // Title
    sheet.mergeCells('A1:D1');
    const titleCell = sheet.getCell('A1');
    titleCell.value = 'Hackathon Daily Report';
    titleCell.font = { size: 16, bold: true };
    titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
    titleCell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4472C4' }
    };

    // Date
    sheet.mergeCells('A2:D2');
    const dateCell = sheet.getCell('A2');
    dateCell.value = `Generated: ${new Date().toLocaleString()}`;
    dateCell.alignment = { horizontal: 'center' };

    // Statistics
    sheet.getCell('A4').value = 'Metric';
    sheet.getCell('B4').value = 'Count';
    sheet.getRow(4).font = { bold: true };

    const metrics = [
      ['Total Hackathons Found', hackathons.length],
      ['Active/Upcoming', hackathons.filter(h => h.status === 'upcoming').length],
      ['Ongoing', hackathons.filter(h => h.status === 'ongoing').length],
      ['Registration Closed', hackathons.filter(h => h.status === 'registration_closed').length],
      ['New Today', stats.new || 0],
      ['Updated Today', stats.updated || 0],
      ['Unique Companies', new Set(hackathons.map(h => h.company)).size]
    ];

    let row = 5;
    metrics.forEach(([metric, count]) => {
      sheet.getCell(`A${row}`).value = metric;
      sheet.getCell(`B${row}`).value = count;
      row++;
    });

    // Style
    sheet.getColumn('A').width = 25;
    sheet.getColumn('B').width = 15;
    
    for (let i = 4; i <= row; i++) {
      sheet.getRow(i).border = {
        top: { style: 'thin' },
        bottom: { style: 'thin' },
        left: { style: 'thin' },
        right: { style: 'thin' }
      };
    }
  }

  createHackathonsSheet(sheet, hackathons) {
    // Headers
    const headers = [
      'Title',
      'Company',
      'Status',
      'Registration URL',
      'Details URL',
      'Start Date',
      'End Date',
      'Registration Deadline',
      'Location',
      'Prizes',
      'Description',
      'Tags',
      'Last Updated'
    ];

    sheet.getRow(1).values = headers;
    sheet.getRow(1).font = { bold: true };
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFD9E1F2' }
    };

    // Data rows
    hackathons.forEach((hackathon, index) => {
      const row = sheet.getRow(index + 2);
      row.values = [
        hackathon.title,
        hackathon.company,
        hackathon.status,
        hackathon.registrationUrl,
        hackathon.detailsUrl || hackathon.registrationUrl,
        hackathon.startDate ? new Date(hackathon.startDate).toLocaleDateString() : 'TBD',
        hackathon.endDate ? new Date(hackathon.endDate).toLocaleDateString() : 'TBD',
        hackathon.registrationDeadline ? new Date(hackathon.registrationDeadline).toLocaleDateString() : 'TBD',
        hackathon.location,
        hackathon.prizes || 'N/A',
        hackathon.description,
        hackathon.tags?.join(', ') || '',
        new Date(hackathon.lastUpdated).toLocaleDateString()
      ];

      // Make URLs clickable
      const urlCell = row.getCell(4);
      urlCell.value = {
        text: hackathon.registrationUrl,
        hyperlink: hackathon.registrationUrl
      };
      urlCell.font = { color: { argb: 'FF0563C1' }, underline: true };
    });

    // Column widths
    sheet.getColumn(1).width = 40; // Title
    sheet.getColumn(2).width = 20; // Company
    sheet.getColumn(3).width = 15; // Status
    sheet.getColumn(4).width = 50; // Registration URL
    sheet.getColumn(5).width = 50; // Details URL
    sheet.getColumn(6).width = 15; // Start Date
    sheet.getColumn(7).width = 15; // End Date
    sheet.getColumn(8).width = 20; // Deadline
    sheet.getColumn(9).width = 15; // Location
    sheet.getColumn(10).width = 20; // Prizes
    sheet.getColumn(11).width = 40; // Description
    sheet.getColumn(12).width = 20; // Tags
    sheet.getColumn(13).width = 15; // Last Updated

    // Auto-filter
    sheet.autoFilter = {
      from: 'A1',
      to: `M${hackathons.length + 1}`
    };

    // Freeze header row
    sheet.views = [
      { state: 'frozen', ySplit: 1 }
    ];
  }

  createCompanySheet(sheet, hackathons) {
    // Group by company
    const companyGroups = {};
    hackathons.forEach(h => {
      if (!companyGroups[h.company]) {
        companyGroups[h.company] = [];
      }
      companyGroups[h.company].push(h);
    });

    // Headers
    sheet.getRow(1).values = ['Company', 'Total Hackathons', 'Active', 'Completed'];
    sheet.getRow(1).font = { bold: true };
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFD9E1F2' }
    };

    // Data
    let row = 2;
    Object.entries(companyGroups)
      .sort(([, a], [, b]) => b.length - a.length)
      .forEach(([company, hacks]) => {
        sheet.getRow(row).values = [
          company,
          hacks.length,
          hacks.filter(h => h.status === 'upcoming' || h.status === 'ongoing').length,
          hacks.filter(h => h.status === 'completed').length
        ];
        row++;
      });

    // Column widths
    sheet.getColumn(1).width = 30;
    sheet.getColumn(2).width = 20;
    sheet.getColumn(3).width = 15;
    sheet.getColumn(4).width = 15;
  }
}

module.exports = ExcelGenerator;
