import mongoose from 'mongoose';

const calendarSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: Date,
  category: String,
  description: String,
  isImportant: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model('Calendar', calendarSchema);
