import express from 'express'; // <-- ADD THIS LINE
import { getCategories, seedCategories } from '../controllers/categoryController.js';
const router = express.Router();

router.get('/', getCategories);
router.get('/seed', seedCategories);

export default router;