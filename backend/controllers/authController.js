const User = require('../models/User');
const Log = require('../models/Log');
const Member = require('../models/Member');

exports.login = async (req, res) => {
    try {
        let { email, password } = req.body;
        
        // Normalize "admin" to "admin@example.com" for demo compatibility
        if (email === 'admin') {
            email = 'admin@example.com';
        }

        // Auto-seed admin if it doesn't exist (for demo purposes)
        if (email === 'admin@example.com' && password === 'admin') {
            const adminExists = await User.findOne({ role: 'admin' });
            if (adminExists) {
                if (!adminExists.email) {
                    // Migrate legacy admin from username to email
                    await User.collection.updateOne(
                        { _id: adminExists._id },
                        { $set: { email: 'admin@example.com' }, $unset: { username: "" } }
                    );
                }
            } else {
                try {
                    await User.create({ name: 'System Admin', email: 'admin@example.com', password: 'admin', role: 'admin', status: 'approved' });
                    await Log.create({ action: 'System Initialized', details: 'Default Admin created.' });
                } catch (e) {
                    console.log('Auto-seed error:', e.message);
                }
            }
        }

        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        if (user.status === 'suspended') {
            return res.status(403).json({ message: 'Account is suspended' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const newUser = new User({ name, email, password, role: 'student', status: 'pending' });
        await newUser.save();

        await Log.create({ action: 'User Registered', details: `User ${email} requested sign up.` });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPendingUsers = async (req, res) => {
    try {
        const users = await User.find({ status: 'pending' });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const user = await User.findByIdAndUpdate(id, { status }, { new: true });
        
        if (status === 'approved' && user.role === 'student') {
            // Create a member profile automatically
            await Member.create({
                name: user.name,
                rollNumber: 'NEW-' + Math.floor(Math.random()*1000),
                phone: 'N/A',
                userId: user._id
            });
            await Log.create({ action: 'User Approved', details: `Admin approved user ${user.email}.` });
        } else if (status === 'rejected') {
            await Log.create({ action: 'User Rejected', details: `Admin rejected user ${user.email}.` });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
