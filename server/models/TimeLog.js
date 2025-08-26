const mongoose = require('mongoose');

const timeLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  task: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  duration: {
    type: Number, // in minutes
    min: [0, 'Duration cannot be negative']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  sessionId: {
    type: String,
    unique: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
timeLogSchema.index({ user: 1, task: 1 });
timeLogSchema.index({ user: 1, startTime: -1 });
timeLogSchema.index({ user: 1, isActive: 1 });

// Pre-save middleware to calculate duration
timeLogSchema.pre('save', function(next) {
  if (this.endTime && this.startTime) {
    this.duration = Math.round((this.endTime - this.startTime) / (1000 * 60)); // Convert to minutes
  }
  next();
});

// Method to stop timer
timeLogSchema.methods.stopTimer = function() {
  this.endTime = new Date();
  this.isActive = false;
  this.duration = Math.round((this.endTime - this.startTime) / (1000 * 60));
  return this.save();
};

// Method to get formatted duration
timeLogSchema.methods.getFormattedDuration = function() {
  if (!this.duration) return '0m';
  
  const hours = Math.floor(this.duration / 60);
  const minutes = this.duration % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

// Method to get time log summary
timeLogSchema.methods.getSummary = function() {
  return {
    id: this._id,
    taskId: this.task,
    startTime: this.startTime,
    endTime: this.endTime,
    duration: this.duration,
    isActive: this.isActive,
    notes: this.notes
  };
};

// Static method to get total time for a task
timeLogSchema.statics.getTotalTimeForTask = async function(taskId) {
  const result = await this.aggregate([
    { $match: { task: mongoose.Types.ObjectId(taskId), isActive: false } },
    { $group: { _id: null, totalDuration: { $sum: '$duration' } } }
  ]);
  
  return result.length > 0 ? result[0].totalDuration : 0;
};

// Static method to get daily summary
timeLogSchema.statics.getDailySummary = async function(userId, date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  
  const result = await this.aggregate([
    {
      $match: {
        user: mongoose.Types.ObjectId(userId),
        startTime: { $gte: startOfDay, $lte: endOfDay },
        isActive: false
      }
    },
    {
      $group: {
        _id: '$task',
        totalDuration: { $sum: '$duration' },
        sessionCount: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: 'tasks',
        localField: '_id',
        foreignField: '_id',
        as: 'taskInfo'
      }
    },
    {
      $unwind: '$taskInfo'
    },
    {
      $project: {
        taskId: '$_id',
        taskTitle: '$taskInfo.title',
        taskStatus: '$taskInfo.status',
        totalDuration: '$totalDuration',
        sessionCount: '$sessionCount'
      }
    }
  ]);
  
  return result;
};

module.exports = mongoose.model('TimeLog', timeLogSchema);
