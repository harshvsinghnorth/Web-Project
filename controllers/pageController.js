// This controller's job is to fetch data and RENDER pages.
import Category from '../models/category.model.js';
import Complaint from '../models/complaint.model.js';

// Renders the login page
export const getLoginPage = (req, res) => {
    // We pass 'user: req.user' which will be null if not logged in.
    // The header.ejs template will use this to show "Login/Register".
    res.render('login', { user: req.user, title: 'Login' });
};

// Renders the register page
export const getRegisterPage = (req, res) => {
    res.render('register', { user: req.user, title: 'Register' });
};

// Renders the home page
export const getHomePage = async (req, res) => {
    try {
        // The server fetches the categories from the DB
        const categories = await Category.find();
        // Then renders the index.ejs page, injecting the categories and user
        res.render('index', { user: req.user, title: 'Home', categories: categories });
    } catch (error) {
        res.render('index', { user: req.user, title: 'Home', categories: [] });
    }
};

// Renders the about page
export const getAboutPage = async (req, res) => {
    // This is still loading from a local JSON, which is fine!
    // A more advanced way would be to move this to the DB.
    try {
        // We'll just create the data object here for simplicity
        const aboutData = {
            "mission": "Jan Manch is a civic-technology platform designed to bridge the gap between citizens and local governance. We believe every citizen has the right to timely public services and a transparent process for addressing grievances. Our mission is to provide a simple, centralized, and efficient way for you to report issues and track their resolution, making your voice a powerful tool for positive change.",
            "story": "Born out of the <strong>Smart India Hackathon (SIH)</strong> initiative, Jan Manch was developed by a team of passionate students dedicated to solving real-world problems. We saw a common frustration: the difficulty in reporting local civic issues and the lack of a system to see what happens next. We decided to leverage technology to create this portal, empowering individuals to become active participants in the betterment of their own neighborhoods."
        };
        res.render('about', { user: req.user, title: 'About Us', aboutData: aboutData });
    } catch (error) {
        res.render('about', { user: req.user, title: 'About Us', aboutData: null });
    }
};

// Renders the 'My Requests' page (This is a PROTECTED page)
export const getMyRequestsPage = async (req, res) => {
    try {
        // We get req.user.id from our 'protect' middleware
        const complaints = await Complaint.find({ user: req.user.id })
            .populate('category')
            .populate('user');

        // Render the page and inject the user's complaints
        res.render('my-requests', { user: req.user, title: 'My Requests', complaints: complaints });
    } catch (error) {
        res.render('my-requests', { user: req.user, title: 'My Requests', complaints: [] });
    }
};

// Renders the 'Submit' page (This is a PROTECTED page)
export const getSubmitPage = async (req, res) => {
    try {
        // We need to fetch categories to populate the dropdown
        const categories = await Category.find();
        res.render('submit-complaint', { user: req.user, title: 'Submit Complaint', categories: categories });
    } catch (error) {
        res.render('submit-complaint', { user: req.user, title: 'Submit Complaint', categories: [] });
    }
};

// Handles the logout
export const logoutUser = (req, res) => {
    // This is a simple (though not perfect) way to "logout".
    // A better way involves "token blacklisting" but is much more complex.
    // For your project, this is fine. The user will be logged out on the client.
    // The main thing is the client-side script must delete its token.
    res.status(200).json({ message: 'Logout (client must clear token)' });
};