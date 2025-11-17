import Complaint from '../models/complaint.model.js';

// @desc    Get all complaints for a user
// @route   GET /api/complaints
export const getComplaints = async (req, res) => {
    try {
        // req.user.id comes from the 'protect' middleware
        const complaints = await Complaint.find({ user: req.user.id })
            .populate('category')
            .populate('user');
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a new complaint
// @route   POST /api/complaints
export const createComplaint = async (req, res) => {
    try {
        const { categoryId, address, description } = req.body;
        const userId = req.user.id; // From 'protect' middleware

        const newComplaint = new Complaint({
            category: categoryId,
            address: address,
            description: description,
            user: userId,
        });

        await newComplaint.save();
        res.status(201).json({ success: true, message: 'Complaint saved!' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error saving complaint', error: error.message });
    }
};

//
// --- 1. NEW "UPDATE" FUNCTION ---
//
// @desc    Update a complaint's status
// @route   PUT /api/complaints/:id
export const updateComplaintStatus = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // --- SECURITY CHECK ---
        // Make sure the logged-in user (req.user.id) is the one who owns this complaint
        if (complaint.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized' });
        }

        // We'll just toggle the status for this demo
        const newStatus = complaint.status === 'Pending Review' ? 'Resolved' : 'Pending Review';

        const updatedComplaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status: newStatus },
            { new: true } // This returns the *updated* document
        );

        res.json({ success: true, complaint: updatedComplaint });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};


//
// --- 2. NEW "DELETE" FUNCTION ---
//
// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
export const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // --- SECURITY CHECK ---
        // Make sure the logged-in user (req.user.id) is the one who owns this complaint
        if (complaint.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized' });
        }

        // If the checks pass, delete the complaint
        await Complaint.findByIdAndDelete(req.params.id);

        res.json({ success: true, message: 'Complaint deleted' });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};