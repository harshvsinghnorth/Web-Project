import Category from '../models/category.model.js';

// @desc    Get all categories
// @route   GET /api/categories
const getCategories = async (req, res) => {
    // ... (this function is fine)
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Seed categories (one-time setup)
// @route   GET /api/categories/seed
const seedCategories = async (req, res) => {
    try {
        await Category.deleteMany({});

        // --- THESE PATHS ARE NOW FIXED ---
        // They start with '/' to be absolute paths
        const categoriesToSeed = [
            { title: 'Power Cuts', icon: '/Images/eco-house.png' },
            { title: 'Garbage Issues', icon: '/Images/garbage-bin.png' },
            { title: 'Water Leaks', icon: '/Images/leak.png' },
            { title: 'Roads & Potholes', icon: '/Images/road.png' }
        ];

        await Category.insertMany(categoriesToSeed);
        res.json({ message: 'Categories seeded successfully! (v2)' });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding categories', error: error.message });
    }
};

export { getCategories, seedCategories };