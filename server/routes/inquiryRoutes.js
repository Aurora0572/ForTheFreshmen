import express from 'express';
import Inquiry from '../models/Inquiry.js';
import { protect, executive } from '../middleware/auth.js';

const router = express.Router();

// GET all inquiries (Executive & Admin only)
router.get('/', protect, executive, async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const inquiries = await Inquiry.find(filter)
      .populate('respondedBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single inquiry (Executive & Admin only)
router.get('/:id', protect, executive, async (req, res) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id)
      .populate('respondedBy', 'name email');
    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }
    res.json(inquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new inquiry (Public)
router.post('/', async (req, res) => {
  const inquiry = new Inquiry(req.body);
  try {
    const newInquiry = await inquiry.save();
    res.status(201).json(newInquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update inquiry (Executive & Admin only)
router.put('/:id', protect, executive, async (req, res) => {
  try {
    const updateData = { ...req.body };

    // If responding to inquiry, add response metadata
    if (req.body.response && req.body.status === 'resolved') {
      updateData.respondedAt = new Date();
      updateData.respondedBy = req.user._id;
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('respondedBy', 'name email');

    res.json(inquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE inquiry (Executive & Admin only)
router.delete('/:id', protect, executive, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Inquiry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
