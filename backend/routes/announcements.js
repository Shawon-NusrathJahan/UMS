import express from "express";
const router = express.Router();
import { protect } from "../middleware/auth.js";
import roleCheck from "../middleware/roleCheck.js";
import { getAnnouncements, createAnnouncement, deleteAnnouncement } from "../controllers/announcementController.js";

// All routes require authentication
router.use(protect);

// @route   GET /api/announcements
router.get('/', getAnnouncements);

// @route   POST /api/announcements
router.post('/', roleCheck('admin'), createAnnouncement);

// @route   DELETE /api/announcements/:id
router.delete('/:id', roleCheck('admin'), deleteAnnouncement);

export default router;