import express from 'express'; // <-- THIS IS THE MISSING LINE
import { registerUser, loginUser, logoutUser } from '../controllers/userController.js';
const router = express.Router();

// This route was missing the POST method
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser); // This route was also missing

export default router;