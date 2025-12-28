import mongoose from 'mongoose';

const cafeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['교내', '교외'],
    required: true
  },
  category: {
    type: String,
    enum: ['공부하기 좋은 곳', '놀기 좋은 곳', '시간 떼우기 좋은 곳', '기타', '교내카페']
  },
  description: String,
  location: String,
  priceRange: String,
  features: [String],
  rating: {
    type: Number,
    min: 0,
    max: 5
  },
  contact: String,
  imageUrl: String,
  openingHours: String,
  tags: [String]
}, {
  timestamps: true
});

export default mongoose.model('Cafe', cafeSchema);
