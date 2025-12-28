import mongoose from 'mongoose';

const barSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['가성비', '맛', '술이 맛있는 곳', '분위기 좋은 곳'],
    required: true
  },
  description: String,
  location: String,
  priceRange: String,
  signature: [String],
  rating: {
    type: Number,
    min: 0,
    max: 5
  },
  contact: String,
  imageUrl: String,
  tags: [String]
}, {
  timestamps: true
});

export default mongoose.model('Bar', barSchema);
