const User = require('../models/User');
const Design = require('../models/Design');

exports.getAnalytics = async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const designCount = await Design.countDocuments();
        // Simplified AI usage monitoring (could be a separate model, for now just a mockup)
        const aiUsage = Math.floor(designCount * 3.5);

        const recentDesigns = await Design.find()
            .populate('userId', 'name email')
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            stats: {
                users: userCount,
                designs: designCount,
                aiRequests: aiUsage,
                activeModels: 1
            },
            recentDesigns
        });
    } catch (e) {
        res.status(500).json({ message: 'Failed to fetch analytics' });
    }
};

exports.listUsers = async (req, res) => {
    try {
        const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
        res.json(users);
    } catch (e) {
        res.status(500).json({ message: 'Failed to list users' });
    }
};

exports.moderateUser = async (req, res) => {
    try {
        const { action } = req.body; // e.g., 'disable', 'delete'
        if (action === 'delete') {
            await User.findByIdAndDelete(req.params.id);
            await Design.deleteMany({ userId: req.params.id });
            return res.status(204).end();
        }
        res.status(400).json({ message: 'Invalid action' });
    } catch (e) {
        res.status(500).json({ message: 'Moderation failed' });
    }
};

exports.moderateDesign = async (req, res) => {
    try {
        await Design.findByIdAndDelete(req.params.id);
        res.status(204).end();
    } catch (e) {
        res.status(500).json({ message: 'Moderation failed' });
    }
};
