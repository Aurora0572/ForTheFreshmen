import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['가성비', '맛', '한 번쯤 가보면 좋은 곳', '배달로 자주 시키는 곳'],
    required: true
  },
  description: String,
  location: String,
  priceRange: String,
  menu: [String],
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

export default mongoose.model('Restaurant', restaurantSchema);
