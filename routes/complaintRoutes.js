import express from 'express';
// --- 1. IMPORT THE NEW FUNCTIONS ---
import {
    getComplaints,
    createComplaint,
    updateComplaintStatus,
    deleteComplaint
} from '../controllers/complaintController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

// --- 2. UPDATE THE ROUTES ---

// Routes for GET (all) and POST (create)
// e.g., GET /api/complaints
// e.g., POST /api/complaints
router.route('/')
    .get(protect, getComplaints)
    .post(protect, createComplaint);

// Routes for PUT (update) and DELETE (one)
// e.g., PUT /api/complaints/60d...a3e
// e.g., DELETE /api/complaints/60d...a3e
router.route('/:id')
    .put(protect, updateComplaintStatus)
    .delete(protect, deleteComplaint);

export default router;