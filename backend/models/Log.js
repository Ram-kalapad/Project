const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    action: { type: String, required: true },
    details: { type: String, required: true }
});

module.exports = mongoose.model('Log', logSchema);
