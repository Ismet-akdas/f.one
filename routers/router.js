const express = require('express');
const router = express.Router();
const {loginUser, registerUser} = require('../controllers/authController.js');
const path = require('path');

router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/login.html'));
});
router.get('/blog', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/blog.html'));
});
router.post('/login', loginUser);


router.post('/register',registerUser );


module.exports = router;