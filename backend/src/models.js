const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  assignedTo: { type: String, required: true },
  status: { type: String, enum: ['Not Started', 'In Progress', 'Completed'], required: true, default: 'Not Started' },
  dueDate: { type: Date },
  priority: { type: String, enum: ['Low', 'Normal', 'High'], required: true, default: 'Normal' },
  description: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('Task', taskSchema);
