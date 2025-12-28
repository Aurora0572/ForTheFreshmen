import express from 'express';
import Club from '../models/Club.js';
import { protect, executive } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { type, category } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    const clubs = await Club.find(filter);
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }
    res.json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, executive, async (req, res) => {
  const club = new Club(req.body);
  try {
    const newClub = await club.save();
    res.status(201).json(newClub);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', protect, executive, async (req, res) => {
  try {
    const club = await Club.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(club);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, executive, async (req, res) => {
  try {
    await Club.findByIdAndDelete(req.params.id);
    res.json({ message: 'Club deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
