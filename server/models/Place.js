import mongoose from 'mongoose';

const placeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['힐링존', '흡연장', '도서관', '스터디룸'],
    required: true
  },
  location: String,
  building: String,
  floor: String,
  description: String,
  capacity: Number,
  features: [String],
  openingHours: String,
  imageUrl: String
}, {
  timestamps: true
});

export default mongoose.model('Place', placeSchema);
