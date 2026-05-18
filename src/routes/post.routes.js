const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
router.post('/create', (req, res) => {
    // Logic to create a new post
    const token = req.cookies.token; // Get the token from cookies
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(req.body); // Log the request body to see the incoming data
        console.log(req.cookies); // Log the cookies to see if the token is being sent
        res.send('Post created successfully');
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
});

module.exports = router;