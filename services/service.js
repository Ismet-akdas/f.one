const user = require('../models/user');

async function createUser(userData) {
    const newUser = new user(userData);
    return await newUser.save();
}

async function findUserByEmail(email) {
    return await user.findOne({ email });
}

module.exports = {
    createUser,
    findUserByEmail
};