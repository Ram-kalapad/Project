const Log = require('../models/Log');

exports.getLogs = async (req, res) => {
    try {
        const logs = await Log.find().sort({ date: -1 }); // Newest first
        res.json(logs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
