import { Router } from 'express';
const router = Router();
import auth from '../middleware/auth.js';
import Entry from '../models/Entry.js';

// Create a new entry
router.post('/', auth, async (req, res) => {
    const { date, content } = req.body;
    const entry = new Entry({ userId: req.user.userId, date, content });
    await entry.save();
    res.json(entry);
});

// Get all entries for logged-in user
router.get('/', auth, async (req, res) => {
    const entries = await Entry.find({ userId: req.user.userId }).sort({ date: -1 });
    res.json(entries.map(e => ({
        id: e._id,
        date: e.date,
        content: e.content
    })));
});

// Update an entry
router.patch('/:id', auth, async (req, res) => {
    const { content } = req.body;
    const entry = await Entry.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.userId },
        { content }
    );
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    res.json({ message: "Updated" });
});

// Delete an entry
router.delete('/:id', auth, async (req, res) => {
    const entry = await Entry.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    res.json({ message: "Deleted" });
});

export default router;
