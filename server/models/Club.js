import mongoose from 'mongoose';

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['중앙동아리', '학부동아리', '과동아리'],
    required: true
  },
  category: String,
  description: String,
  contact: String,
  sns: {
    instagram: String,
    facebook: String,
    etc: String
  },
  recruitmentInfo: String,
  imageUrl: String
}, {
  timestamps: true
});

export default mongoose.model('Club', clubSchema);
