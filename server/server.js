import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Routes
import authRoutes from './routes/authRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import barRoutes from './routes/barRoutes.js';
import cafeRoutes from './routes/cafeRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import clubRoutes from './routes/clubRoutes.js';
import placeRoutes from './routes/placeRoutes.js';
import systemRoutes from './routes/systemRoutes.js';
import calendarRoutes from './routes/calendarRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/forthefreshmen')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Connection Error:', err));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/bars', barRoutes);
app.use('/api/cafes', cafeRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/clubs', clubRoutes);
app.use('/api/places', placeRoutes);
app.use('/api/system', systemRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/inquiries', inquiryRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
