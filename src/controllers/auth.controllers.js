const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { username, email, password } = req.body;
    // Registration logic here
    const isUserAlreadyExists = await userModel.findOne({ $or: [{ username }, { email }] });
    if (isUserAlreadyExists) {
        return res.status(400).json({ message: 'Username or email already exists' });
    }
    const newUser = await userModel.create({ username, email, password });
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);
    res.cookie('token', token, { httpOnly: true });
    res.status(201).json({ 
        message: 'User registered successfully',
        token,
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
     });
}
module.exports = {registerUser};