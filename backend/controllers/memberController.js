const Member = require('../models/Member');
const User = require('../models/User');

exports.getMembers = async (req, res) => {
  try {
    const members = await Member.find().populate('userId');
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addMember = async (req, res) => {
  try {
    const { name, rollNumber, phone } = req.body;
    const newMember = new Member({ name, rollNumber, phone });
    await newMember.save();
    res.status(201).json(newMember);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.editMember = async (req, res) => {
  try {
    const { name, rollNumber, phone } = req.body;
    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id, 
      { name, rollNumber, phone },
      { new: true }
    );
    res.json(updatedMember);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (member && member.userId) {
      await User.findByIdAndDelete(member.userId);
    }
    if (member) {
      await Member.findByIdAndDelete(req.params.id);
    }
    res.json({ message: 'Member and associated user deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).populate('userId');
    if (!member || !member.userId) {
      return res.status(404).json({ error: 'Member or user not found' });
    }
    
    const user = await User.findById(member.userId._id);
    if (user.status === 'approved') {
      user.status = 'suspended';
    } else if (user.status === 'suspended') {
      user.status = 'approved';
    }
    
    await user.save();
    res.json({ message: 'User status updated', status: user.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
