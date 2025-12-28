import express from 'express';
import Cafe from '../models/Cafe.js';
import { protect, executive } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { type, category } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    const cafes = await Cafe.find(filter);
    res.json(cafes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cafe = await Cafe.findById(req.params.id);
    if (!cafe) {
      return res.status(404).json({ message: 'Cafe not found' });
    }
    res.json(cafe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, executive, async (req, res) => {
  const cafe = new Cafe(req.body);
  try {
    const newCafe = await cafe.save();
    res.status(201).json(newCafe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', protect, executive, async (req, res) => {
  try {
    const cafe = await Cafe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(cafe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, executive, async (req, res) => {
  try {
    await Cafe.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cafe deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
