const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/auth.controllers');
router.post('/register', registerUser);
router.get('/test', (req, res) => {
    console.log("Test route accessed!");
    res.json({ message: "Test route is working!", cookies: req.cookies });
});


module.exports = router;