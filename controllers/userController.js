import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// --- Helper Function ---
// This creates our secure "key" (JWT)
// We make it a separate function because loginUser uses it.
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '1d', // The token will expire in 1 day
    });
};

// --- Controller Functions ---

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = async (req, res) => {
    try {
        // 1. Get data from the request body (from the <form>)
        const { fullname, email, password } = req.body;

        // 2. Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            // 400 = Bad Request
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // 3. Hash the password (Security!)
        // We never save the plain text password.
        const salt = await bcrypt.genSalt(10); // Create "salt"
        const hashedPassword = await bcrypt.hash(password, salt); // Hash the password

        // 4. Create and save the new user
        const newUser = new User({
            fullname,
            email,
            password: hashedPassword, // Store the HASHED password
        });
        await newUser.save();

        // 5. Send a success response
        // 201 = "Created"
        res.status(201).json({ success: true, message: 'User registered successfully!' });

    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

/**
 * @desc    Login a user (Authenticate)
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res) => {
    try {
        // 1. Get data from request body (from the <form>)
        const { email, password } = req.body;

        // 2. Find the user in the database by their email
        const user = await User.findOne({ email });

        // 3. Check if user exists AND if the passwords match
        // We use bcrypt.compare to check the plain text password against the hashed one
        if (user && (await bcrypt.compare(password, user.password))) {

            // 4. Passwords match! Create a token (the "key")
            const token = generateToken(user._id);

            // 5. Set the token in a secure, httpOnly cookie
            // The browser will now automatically send this with every future request.
            res.cookie('jwt', token, {
                httpOnly: true, // Prevents client-side JS from accessing it (more secure)
                secure: process.env.NODE_ENV !== 'development', // Only send over HTTPS in production
                maxAge: 24 * 60 * 60 * 1000 // 1 day in milliseconds
            });

            // 6. Send success response with user data (but NOT the password!)
            res.json({
                success: true,
                user: {
                    id: user._id,
                    fullname: user.fullname,
                    email: user.email,
                },
            });

        } else {
            // User not found or password didn't match
            return res.status(400).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

/**
 * @desc    Logout a user
 * @route   POST /api/auth/logout
 * @access  Public (anyone can try to log out)
 */
const logoutUser = (req, res) => {
    // To log out, we just clear the 'jwt' cookie
    // We send back an empty cookie that expires immediately.
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0), // Set the expiry date to the past
    });
    res.status(200).json({ success: true, message: 'User logged out' });
};

// Export all the functions so our authRoutes.js file can use them
export { registerUser, loginUser, logoutUser };