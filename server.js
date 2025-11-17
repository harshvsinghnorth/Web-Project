import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; // We need this for the .connect
import cookieParser from 'cookie-parser'; // <-- NEW
import path from 'path'; // <-- NEW
import { fileURLToPath } from 'url'; // <-- NEW

// Import our DB connection
import connectDB from './config/db.js';

// Import our routes
import authRoutes from './routes/authRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import pageRoutes from './routes/pageRoutes.js'; // <-- NEW

// --- Setup for __dirname in ESM ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load secret variables from .env
dotenv.config();

// Connect to the database
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// --- EJS Template Engine Setup ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Tell Express where to find the /views folder

// --- Middleware ---
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Allow server to read JSON
app.use(express.urlencoded({ extended: false })); // Allow server to read form data
app.use(cookieParser()); // <-- NEW: Allow server to read cookies

// --- Static Folder ---
// This serves all our CSS, images, etc. from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));


// --- ROUTES ---

// Job 1: API Routes (for data)
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/complaints', complaintRoutes);

// Job 2: Page-Rendering Routes (for HTML)
app.use('/', pageRoutes); // <-- NEW: This must come AFTER API routes

// --- START THE SERVER ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});