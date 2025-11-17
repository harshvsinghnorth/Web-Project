import express from 'express';
import {
    getHomePage,
    getAboutPage,
    getLoginPage,
    getRegisterPage,
    getMyRequestsPage,
    getSubmitPage,
    logoutUser
} from '../controllers/pageController.js';

// Import our "bouncers"
// --- THIS IS THE FIX ---
// We import BOTH protect and checkUser as named exports
import { protect, checkUser } from '../middleware/authMiddleware.js';

const router = express.Router();

// This "soft" bouncer runs on ALL page routes
router.use(checkUser);

// Public Pages (no 'protect')
router.get('/login', getLoginPage);
router.get('/register', getRegisterPage);
router.get('/logout', logoutUser); // We'll make a client-side script for this
router.get('/about', getAboutPage);

// Protected Pages (MUST be logged in - use the 'protect' bouncer)
router.get('/', protect, getHomePage);
router.get('/my-requests', protect, getMyRequestsPage);
router.get('/submit-complaint', protect, getSubmitPage);

export default router;