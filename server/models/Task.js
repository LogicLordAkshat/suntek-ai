const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [200, 'Task title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Task description cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  dueDate: {
    type: Date
  },
  estimatedTime: {
    type: Number, // in minutes
    min: [0, 'Estimated time cannot be negative']
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag cannot exceed 20 characters']
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  completedAt: {
    type: Date
  },
  // AI-generated fields
  aiGeneratedTitle: {
    type: String,
    default: null
  },
  aiGeneratedDescription: {
    type: String,
    default: null
  },
  originalInput: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Index for efficient queries
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, dueDate: 1 });
taskSchema.index({ user: 1, createdAt: -1 });

// Virtual for total time spent
taskSchema.virtual('totalTimeSpent').get(function() {
  // This will be populated by aggregation
  return 0;
});

// Method to update status
taskSchema.methods.updateStatus = function(newStatus) {
  this.status = newStatus;
  if (newStatus === 'Completed') {
    this.completedAt = new Date();
  } else {
    this.completedAt = undefined;
  }
  return this.save();
};

// Method to get task summary
taskSchema.methods.getSummary = function() {
  return {
    id: this._id,
    title: this.title,
    status: this.status,
    priority: this.priority,
    dueDate: this.dueDate,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
};

module.exports = mongoose.model('Task', taskSchema);
