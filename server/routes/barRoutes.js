import express from 'express';
import Bar from '../models/Bar.js';
import { protect, executive } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const bars = await Bar.find(filter);
    res.json(bars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const bar = await Bar.findById(req.params.id);
    if (!bar) {
      return res.status(404).json({ message: 'Bar not found' });
    }
    res.json(bar);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, executive, async (req, res) => {
  const bar = new Bar(req.body);
  try {
    const newBar = await bar.save();
    res.status(201).json(newBar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', protect, executive, async (req, res) => {
  try {
    const bar = await Bar.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', protect, executive, async (req, res) => {
  try {
    await Bar.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bar deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
