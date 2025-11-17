import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

// Hard Bouncer
export const protect = async (req, res, next) => {
    let token;

    // --- THIS IS THE CHANGE ---
    // Read the token from the cookie
    token = req.cookies.jwt;

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error('Token failed', error);
            res.status(401).redirect('/login');
        }
    } else {
        res.status(401).redirect('/login');
    }
};

// Soft Bouncer
export const checkUser = async (req, res, next) => {
    let token;

    // --- THIS IS THE CHANGE ---
    token = req.cookies.jwt;

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            req.user = null;
            next();
        }
    } else {
        req.user = null;
        next();
    }
};