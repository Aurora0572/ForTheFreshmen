import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['순환버스', '기숙사', '헬스장', '장학금'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  schedule: String,
  location: String,
  contact: String,
  details: mongoose.Schema.Types.Mixed,
  links: [String],
  imageUrl: String
}, {
  timestamps: true
});

export default mongoose.model('Service', serviceSchema);
