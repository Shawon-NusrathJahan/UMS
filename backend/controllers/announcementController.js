import Announcement from '../models/Announcement.js';

// @desc    Get all announcements for user
// @route   GET /api/announcements
// @access  Private
const getAnnouncements = async (req, res) => {
  try {
    let query = {};
    
    // Role-based filtering
    if (req.user.role === 'admin') {
      // Admin sees all notices
      query = {};
    } else if (req.user.role === 'faculty') {
      // Faculty sees notices targeted to faculty or both
      query = { target: { $in: ['faculty', 'both'] } };
    } else if (req.user.role === 'student') {
      // Students see notices targeted to student or both
      query = { target: { $in: ['student', 'both'] } };
    }
    
    const announcements = await Announcement.find(query)
      .populate('author', 'name')
      .sort({ createdAt: -1 });
    
    res.json(announcements);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({ message: 'Server error fetching announcements' });
  }
};

// @desc    Create an announcement
// @route   POST /api/announcements
// @access  Private (Admin only)
const createAnnouncement = async (req, res) => {
  try {
    // Debug: Log user role for troubleshooting
    console.log('User attempting to create announcement:', {
      userId: req.user._id,
      userName: req.user.name,
      userRole: req.user.role
    });
    
    const { title, content, target } = req.body;
    
    // Input validation
    if (!title || !content || !target) {
      return res.status(400).json({ 
        message: 'Please provide all required fields: title, content, and target' 
      });
    }
    
    // Validate title length
    if (title.trim().length < 3) {
      return res.status(400).json({ 
        message: 'Title must be at least 3 characters long' 
      });
    }
    
    // Validate content length
    if (content.trim().length < 10) {
      return res.status(400).json({ 
        message: 'Content must be at least 10 characters long' 
      });
    }
    
    // Validate target field
    if (!['faculty', 'student', 'both'].includes(target)) {
      return res.status(400).json({ 
        message: 'Target must be either faculty, student, or both' 
      });
    }
    
    const announcement = await Announcement.create({
      title: title.trim(),
      content: content.trim(),
      target,
      author: req.user._id,
    });
    
    // Populate author information before sending response
    await announcement.populate('author', 'name');
    
    res.status(201).json({
      message: 'Notice posted successfully',
      announcement
    });
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({ message: 'Server error creating announcement' });
  }
};

// @desc    Delete an announcement
// @route   DELETE /api/announcements/:id
// @access  Private (Admin only)
const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID format
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ 
        message: 'Invalid announcement ID format' 
      });
    }
    
    // Find the announcement
    const announcement = await Announcement.findById(id);
    
    if (!announcement) {
      return res.status(404).json({ 
        message: 'Notice not found' 
      });
    }
    
    // Delete the announcement
    await Announcement.findByIdAndDelete(id);
    
    res.json({ 
      message: 'Notice deleted successfully',
      deletedId: id 
    });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({ message: 'Server error deleting announcement' });
  }
};

export {
  getAnnouncements,
  createAnnouncement,
  deleteAnnouncement
};