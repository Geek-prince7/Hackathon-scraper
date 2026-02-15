const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  registrationUrl: {
    type: String,
    required: true,
    unique: true  // Prevents duplicates based on URL
  },
  detailsUrl: {
    type: String,
    default: ''
  },
  startDate: {
    type: Date,
    default: null
  },
  endDate: {
    type: Date,
    default: null
  },
  registrationDeadline: {
    type: Date,
    default: null
  },
  prizes: {
    type: String,
    default: ''
  },
  location: {
    type: String,
    default: 'Online'
  },
  tags: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'registration_closed'],
    default: 'upcoming'
  },
  scrapedDate: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient querying
hackathonSchema.index({ company: 1, scrapedDate: -1 });
hackathonSchema.index({ registrationUrl: 1 });
hackathonSchema.index({ status: 1, isActive: 1 });

// Update lastUpdated on save
hackathonSchema.pre('save', function(next) {
  this.lastUpdated = Date.now();
  next();
});

module.exports = mongoose.model('Hackathon', hackathonSchema);
