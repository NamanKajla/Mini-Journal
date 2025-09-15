import mongoose from "mongoose";

const EntrySchema = new mongoose.Schema({
    userId: { type: String, required: true },
    date: { type: Date, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Entry = mongoose.model('Entry', EntrySchema);

export default Entry;
